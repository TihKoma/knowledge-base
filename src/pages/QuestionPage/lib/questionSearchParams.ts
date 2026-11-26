import { getTypedSearchParams } from '@yandex-infradev/shared/searchParams';

import { type TTreeItemId } from 'entities/tree';

type TQuestionSearchParams = {
  parent_id: TTreeItemId;
};

export const questionSearchParams = getTypedSearchParams<TQuestionSearchParams>();
