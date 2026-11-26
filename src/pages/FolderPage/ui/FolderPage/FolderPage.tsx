import { type FC, useCallback } from 'react';
import { FormProvider } from 'react-hook-form';

import { TEST_ID } from 'shared/constants/testId';
import { useNavigationBlocker } from 'shared/lib/useNavigationBlocker';
import { ErrorScreen } from 'shared/ui/ErrorScreen';

import { useTranslation } from '../../lib';
import { useFolderForm, useFolderPageLoader } from '../../model';
import { ContentPreviewMode } from '../Content';
import { ContentEditMode } from '../Content/ContentEditMode';
import { FolderPageHeader } from '../FolderPageHeader';
import { FolderPageSkeleton } from '../FolderPageSkeleton';

import s from './FolderPage.module.scss';

export const FolderPage: FC = () => {
  const { isLoading, isEditMode, error } = useFolderPageLoader();
  const { form, onReset, onSubmit, submitSucceededRef } = useFolderForm();
  const { t } = useTranslation();

  const handleSave = useCallback(async () => {
    await onSubmit();

    return submitSucceededRef.current;
  }, [onSubmit, submitSucceededRef]);

  useNavigationBlocker({
    isBlocked: form.formState.isDirty,
    title: t('unsavedChangesTitle'),
    description: t('unsavedChangesDescription'),
    submitText: t('unsavedChangesSubmit'),
    cancelText: t('unsavedChangesCancel'),
    onApply: handleSave,
    onCancel: () => true,
  });

  if (error) {
    return <ErrorScreen error={error} onRetry={() => location.reload()} />;
  }

  const renderContent = () => {
    if (isLoading) {
      return <FolderPageSkeleton />;
    }

    if (isEditMode) {
      return <ContentEditMode />;
    }

    return <ContentPreviewMode />;
  };

  return (
    <FormProvider {...form}>
      <div className={s.container}>
        <FolderPageHeader className={s.header} onFormSubmit={onSubmit} onFormReset={onReset} />

        <div className={s.content} data-qa={TEST_ID.folderPage.content}>
          {renderContent()}
        </div>
      </div>
    </FormProvider>
  );
};
