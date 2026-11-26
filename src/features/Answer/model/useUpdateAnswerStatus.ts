import { addDays, format } from 'date-fns';
import { useState } from 'react';
import { useFormContext } from 'react-hook-form';

import { questionModel, useQuestionStore } from 'entities/question';
import { ReviewStatus, type TISODate } from 'shared/types';

import { type TAnswerFormState } from './types';

const getReviewDateForStatus = (status: ReviewStatus, reviewPeriod: number): TISODate => {
  if (status === ReviewStatus.ACTUAL) {
    return format(addDays(new Date(), reviewPeriod), 'yyyy-MM-dd') as TISODate;
  }

  return format(new Date(), 'yyyy-MM-dd') as TISODate;
};

export const useUpdateAnswerStatus = (isEditMode?: boolean) => {
  const [isLoading, setIsLoading] = useState(false);
  const form = useFormContext<TAnswerFormState>();
  const [id, currentStatus] = form.watch(['id', 'status']);
  const reviewPeriod = useQuestionStore((s) => s.data?.answers.find((a) => a.id === id)?.reviewPeriod ?? 0);

  const onChange = async (status: ReviewStatus) => {
    if (isEditMode) {
      form.setValue('status', status, { shouldDirty: true });

      return;
    }

    if (status === currentStatus || !id) {
      return;
    }

    setIsLoading(true);
    await questionModel.updateAnswer({ id, status, reviewDate: getReviewDateForStatus(status, reviewPeriod) });
    setIsLoading(false);
  };

  return {
    isLoading,
    onChange,
  };
};
