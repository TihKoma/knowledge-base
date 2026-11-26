import { Button, Icon } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';

import AddIcon from 'shared/icons/add_16.svg?react';

import { useTranslation } from '../../lib';
import { showCreateFolderModal } from '../CreateFolderModal';

import s from './CreateRootFolderButton.module.scss';

export type TCreateRootFolderButtonProps = {
  className?: string;
};

export const CreateRootFolderButton: FC<TCreateRootFolderButtonProps> = ({ className }) => {
  const { t } = useTranslation();

  return (
    <Button
      className={clsx(s.container, className)}
      view={'flat'}
      size={'l'}
      width={'max'}
      onClick={() => showCreateFolderModal(null)}
    >
      <Icon data={AddIcon} size={16} />
      {t('createRootFolderButton')}
    </Button>
  );
};
