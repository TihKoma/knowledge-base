import { showModal } from '@yandex-infradev/show-modal';

import { type TFolderId } from 'entities/folder';

import { CreateQuestionModal } from './CreateQuestionModal';

export const showCreateQuestionModal = (parentId: TFolderId) =>
  showModal({
    render: (onClose) => <CreateQuestionModal parentId={parentId} onClose={onClose} />,
  });
