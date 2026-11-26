import { Button, type ButtonProps, Icon } from '@gravity-ui/uikit';
import { type FC } from 'react';

import GlobeIcon from 'shared/icons/globe_16.svg?react';

import { useTranslation } from './TranslateButton.i18n';

import s from './TranslateButton.module.scss';

export const TranslateButton: FC<ButtonProps> = ({ children, ...props }) => {
  const { t } = useTranslation();

  return (
    <Button view={'flat-secondary'} size={'xs'} className={s.root} {...props}>
      <Icon data={GlobeIcon} size={12} /> {children ?? t('translate')}
    </Button>
  );
};
