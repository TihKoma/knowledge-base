import { Dialog, DialogBody, DialogFooter, DialogHeader, Text } from '@gravity-ui/uikit';
import { showModal } from '@yandex-infradev/show-modal';
import { type FC } from 'react';
import { FormProvider } from 'react-hook-form';

import { suggestDataProviders } from 'shared/ui/Suggest';
import { createTypedFormComponents } from 'shared/ui/form';

import { useTranslation } from '../../lib';

import { type TAddFolderForm, useAddFolderForm } from './useAddFolderForm';

import s from './FoldersList.module.scss';

type TAddFolderModalProps = {
  open?: boolean;
  onClose: () => void;
};

const { Suggest } = createTypedFormComponents<TAddFolderForm>();

const AddFolderModal: FC<TAddFolderModalProps> = (props) => {
  const { open, onClose } = props;
  const { t } = useTranslation();
  const { form, onSubmit } = useAddFolderForm({ onClose });
  const isLoading = form.formState.isSubmitting || form.formState.isLoading;

  const handleClose = () => {
    if (!isLoading) {
      onClose();
    }
  };

  return (
    <Dialog open={Boolean(open)} onClose={handleClose} size={'s'} initialFocus={0}>
      <DialogHeader caption={t('addFolderTitle')} />
      <DialogBody className={s.dialogContent}>
        <FormProvider {...form}>
          <Text variant={'body-1'}>{t('addFolderDescription')}</Text>
          <Suggest name={'folderId'} {...suggestDataProviders.folders} />
        </FormProvider>
      </DialogBody>
      <DialogFooter
        textButtonCancel={t('cancel')}
        onClickButtonCancel={handleClose}
        propsButtonCancel={{ disabled: isLoading }}
        textButtonApply={t('save')}
        onClickButtonApply={() => onSubmit()}
        propsButtonApply={{ loading: isLoading }}
      />
    </Dialog>
  );
};

export const showAddFolderModal = () =>
  showModal({
    render: (onClose) => <AddFolderModal onClose={onClose} />,
  });
