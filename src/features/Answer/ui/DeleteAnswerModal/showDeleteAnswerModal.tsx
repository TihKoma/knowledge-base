import { showModal } from '@yandex-infradev/show-modal';

import { type TAnswerId } from 'entities/question/api';

import { DeleteAnswerModal } from './DeleteAnswerModal';

export type TDeleteModalOptions = 'success' | 'cancel';

export const showDeleteAnswerModal = (answerId: TAnswerId, onSuccess?: () => void) => {
  return showModal<TDeleteModalOptions>({
    render: (onClose) => (
      <DeleteAnswerModal
        answerId={answerId}
        onSuccess={() => {
          if (onSuccess) {
            onSuccess();
          }

          onClose('success');
        }}
        onCancel={() => {
          onClose('cancel');
        }}
      />
    ),
  });
};
