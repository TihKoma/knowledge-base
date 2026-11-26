import { api } from './api';

export { type TFolderId, type TFolder, type TFolderWithPath, type TFolderPathItem } from './api';

export { folderModel, useFolderStore, MIN_LENGTH_DESCRIPTION, MAX_LENGTH_DESCRIPTION } from './model';

export { useIsRootFolder } from './lib';

export const folderApi = {
  create: api.createFolder,
  updateFolder: api.updateFolder,
};
