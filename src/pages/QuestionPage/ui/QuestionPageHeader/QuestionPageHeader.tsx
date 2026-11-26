import { ActionBar } from '@gravity-ui/navigation';
import { Button, Icon } from '@gravity-ui/uikit';
import { type FC } from 'react';
import { useFormContext } from 'react-hook-form';

import { useQuestionStore } from 'entities/question';
import { UserRole, useUserHasRole } from 'entities/user';
import { ContentFilterButton } from 'features/ContentFilter';
import { useDeleteQuestionClick } from 'features/DeleteQuestion';
import { TEST_ID } from 'shared/constants/testId';
import PencilIcon from 'shared/icons/pencil_16.svg?react';
import TrashIcon from 'shared/icons/trash_16.svg?react';
import { useShallow } from 'shared/lib/zustand';
import { Header } from 'shared/ui/Header';

import { useTranslation } from '../../lib';

export type TQuestionPageHeaderProps = {
  className?: string;
  onFormSubmit: () => void;
  onFormReset: () => void;
};

export const QuestionPageHeader: FC<TQuestionPageHeaderProps> = (props) => {
  const { className, onFormSubmit, onFormReset } = props;
  const [isLoading, isEditMode, data, setEditMode] = useQuestionStore(
    useShallow((state) => [state.isLoading, state.isEditMode, state.data, state.setEditMode]),
  );
  const { t } = useTranslation();
  const isUserAdmin = useUserHasRole(UserRole.Admin);
  const form = useFormContext();

  const handleReset = () => {
    onFormReset();
    setEditMode(false);
  };

  const handleDeleteQuestionClick = useDeleteQuestionClick();

  const deleteButtonHeader =
    data && isUserAdmin ? (
      <Button
        view={'outlined'}
        size={'l'}
        disabled={isLoading}
        onClick={() => {
          handleDeleteQuestionClick(data.id, data.nameRu);
        }}
        title={t('deleteQuestion')}
      >
        <Icon fill={'black'} data={TrashIcon} />
      </Button>
    ) : null;

  return (
    <Header className={className} title={data?.nameRu} isLoading={isLoading} testId={TEST_ID.questionPage.header}>
      {isEditMode ? (
        <>
          {deleteButtonHeader ? <ActionBar.Item>{deleteButtonHeader}</ActionBar.Item> : null}

          <ActionBar.Item>
            <Button view={'outlined'} size={'l'} onClick={handleReset} disabled={form.formState.isSubmitting}>
              {t('cancel')}
            </Button>
          </ActionBar.Item>

          <ActionBar.Item>
            <Button
              view={'action'}
              size={'l'}
              onClick={onFormSubmit}
              disabled={!form.formState.isDirty}
              loading={form.formState.isSubmitting}
            >
              {t('save')}
            </Button>
          </ActionBar.Item>
        </>
      ) : (
        <>
          {deleteButtonHeader ? <ActionBar.Item>{deleteButtonHeader}</ActionBar.Item> : null}

          <ActionBar.Item>
            <ContentFilterButton />
          </ActionBar.Item>

          <ActionBar.Item>
            <Button
              view={'outlined'}
              size={'l'}
              disabled={isLoading}
              onClick={() => setEditMode(true)}
              title={t('editContent')}
            >
              <Icon data={PencilIcon} />
            </Button>
          </ActionBar.Item>
        </>
      )}
    </Header>
  );
};
