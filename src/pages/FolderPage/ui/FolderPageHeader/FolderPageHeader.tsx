import { ActionBar } from '@gravity-ui/navigation';
import { Button, Icon } from '@gravity-ui/uikit';
import { type FC } from 'react';
import { useFormContext } from 'react-hook-form';

import { useFolderStore } from 'entities/folder';
import { UserRole, useUserHasRole } from 'entities/user';
import { ContentFilterButton } from 'features/ContentFilter';
import { TEST_ID } from 'shared/constants/testId';
import PencilIcon from 'shared/icons/pencil_16.svg?react';
import TrashIcon from 'shared/icons/trash_16.svg?react';
import { Header } from 'shared/ui/Header';

import { useTranslation } from '../../lib';
import { useDeleteFolderClick } from '../../model';
import { CreateButton } from '../CreateButton';

type TFolderPageHeaderProps = {
  className?: string;
  onFormSubmit: () => void;
  onFormReset: () => void;
};

export const FolderPageHeader: FC<TFolderPageHeaderProps> = (props) => {
  const { className, onFormSubmit, onFormReset } = props;
  const { isLoading, data, isEditMode, setEditMode } = useFolderStore();
  const form = useFormContext();
  const { t } = useTranslation();
  const isUserAdmin = useUserHasRole(UserRole.Admin);

  const handleReset = () => {
    onFormReset();
    setEditMode(false);
  };

  const handleDeleteFolderClick = useDeleteFolderClick();

  const deleteButtonHeader =
    data?.id && isUserAdmin ? (
      <Button
        view={'outlined'}
        size={'l'}
        disabled={isLoading}
        onClick={() => {
          handleDeleteFolderClick(data?.id, data?.nameRu);
        }}
        title={t('deleteFolder')}
      >
        <Icon fill={'black'} data={TrashIcon} />
      </Button>
    ) : null;

  return (
    <Header className={className} isLoading={isLoading} title={data?.nameRu} testId={TEST_ID.folderPage.header}>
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
            <CreateButton disabled={isLoading} />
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
