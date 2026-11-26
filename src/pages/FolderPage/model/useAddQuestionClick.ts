import { useEvent } from '@yandex-infradev/shared/hooks';

import { useFolderStore } from 'entities/folder';
import { showCreateQuestionModal } from 'features/CreateQuestion';

export const useAddQuestionClick = () => {
  const folderId = useFolderStore((state) => state.data?.id ?? null);

  return useEvent(() => {
    if (folderId) {
      showCreateQuestionModal(folderId);
    }
  });
};
