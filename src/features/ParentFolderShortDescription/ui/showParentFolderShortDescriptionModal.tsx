import { showModal } from '@yandex-infradev/show-modal';

import { type TQuestionId } from 'entities/question';

import { ParentFolderShortDescriptionModal } from './ParentFolderShortDescriptionModal';

type TShowParentFolderShortDescriptionModalArgs = {
  questionId: TQuestionId;
};

export const showParentFolderShortDescriptionModal = ({ questionId }: TShowParentFolderShortDescriptionModalArgs) =>
  showModal<'success' | 'cancel'>({
    render: (onClose) => (
      <ParentFolderShortDescriptionModal
        questionId={questionId}
        onSuccess={() => onClose('success')}
        onCancel={() => onClose('cancel')}
      />
    ),
  });
