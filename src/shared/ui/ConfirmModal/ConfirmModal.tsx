import { Dialog, DialogBody, DialogFooter, DialogHeader, Text } from '@gravity-ui/uikit';
import { showModal } from '@yandex-infradev/show-modal';
import { type FC } from 'react';

import { TEST_ID } from 'shared/constants/testId';

import s from './ConfirmModal.module.scss';

export type TConfirmModalResult = 'apply' | 'cancel' | 'close';

export type TConfirmModalProps = {
  title: string;
  description: string;
  submitText?: string;
  cancelText?: string;
  open?: boolean;
  onResolve: (value: TConfirmModalResult) => void;
};

const ConfirmModal: FC<TConfirmModalProps> = (props) => {
  const { title, description, cancelText, submitText, open, onResolve } = props;

  return (
    <Dialog size={'s'} open={Boolean(open)} onClose={() => onResolve('close')} qa={TEST_ID.confirmModal}>
      <DialogHeader caption={title} />
      <DialogBody>
        <Text variant={'body-1'} className={s.description}>
          {description}
        </Text>
      </DialogBody>
      <DialogFooter
        textButtonCancel={cancelText}
        onClickButtonCancel={() => onResolve('cancel')}
        textButtonApply={submitText}
        onClickButtonApply={() => onResolve('apply')}
      />
    </Dialog>
  );
};

export type TShowConfirmModalArgs = Pick<TConfirmModalProps, 'title' | 'description' | 'submitText' | 'cancelText'>;

export const showConfirmModal = (args: TShowConfirmModalArgs) =>
  showModal<TConfirmModalResult>({
    render: (onResolve) => <ConfirmModal {...args} onResolve={onResolve} />,
  });
