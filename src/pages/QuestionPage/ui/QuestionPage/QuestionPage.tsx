import { type FC, useCallback } from 'react';
import { FormProvider } from 'react-hook-form';

import { TEST_ID } from 'shared/constants/testId';
import { useNavigationBlocker } from 'shared/lib/useNavigationBlocker';
import { ErrorScreen } from 'shared/ui/ErrorScreen';

import { useTranslation } from '../../lib';
import { useQuestionForm, useQuestionPageLoader } from '../../model';
import { ContentEditMode, ContentPreviewMode } from '../Content';
import { QuestionPageHeader } from '../QuestionPageHeader';
import { QuestionPageSkeleton } from '../QuestionPageSkeleton';

import s from './QuestionPage.module.scss';

export const QuestionPage: FC = () => {
  const { isLoading, isEditMode, error } = useQuestionPageLoader();
  const { form, onSubmit, onReset, submitSucceededRef } = useQuestionForm();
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
      return <QuestionPageSkeleton />;
    }

    if (isEditMode) {
      return <ContentEditMode />;
    }

    return <ContentPreviewMode />;
  };

  return (
    <FormProvider {...form}>
      <div className={s.container}>
        <QuestionPageHeader className={s.header} onFormSubmit={onSubmit} onFormReset={onReset} />
        <div className={s.content} data-qa={TEST_ID.questionPage.content}>
          {renderContent()}
        </div>
      </div>
    </FormProvider>
  );
};
