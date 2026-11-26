import { showModal } from '@yandex-infradev/show-modal';

import { type TFolderId } from 'entities/folder';

import { DeleteFolderModal } from './DeleteFolderModal';

export type DeleteModalOptions = 'success' | 'cancel';

export const showDeleteFolderModal = (folderId: TFolderId, folderName: string, onSuccess: () => void) => {
  return showModal<DeleteModalOptions>({
    render: (onClose) => (
      <DeleteFolderModal
        folderId={folderId}
        folderName={folderName}
        onSuccess={() => {
          onSuccess();
          onClose('success');
        }}
        onCancel={() => {
          onClose('cancel');
        }}
      />
    ),
  });
};
