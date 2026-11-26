import { showModal } from '@yandex-infradev/show-modal';

import { type TQuestionId } from 'entities/question/api';

import { DeleteQuestionModal } from './DeleteQuestionModal';

export type TDeleteModalOptions = 'success' | 'cancel';

export const showDeleteQuestionModal = (questionId: TQuestionId, questionName: string, onSuccess: () => void) => {
  return showModal<TDeleteModalOptions>({
    render: (onClose) => (
      <DeleteQuestionModal
        questionId={questionId}
        questionName={questionName}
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
