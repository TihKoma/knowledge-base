import { AudienceType, type TAnswer, type TAudienceId } from 'entities/question/@x/contentFilter';

import { type TContentFilterAudience } from '../api/types';

const AREA_TYPES = new Set<AudienceType>([AudienceType.COUNTRY, AudienceType.LEGAL_ENTITY, AudienceType.ALL_COUNTRIES]);
const SUBDIVISION_TYPES = new Set<AudienceType>([AudienceType.SUBDIVISIONS, AudienceType.ALL_SUBDIVISIONS]);
const GLOBAL_DEPTH_PENALTY = Number.MAX_SAFE_INTEGER;

type TUserContext = {
  nodesById: Map<TAudienceId, TContentFilterAudience>;
  areaIds: Set<TAudienceId>;
  subdivisionIds: Set<TAudienceId>;
};

type TAnswerMatch<T extends Pick<TAnswer, 'audiences'>> = {
  answer: T;
  bestAreaDepth: number;
  bestSubdivisionDepth: number;
};

const buildUserContext = (audiences: TContentFilterAudience[]): TUserContext => {
  const nodesById = new Map<TAudienceId, TContentFilterAudience>();
  const areaIds = new Set<TAudienceId>();
  const subdivisionIds = new Set<TAudienceId>();

  audiences.forEach((audience) => {
    nodesById.set(audience.id, audience);

    if (AREA_TYPES.has(audience.type)) {
      areaIds.add(audience.id);
    }

    if (SUBDIVISION_TYPES.has(audience.type)) {
      subdivisionIds.add(audience.id);
    }
  });

  return { nodesById, areaIds, subdivisionIds };
};

const getDepth = (context: TUserContext, id: string): number => {
  const depth = context.nodesById.get(id)?.depth;

  return typeof depth === 'number' && Number.isFinite(depth) ? depth : GLOBAL_DEPTH_PENALTY;
};

const computeAnswerMatch = <T extends Pick<TAnswer, 'audiences'>>(
  answer: T,
  context: TUserContext,
): TAnswerMatch<T> | null => {
  let bestAreaDepth = Number.POSITIVE_INFINITY;
  let bestSubdivisionDepth = Number.POSITIVE_INFINITY;
  let isAreaMatched = false;
  let isSubdivisionMatched = false;

  answer.audiences.forEach((audience) => {
    if (AREA_TYPES.has(audience.type)) {
      if (context.areaIds.has(audience.id)) {
        bestAreaDepth = Math.min(bestAreaDepth, getDepth(context, audience.id));
        isAreaMatched = true;
      } else if (audience.type === AudienceType.ALL_COUNTRIES) {
        bestAreaDepth = Math.min(bestAreaDepth, GLOBAL_DEPTH_PENALTY);
        isAreaMatched = true;
      }
    }

    if (SUBDIVISION_TYPES.has(audience.type)) {
      if (context.subdivisionIds.has(audience.id)) {
        bestSubdivisionDepth = Math.min(bestSubdivisionDepth, getDepth(context, audience.id));
        isSubdivisionMatched = true;
      } else if (audience.type === AudienceType.ALL_SUBDIVISIONS) {
        bestSubdivisionDepth = Math.min(bestSubdivisionDepth, GLOBAL_DEPTH_PENALTY);
        isSubdivisionMatched = true;
      }
    }
  });

  if (!isAreaMatched || !isSubdivisionMatched) {
    return null;
  }

  return {
    answer,
    bestAreaDepth,
    bestSubdivisionDepth,
  };
};

const compareByDepth = <T extends Pick<TAnswer, 'audiences'>>(a: TAnswerMatch<T>, b: TAnswerMatch<T>): number => {
  if (a.bestAreaDepth !== b.bestAreaDepth) {
    return a.bestAreaDepth - b.bestAreaDepth;
  }

  if (a.bestSubdivisionDepth !== b.bestSubdivisionDepth) {
    return a.bestSubdivisionDepth - b.bestSubdivisionDepth;
  }

  return 0;
};

/**
 * Определяет наиболее специфичный ответ для пользователя по следующему алгоритму: сначала отбрасывает ответы,
 * которые не покрывают и страну, и подразделение пользователя, затем сортирует оставшиеся
 * по глубине совпадения (чем меньше глубина, тем специфичнее аудитория) и возвращает ответ с максимальной специфичностью.
 */
export const findMoreSpecificQuestion = <T extends Pick<TAnswer, 'id' | 'audiences'>>(
  userAudiences: TContentFilterAudience[],
  answers: T[],
): T | null => {
  if (userAudiences.length === 0 || answers.length === 0) {
    return null;
  }

  const context = buildUserContext(userAudiences);
  const matches: TAnswerMatch<T>[] = [];

  answers.forEach((answer) => {
    const match = computeAnswerMatch(answer, context);

    if (match) {
      matches.push(match);
    }
  });

  matches.sort(compareByDepth);

  return matches[0]?.answer ?? null;
};
