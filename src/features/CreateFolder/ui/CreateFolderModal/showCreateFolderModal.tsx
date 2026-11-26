import { showModal } from '@yandex-infradev/show-modal';

import { type TFolderId } from 'entities/folder';

import { CreateFolderModal } from './CreateFolderModal';

export const showCreateFolderModal = (parentId: TFolderId | null = null) =>
  showModal({ render: (onClose) => <CreateFolderModal parentId={parentId} onClose={onClose} /> });
