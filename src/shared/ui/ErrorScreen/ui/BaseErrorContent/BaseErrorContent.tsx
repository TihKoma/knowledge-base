import { Button, Text } from '@gravity-ui/uikit';
import { type FC } from 'react';

import { Logo } from '../../../Logo';
import { useTranslationBaseErrorContent } from '../../lib';

import s from './BaseErrorContent.module.scss';

type BaseErrorContentProps = {
  onRetry: () => void;
};

export const BaseErrorContent: FC<BaseErrorContentProps> = ({ onRetry }) => {
  const { t } = useTranslationBaseErrorContent();

  return (
    <div className={s.container}>
      <Logo size={120} />
      <Text variant={'display-1'}>{t('title')}</Text>
      <Text variant={'body-1'} color={'secondary'}>
        {t('description')}
      </Text>
      <Button className={s.button} size={'l'} onClick={onRetry}>
        {t('buttonText')}
      </Button>
    </div>
  );
};
