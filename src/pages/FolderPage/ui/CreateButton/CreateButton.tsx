import { Button, Icon, Popover } from '@gravity-ui/uikit';
import { type FC, useState } from 'react';

import { useIsRootFolder } from 'entities/folder';
import FileIcon from 'shared/icons/file_16.svg?react';
import FolderIcon from 'shared/icons/folder_16.svg?react';
import PlusIcon from 'shared/icons/plus_16.svg?react';

import { useTranslation } from '../../lib';
import { useAddFolderClick, useAddQuestionClick } from '../../model';

import s from './CreateButton.module.scss';

export type TCreateButtonProps = {
  className?: string;
  disabled?: boolean;
};

export const CreateButton: FC<TCreateButtonProps> = (props) => {
  const { className, disabled } = props;
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const handleAddFolderClick = useAddFolderClick();
  const handleAddQuestionClick = useAddQuestionClick();
  const isRootFolder = useIsRootFolder();

  const content = (
    <div className={s.list} onClick={() => setOpen(false)}>
      <Button view={'flat-secondary'} className={s.listItem} onClick={handleAddFolderClick}>
        <Icon data={FolderIcon} />
        {t('addFolder')}
      </Button>
      {!isRootFolder && (
        <Button view={'flat-secondary'} className={s.listItem} onClick={handleAddQuestionClick}>
          <Icon data={FileIcon} />
          {t('addQuestion')}
        </Button>
      )}
    </div>
  );

  return (
    <Popover placement={'bottom-end'} trigger={'click'} open={open} onOpenChange={setOpen} content={content}>
      <Button view={'outlined'} size={'l'} disabled={disabled} className={className} title={t('addContent')}>
        <Icon data={PlusIcon} />
      </Button>
    </Popover>
  );
};
