import { Button, Icon, Label, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';

import SearchIcon from 'shared/icons/search_16.svg?react';

import { useTranslation } from '../../lib';
import { showSearchModal } from '../SearchModal';

import s from './SearchButton.module.scss';

type TSearchButtonProps = {
  className?: string;
};

export const SearchButton: FC<TSearchButtonProps> = (props) => {
  const { className } = props;
  const { t } = useTranslation();

  return (
    <Button view={'flat'} size={'l'} width={'max'} className={clsx(s.container, className)} onClick={showSearchModal}>
      <Icon data={SearchIcon} />
      {t('searchButton')}
      <Label size={'xs'} className={s.aiLabel}>
        <Text variant={'caption-2'} color={'secondary'}>
          AI
        </Text>
      </Label>
    </Button>
  );
};
