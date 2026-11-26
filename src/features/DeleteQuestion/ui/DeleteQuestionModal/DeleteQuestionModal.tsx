import { Dialog, DialogBody, DialogFooter, DialogHeader } from '@gravity-ui/uikit';
import { type FC, useState } from 'react';

import { questionModel } from 'entities/question';
import { type TQuestionId } from 'entities/question/api';
import { showErrorToast } from 'shared/lib/errors';
import { toast } from 'shared/lib/toaster';

import { t } from '../../lib';

export type TDeleteQuestionModalProps = {
  questionId: TQuestionId;
  questionName: string;
  onSuccess: () => void;
  onCancel: () => void;
};

export const DeleteQuestionModal: FC<TDeleteQuestionModalProps> = (props) => {
  const [isLoading, setIsLoading] = useState(false);
  const { questionId, questionName, onSuccess, onCancel } = props;

  const handleDelete = async () => {
    try {
      setIsLoading(true);
      await questionModel.deleteQuestion(questionId);
      setIsLoading(false);
      toast.success({
        name: 'deleteQuestionSuccess',
        title: t('deleteQuestionSuccessToastTitle', { name: questionName }),
      });

      onSuccess();
    } catch (error) {
      setIsLoading(false);

      showErrorToast({
        title: t('deleteQuestionErrorToastTitle'),
        description: t('deleteQuestionErrorToastDescription'),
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
    <Dialog open={Boolean(open)} onClose={handleCancel} size={'s'} hasCloseButton>
      <DialogHeader caption={t('deleteQuestionModalTitle', { name: questionName })} />
      <DialogBody>{t('deleteQuestionModalBody')}</DialogBody>
      <DialogFooter
        textButtonCancel={t('deleteQuestionModalDisagree')}
        onClickButtonCancel={handleCancel}
        propsButtonCancel={{ disabled: isLoading }}
        textButtonApply={t('deleteQuestionModalAgree')}
        onClickButtonApply={handleDelete}
        propsButtonApply={{ loading: isLoading }}
      />
    </Dialog>
  );
};
