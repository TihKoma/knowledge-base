import { addDays, differenceInCalendarDays, format } from 'date-fns';
import { useState } from 'react';
import { useFormContext } from 'react-hook-form';

import { questionModel, useQuestionStore } from 'entities/question';
import { showErrorToast } from 'shared/lib/errors/errors';
import { ReviewStatus, type TISODate } from 'shared/types';

import { useTranslation } from '../lib';

import { type TAnswerFormState } from './types';

const getRemainingDays = (reviewDate: TISODate): number => {
  return Math.max(0, differenceInCalendarDays(new Date(reviewDate), new Date()));
};

const computeNewReviewDate = (reviewPeriodDays: number): TISODate => {
  return format(addDays(new Date(), reviewPeriodDays), 'yyyy-MM-dd') as TISODate;
};

export const useResetReviewTimer = () => {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);
  const form = useFormContext<TAnswerFormState>();
  const id = form.watch('id');

  const answer = useQuestionStore((s) => s.data?.answers.find((a) => a.id === id));
  const reviewDate = answer?.reviewDate;
  const reviewPeriod = answer?.reviewPeriod ?? null;

  const remainingDays = reviewDate ? getRemainingDays(reviewDate) : null;
  const isResetDisabled = remainingDays !== null && reviewPeriod !== null && remainingDays >= reviewPeriod;

  const onReset = async () => {
    if (!id || !reviewPeriod || isLoading || isResetDisabled) {
      return;
    }

    setIsLoading(true);

    try {
      await questionModel.updateAnswer({
        id,
        reviewDate: computeNewReviewDate(reviewPeriod),
        status: ReviewStatus.ACTUAL,
      });
    } catch (error) {
      showErrorToast({
        title: t('resetTimerErrorTitle'),
        description: t('resetTimerErrorDescription'),
        error,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return {
    remainingDays,
    isResetDisabled,
    isLoading,
    onReset,
  };
};
