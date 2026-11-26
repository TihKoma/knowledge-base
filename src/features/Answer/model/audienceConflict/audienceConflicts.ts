import {
  AudienceType,
  type TAnswer,
  type TAnswerId,
  type TAudience,
  type TAudienceId,
} from 'entities/question/api/types';

type TAudienceScopeItem = {
  id: TAudienceId;
};

type TAudienceScope = {
  items: TAudienceScopeItem[];
};

type TLegalEntityValue = {
  id?: TAudienceId;
};

type TLegalEntityOption = {
  id: TAudienceId;
  parentId: TAudienceId | null;
};

type TSubdivisionValue = {
  key?: TAudienceId;
};

type TAudienceConflictArgs = {
  answers?: TAnswer[];
  answerId?: TAnswerId | null;
  legalEntity: TLegalEntityValue[];
  subdivision: TSubdivisionValue[];
};

export type TAudienceConflictAxis = 'legalEntity' | 'subdivision';

type TAudienceOptionConflictArgs = TAudienceConflictArgs & {
  axis: TAudienceConflictAxis;
  optionId: TAudienceId;
};

type TGetLegalEntityOptionConflictIdArgs = {
  option: TLegalEntityOption;
  options: TLegalEntityOption[];
  legalEntity: TLegalEntityValue[];
};

const LEGAL_ENTITY_TYPES = new Set<AudienceType>([AudienceType.COUNTRY, AudienceType.LEGAL_ENTITY]);
const SUBDIVISION_TYPES = new Set<AudienceType>([AudienceType.SUBDIVISIONS]);

const getItemsScope = (items: TAudienceScopeItem[]): TAudienceScope => {
  return { items };
};

const getLegalEntityItems = (legalEntity: TLegalEntityValue[]) => {
  return legalEntity.reduce<TAudienceScopeItem[]>((result, { id }) => {
    if (id) {
      result.push({ id });
    }

    return result;
  }, []);
};

const getSubdivisionItems = (subdivision: TSubdivisionValue[]) => {
  return subdivision.reduce<TAudienceScopeItem[]>((result, { key }) => {
    if (key) {
      result.push({ id: key });
    }

    return result;
  }, []);
};

const getAnswerScope = (audiences: TAudience[], types: Set<AudienceType>): TAudienceScope => {
  const items = audiences.filter(({ type }) => types.has(type)).map(({ id }) => ({ id }));

  return getItemsScope(items);
};

const scopesIntersect = (left: TAudienceScope, right: TAudienceScope) => {
  return left.items.some((leftItem) => right.items.some((rightItem) => leftItem.id === rightItem.id));
};

const getSelectedScopes = ({
  legalEntity,
  subdivision,
}: Pick<TAudienceConflictArgs, 'legalEntity' | 'subdivision'>) => ({
  legalEntity: getItemsScope(getLegalEntityItems(legalEntity)),
  subdivision: getItemsScope(getSubdivisionItems(subdivision)),
});

const answerConflictsWithScopes = (answer: TAnswer, selectedScopes: ReturnType<typeof getSelectedScopes>) => {
  const answerLegalEntityScope = getAnswerScope(answer.audiences, LEGAL_ENTITY_TYPES);
  const answerSubdivisionScope = getAnswerScope(answer.audiences, SUBDIVISION_TYPES);

  return (
    scopesIntersect(answerLegalEntityScope, selectedScopes.legalEntity) &&
    scopesIntersect(answerSubdivisionScope, selectedScopes.subdivision)
  );
};

export const hasAudienceConflict = ({ answers = [], answerId, legalEntity, subdivision }: TAudienceConflictArgs) => {
  const selectedScopes = getSelectedScopes({ legalEntity, subdivision });

  return answers.some((answer) => answer.id !== answerId && answerConflictsWithScopes(answer, selectedScopes));
};

export const hasAudienceOptionConflict = (args: TAudienceOptionConflictArgs) => {
  const { axis, optionId, legalEntity, subdivision } = args;

  if (axis === 'legalEntity') {
    if (subdivision.length === 0) {
      return false;
    }

    return hasAudienceConflict({ ...args, legalEntity: [{ id: optionId }], subdivision });
  }

  if (legalEntity.length === 0) {
    return false;
  }

  return hasAudienceConflict({ ...args, legalEntity, subdivision: [{ key: optionId }] });
};

export const getLegalEntityOptionConflictId = ({
  option,
  options,
  legalEntity,
}: TGetLegalEntityOptionConflictIdArgs) => {
  if (!option.parentId) {
    return option.id;
  }

  const selectedIds = new Set(legalEntity.map(({ id }) => id));

  if (selectedIds.has(option.id) || selectedIds.has(option.parentId)) {
    return option.id;
  }

  const siblingIds = options
    .filter(({ id, parentId }) => id !== option.id && parentId === option.parentId)
    .map(({ id }) => id);

  return siblingIds.every((id) => selectedIds.has(id)) ? option.parentId : option.id;
};
