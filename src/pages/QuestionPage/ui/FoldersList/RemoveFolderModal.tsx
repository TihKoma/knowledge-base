import { Dialog, DialogBody, DialogFooter, DialogHeader, Text } from '@gravity-ui/uikit';
import { showModal } from '@yandex-infradev/show-modal';
import { type FC, useState } from 'react';

import { type TFolderId } from 'entities/folder';
import { questionModel, useQuestionStore } from 'entities/question';
import { TreeNodeType } from 'entities/tree';

import { questionSearchParams, useTranslation } from '../../lib';

type TRemoveFolderModalProps = {
  id: TFolderId;
  name: string;
  open?: boolean;
  onClose: () => void;
};

const RemoveFolderModal: FC<TRemoveFolderModalProps> = (props) => {
  const { id, name, open, onClose } = props;
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);

  const handleRemove = async () => {
    setIsLoading(true);

    const pathItemsBefore = useQuestionStore.getState().data?.pathItems || [];
    const removedFolderInPath = pathItemsBefore.some((item) => item.type === TreeNodeType.FOLDER && item.id === id);

    await questionModel.removeFolder(id);

    /**
     * Если удаленная папка была в текущем пути, обновляем URL с новым parent_id
     */
    if (removedFolderInPath) {
      const pathItemsAfter = useQuestionStore.getState().data?.pathItems || [];
      const newParentId = pathItemsAfter.findLast((item) => item.type === TreeNodeType.FOLDER)?.id;

      questionSearchParams.data.parent_id = newParentId;
    }

    setIsLoading(false);
    onClose();
  };

  const handleClose = () => {
    if (isLoading) {
      return;
    }

    onClose();
  };

  return (
    <Dialog open={Boolean(open)} onClose={handleClose} size={'s'}>
      <DialogHeader caption={t('removeFolderTitle')} />
      <DialogBody>
        <Text variant={'body-1'}>{t('removeFolderDescription', { name })}</Text>
      </DialogBody>
      <DialogFooter
        textButtonCancel={t('cancel')}
        onClickButtonCancel={handleClose}
        propsButtonCancel={{ disabled: isLoading }}
        textButtonApply={t('delete')}
        onClickButtonApply={handleRemove}
        propsButtonApply={{ loading: isLoading }}
      />
    </Dialog>
  );
};

export const showRemoveFolderModal = (id: TFolderId, name: string) =>
  showModal({
    render: (onClose) => <RemoveFolderModal id={id} name={name} onClose={onClose} />,
  });
