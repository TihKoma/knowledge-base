import { Button, Icon, Label, Text } from '@gravity-ui/uikit';

import { useQuestionStore } from 'entities/question';
import { TEST_ID } from 'shared/constants/testId';
import PlusIcon from 'shared/icons/plus_12.svg?react';

import { useTranslation } from '../../lib';

import { showAddFolderModal } from './AddFolderModal';
import { showRemoveFolderModal } from './RemoveFolderModal';

import s from './FoldersList.module.scss';

export const FoldersList = () => {
  const folders = useQuestionStore((s) => s.data?.parentFolders) ?? [];
  const { t } = useTranslation();

  return (
    <div className={s.container} data-qa={TEST_ID.questionPage.foldersList}>
      <div className={s.title}>
        <Text variant={'subheader-3'}>{t('foldersListTitle')}</Text>
        <Button view={'flat-info'} size={'xs'} onClick={() => showAddFolderModal()}>
          <Icon data={PlusIcon} />
          {t('addToFolder')}
        </Button>
      </div>

      <div className={s.list}>
        {folders.map(({ id, name }) => (
          <Label
            key={id}
            size={'s'}
            className={s.listItem}
            type={folders.length > 1 ? 'close' : 'default'}
            onCloseClick={() => showRemoveFolderModal(id, name)}
            qa={TEST_ID.questionPage.foldersListItem}
          >
            {name}
          </Label>
        ))}
      </div>
    </div>
  );
};
