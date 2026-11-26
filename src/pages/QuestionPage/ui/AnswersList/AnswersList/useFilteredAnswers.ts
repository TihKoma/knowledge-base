import { useMemo } from 'react';

import { findMoreSpecificQuestion, useContentFilterStore } from 'entities/contentFilter';
import { AudienceType, type TAnswer } from 'entities/question';

import { useTranslation } from '../../../lib';

export type TFilteredAnswers = {
  isFiltered: boolean;
  matched: TAnswer[];
  others: TAnswer[];
};

export function useFilteredAnswers(answers?: TAnswer[] | null): TFilteredAnswers {
  const { t } = useTranslation();
  const contentUserFilter = useContentFilterStore((s) => s.user);

  return useMemo(() => {
    const source: TAnswer[] = answers ?? [];

    const getAudienceLabel = (answer: TAnswer) => {
      const legalEntity = answer.audiences
        .filter(({ type }) => [AudienceType.COUNTRY, AudienceType.LEGAL_ENTITY].includes(type))
        .map(({ name }) => name)
        .join(', ');
      const subdivision = answer.audiences
        .filter(({ type }) => type === AudienceType.SUBDIVISIONS)
        .map(({ name }) => name)
        .join(', ');

      return { legalEntity: legalEntity || t('all'), subdivision: subdivision || t('all') };
    };

    const compareWithAll = (x: string, y: string) => {
      if (x === t('all') && y === t('all')) {
        return 0;
      }

      if (x === t('all')) {
        return -1;
      }

      if (y === t('all')) {
        return 1;
      }

      return x.localeCompare(y);
    };

    const sortAnswers = (list: TAnswer[]) =>
      list.toSorted((a, b) => {
        const aLabels = getAudienceLabel(a);
        const bLabels = getAudienceLabel(b);
        const legalEntityCompare = compareWithAll(aLabels.legalEntity, bLabels.legalEntity);

        return legalEntityCompare === 0 ? compareWithAll(aLabels.subdivision, bLabels.subdivision) : legalEntityCompare;
      });

    if (!contentUserFilter) {
      return { isFiltered: false, matched: [], others: sortAnswers(source) };
    }

    const best = findMoreSpecificQuestion(contentUserFilter.audiences, source);
    const matched = best ? [best] : [];
    const others = sortAnswers(best ? source.filter((a) => a.id !== best.id) : source);

    return { isFiltered: true, matched, others };
  }, [answers, contentUserFilter, t]);
}
