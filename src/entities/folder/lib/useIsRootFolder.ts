import { useFolderStore } from '../model';

export const useIsRootFolder = () => {
  return useFolderStore((state) => state.data?.parentId === null);
};
