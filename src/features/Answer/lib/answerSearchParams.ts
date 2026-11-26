import { getTypedSearchParams } from '@yandex-infradev/shared/searchParams';

import { type TAnswerId } from 'entities/question';

type TAnswerSearchParams = {
  answer: TAnswerId;
};

export const answerSearchParams = getTypedSearchParams<TAnswerSearchParams>();
