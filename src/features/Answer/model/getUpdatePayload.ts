import { getDirtyValues } from '@yandex-infradev/shared/form';
import { addDays, format, isBefore } from 'date-fns';
import type { FieldNamesMarkedBoolean } from 'react-hook-form';

import { type TAnswer, type TAnswerId } from 'entities/question';
import { ReviewStatus, type TISODate } from 'shared/types';

import { type TAnswerFormPayload, type TAnswerFormState } from './types';

export type TGetUpdatePayloadResult = { id: TAnswerId; reviewDate?: TISODate } & Partial<TAnswerFormPayload>;

export const getUpdatePayload = (
  data: TAnswerFormPayload,
  formDirtyFields: FieldNamesMarkedBoolean<TAnswerFormState>,
  currentAnswer?: TAnswer,
): TGetUpdatePayloadResult => {
  const { audiences, macros, reviewPeriod, ...restData } = data;
  const isStatusDirty = Boolean(formDirtyFields.status);
  const isReviewPeriodDirty = Boolean(formDirtyFields.reviewPeriod || formDirtyFields.reviewPeriodType);
  const isActual = data.status === ReviewStatus.ACTUAL;
  const dirtyFields = Object.fromEntries(Object.keys(formDirtyFields).map((key) => [key, true]));
  const payload = getDirtyValues(restData, dirtyFields) as Partial<TAnswerFormPayload>;

  if (formDirtyFields.legalEntity || formDirtyFields.subdivision) {
    payload.audiences = audiences;
  }

  if (formDirtyFields.macros) {
    payload.macros = macros;
  }

  if (isReviewPeriodDirty) {
    payload.reviewPeriod = reviewPeriod;
  }

  const result: TGetUpdatePayloadResult = { ...payload, id: data.id! };

  const newReviewDate = isActual
    ? format(addDays(new Date(), reviewPeriod), 'yyyy-MM-dd')
    : format(new Date(), 'yyyy-MM-dd');
  const shouldShortenReviewDate =
    isReviewPeriodDirty &&
    isActual &&
    (!currentAnswer?.reviewDate || isBefore(newReviewDate, currentAnswer.reviewDate));

  if (isStatusDirty || shouldShortenReviewDate) {
    result.reviewDate = newReviewDate as TISODate;
  }

  return result;
};
