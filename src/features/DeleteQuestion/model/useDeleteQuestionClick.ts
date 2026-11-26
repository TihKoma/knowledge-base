import { useEvent } from '@yandex-infradev/shared/hooks';
import { useNavigate } from 'react-router';
import { useShallow } from 'zustand/react/shallow';

import { useQuestionStore } from 'entities/question';
import { type TQuestionId } from 'entities/question/api';
import { Routes, getRoute } from 'shared/constants/routes';

import { showDeleteQuestionModal } from '../ui/DeleteQuestionModal';

export const useDeleteQuestionClick = () => {
  const path = useQuestionStore(useShallow((s) => s.data?.pathItems ?? null));

  const navigate = useNavigate();

  return useEvent((questionId: TQuestionId, questionName: string) => {
    const onSuccess = () => {
      if (path) {
        const currentItem = path.at(-1);
        const folderItem = path.at(-2);

        if (currentItem?.id === questionId && folderItem) {
          navigate(getRoute(Routes.FOLDER, { folderId: folderItem.id }));
        }
      }
    };

    if (questionId) {
      showDeleteQuestionModal(questionId, questionName, onSuccess);
    }
  });
};
