import { type AxiosError } from 'axios';

import { type TFolder, type TFolderId } from '../api';

export type TFolderState = {
  data: TFolder | null;
  isLoading: boolean;
  error: AxiosError | null;
  failedId: TFolderId | null;
  isEditMode: boolean;
};
