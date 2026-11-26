import { DialogBody, DialogFooter, Text } from '@gravity-ui/uikit';
import { type FC } from 'react';
import { FormProvider } from 'react-hook-form';

import { MAX_LENGTH_DESCRIPTION, type TFolderWithPath } from 'entities/folder';

import { useTranslation } from '../lib';
import { useParentFolderShortDescriptionForm } from '../model';

import { FolderBreadcrumbs } from './FolderBreadcrumbs';
import { TextArea } from './components';

import s from './ParentFolderShortDescriptionModal.module.scss';

type TParentFolderShortDescriptionModalContentProps = {
  folders: TFolderWithPath[];
  onSuccess: () => void;
  onCancel: () => void;
};

export const ParentFolderShortDescriptionModalContent: FC<TParentFolderShortDescriptionModalContentProps> = ({
  folders,
  onSuccess,
  onCancel,
}) => {
  const { t } = useTranslation();
  const { form, onSubmit } = useParentFolderShortDescriptionForm({ folders, onSuccess });
  const isLoading = form.formState.isSubmitting;

  return (
    <>
      <DialogBody className={s.body}>
        <FormProvider {...form}>
          <Text variant={'body-1'}>{t('shortDescriptionModalDescription')}</Text>

          <div className={s.form}>
            {folders.map((folder, index) => (
              <div key={folder.id} className={s.folderItem}>
                <FolderBreadcrumbs pathItems={folder.pathItems} />
                <TextArea
                  autoFocus={index === 0}
                  minRows={2}
                  size={'l'}
                  name={`descriptions.${folder.id}`}
                  placeholder={t('shortDescriptionPlaceholder')}
                  maximumLength={MAX_LENGTH_DESCRIPTION}
                />
              </div>
            ))}
          </div>
        </FormProvider>
      </DialogBody>

      <DialogFooter
        textButtonApply={t('save')}
        propsButtonApply={{ loading: isLoading }}
        onClickButtonApply={() => onSubmit()}
        textButtonCancel={t('cancel')}
        onClickButtonCancel={onCancel}
        propsButtonCancel={{ disabled: isLoading }}
      />
    </>
  );
};
