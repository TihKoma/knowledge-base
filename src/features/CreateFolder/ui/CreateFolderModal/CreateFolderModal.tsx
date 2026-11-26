import { Dialog, DialogBody, DialogFooter, DialogHeader, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';
import { FormProvider } from 'react-hook-form';

import { MAX_LENGTH_DESCRIPTION, MIN_LENGTH_DESCRIPTION, type TFolderId } from 'entities/folder';
import { TEST_ID } from 'shared/constants/testId';
import { FormField } from 'shared/ui/FormField';

import { useTranslation } from '../../lib';
import { useCreateFolderForm } from '../../model';
import { TextArea, TextInput } from '../components';

import s from './CreateFolderModal.module.scss';

type TCreateFolderModalProps = {
  className?: string;
  open?: boolean;
  onClose: () => void;
  parentId: TFolderId | null;
};

export const CreateFolderModal: FC<TCreateFolderModalProps> = (props) => {
  const { className, parentId, open, onClose } = props;
  const { t } = useTranslation();
  const { form, isShortDescriptionEnVisible, onSubmit } = useCreateFolderForm({ parentId, onClose });
  const isLoading = form.formState.isSubmitting || form.formState.isLoading;

  const handleClose = () => {
    if (!isLoading) {
      onClose?.();
    }
  };

  return (
    <Dialog
      className={clsx(s.container, className)}
      open={Boolean(open)}
      onClose={handleClose}
      hasCloseButton={!isLoading}
      initialFocus={0}
      onEnterKeyDown={() => onSubmit()}
      qa={TEST_ID.createFolderModal}
    >
      <DialogHeader caption={t(parentId ? 'createFolderTitle' : 'createRootFolderTitle')} />
      <DialogBody className={s.body}>
        <FormProvider {...form}>
          {!parentId && (
            <Text variant={'body-1'} className={s.description}>
              {t('createRootFolderDescription')}
            </Text>
          )}

          <TextInput size={'l'} name={'nameRu'} placeholder={t('folderNamePlaceholder')} />
          <TextArea
            minRows={3}
            size={'l'}
            name={'shortDescriptionRu'}
            placeholder={t('folderDescriptionPlaceholder')}
            maximumLength={MAX_LENGTH_DESCRIPTION}
            hint={t('lowerLimitDescriptionLengthError', { length: MIN_LENGTH_DESCRIPTION })}
          />

          {isShortDescriptionEnVisible ? (
            <FormField label={t('folderDescriptionEnLabel')}>
              <TextArea
                minRows={3}
                size={'l'}
                name={'shortDescriptionEn'}
                maximumLength={MAX_LENGTH_DESCRIPTION}
                hint={t('lowerLimitDescriptionLengthError', { length: MIN_LENGTH_DESCRIPTION })}
              />
            </FormField>
          ) : null}
        </FormProvider>
      </DialogBody>

      <DialogFooter
        textButtonApply={t('submit')}
        propsButtonApply={{ loading: isLoading }}
        onClickButtonApply={() => onSubmit()}
        textButtonCancel={t('cancel')}
        onClickButtonCancel={onClose}
        propsButtonCancel={{ disabled: isLoading }}
      />
    </Dialog>
  );
};
