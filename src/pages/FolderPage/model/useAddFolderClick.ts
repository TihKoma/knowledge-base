import { useEvent } from '@yandex-infradev/shared/hooks';

import { useFolderStore } from 'entities/folder';
import { showCreateFolderModal } from 'features/CreateFolder';

export const useAddFolderClick = () => {
  const folderId = useFolderStore((state) => state.data?.id ?? null);

  return useEvent(() => {
    if (folderId) {
      showCreateFolderModal(folderId);
    }
  });
};
