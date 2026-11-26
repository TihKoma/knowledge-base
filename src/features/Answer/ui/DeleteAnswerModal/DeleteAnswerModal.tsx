import { Dialog, DialogBody, DialogFooter, DialogHeader } from '@gravity-ui/uikit';
import { type FC, useState } from 'react';

import { type TAnswerId, questionModel } from 'entities/question';
import { TEST_ID } from 'shared/constants/testId';
import { showErrorToast } from 'shared/lib/errors';
import { toast } from 'shared/lib/toaster';

import { useTranslation } from '../../lib';

export type TDeleteAnswerModal = {
  answerId: TAnswerId;
  onSuccess: () => void;
  onCancel: () => void;
};

export const DeleteAnswerModal: FC<TDeleteAnswerModal> = (props) => {
  const [isLoading, setIsLoading] = useState(false);
  const { answerId, onSuccess, onCancel } = props;
  const { t } = useTranslation();

  const handleDelete = async () => {
    try {
      setIsLoading(true);
      await questionModel.deleteAnswer(answerId);
      setIsLoading(false);
      toast.success({
        name: 'deleteAnswerSuccess',
        title: t('deleteAnswerSuccessToastTitle'),
      });

      onSuccess();
    } catch (error) {
      setIsLoading(false);
      showErrorToast({
        title: t('deleteAnswerErrorToastTitle'),
        description: t('deleteAnswerErrorToastDescription'),
        error,
      });
    }
  };

  const handleCancel = () => {
    if (isLoading) {
      return;
    }

    onCancel();
  };

  return (
    <Dialog open={Boolean(open)} onClose={handleCancel} size={'s'} hasCloseButton data-qa={TEST_ID.deleteAnswerModal}>
      <DialogHeader caption={t('deleteAnswerModalTitle')} />
      <DialogBody>{t('deleteAnswerModalBody')}</DialogBody>
      <DialogFooter
        textButtonCancel={t('deleteAnswerModalDisagree')}
        onClickButtonCancel={handleCancel}
        propsButtonCancel={{ disabled: isLoading }}
        textButtonApply={t('deleteAnswerModalAgree')}
        onClickButtonApply={handleDelete}
        propsButtonApply={{ loading: isLoading }}
      />
    </Dialog>
  );
};
