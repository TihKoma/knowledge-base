import { useEffect } from 'react';
import { useParams } from 'react-router';
import { useShallow } from 'zustand/react/shallow';

import { questionModel, useQuestionStore } from 'entities/question';

import { questionSearchParams } from '../lib';

export const useQuestionPageLoader = () => {
  const { questionId } = useParams<'questionId'>();
  const { parent_id: parentId } = questionSearchParams.useWatch();
  const [isLoading, isEditMode, error] = useQuestionStore(useShallow((s) => [s.isLoading, s.isEditMode, s.error]));

  useEffect(() => {
    if (questionId) {
      void questionModel.loadQuestion(questionId, parentId);
    }
  }, [questionId, parentId]);

  return {
    isLoading,
    isEditMode,
    error,
  };
};
