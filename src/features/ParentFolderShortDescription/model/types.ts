import { type TFolderId } from 'entities/folder';

export type TParentFolderShortDescriptionForm = {
  descriptions: Record<TFolderId, string>;
};
