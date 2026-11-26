import { useEffect } from 'react';
import { useParams } from 'react-router';
import { useShallow } from 'zustand/react/shallow';

import { folderModel, useFolderStore } from 'entities/folder';

export const useFolderPageLoader = () => {
  const { folderId } = useParams<'folderId'>();
  const [isLoading, error, isEditMode] = useFolderStore(useShallow((s) => [s.isLoading, s.error, s.isEditMode]));

  useEffect(() => {
    if (folderId) {
      void folderModel.loadFolder(folderId);
    }
  }, [folderId]);

  return {
    isLoading,
    isEditMode,
    error,
  };
};
