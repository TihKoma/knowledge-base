import { useEvent } from '@yandex-infradev/shared/hooks';
import { useNavigate } from 'react-router';
import { useShallow } from 'zustand/react/shallow';

import { type TFolderId, useFolderStore } from 'entities/folder';
import { showDeleteFolderModal } from 'features/DeleteFolder';
import { Routes, getRoute } from 'shared/constants/routes';

export const useDeleteFolderClick = () => {
  const { parentId, currentFolder } = useFolderStore(
    useShallow((s) => ({
      parentId: s.data?.parentId ?? null,
      currentFolder: s.data?.id ?? null,
    })),
  );
  const navigate = useNavigate();

  return useEvent((folderId: TFolderId, folderName: string) => {
    const onSuccess = () => {
      if (currentFolder === folderId) {
        if (parentId) {
          navigate(getRoute(Routes.FOLDER, { folderId: parentId }));
        } else {
          navigate(Routes.HOME);
        }
      }
    };

    if (folderId) {
      showDeleteFolderModal(folderId, folderName, onSuccess);
    }
  });
};
