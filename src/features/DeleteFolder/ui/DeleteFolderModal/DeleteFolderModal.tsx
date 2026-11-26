import { Dialog, DialogBody, DialogFooter, DialogHeader } from '@gravity-ui/uikit';
import { type FC, useState } from 'react';

import { type TFolderId, folderModel } from 'entities/folder';
import { showErrorToast } from 'shared/lib/errors';
import { toast } from 'shared/lib/toaster';

import { t } from '../../lib';

export type TDeleteFolderModal = {
  folderId: TFolderId;
  folderName: string;
  onSuccess: () => void;
  onCancel: () => void;
};

export const DeleteFolderModal: FC<TDeleteFolderModal> = (props) => {
  const [isLoading, setIsLoading] = useState(false);
  const { folderId, folderName, onSuccess, onCancel } = props;

  const handleDelete = async () => {
    if (!folderId) {
      return;
    }

    try {
      setIsLoading(true);
      await folderModel.deleteFolder(folderId);
      setIsLoading(false);
      toast.success({
        name: 'deleteFolderSuccess',
        title: t('deleteFolderSuccessToastTitle', { name: folderName }),
      });

      onSuccess();
    } catch (error) {
      setIsLoading(false);

      showErrorToast({
        title: t('deleteFolderErrorToastTitle'),
        description: t('deleteFolderErrorToastDescription'),
        error,
      });
    }
  };

  const handleClose = () => {
    if (isLoading) {
      return;
    }

    onCancel();
  };

  return (
    <Dialog open={Boolean(open)} onClose={handleClose} size={'s'} hasCloseButton>
      <DialogHeader caption={t('deleteFolderModalTitle', { name: folderName })} />
      <DialogBody>{t('deleteFolderModalBody')}</DialogBody>
      <DialogFooter
        textButtonCancel={t('deleteFolderModalDisagree')}
        onClickButtonCancel={handleClose}
        propsButtonCancel={{ disabled: isLoading }}
        textButtonApply={t('deleteFolderModalAgree')}
        onClickButtonApply={handleDelete}
        propsButtonApply={{ loading: isLoading }}
      />
    </Dialog>
  );
};
