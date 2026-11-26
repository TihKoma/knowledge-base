import { Text } from '@gravity-ui/uikit';
import { type FC } from 'react';

import { useTranslation } from '../Suggest.i18n';

import s from '../Suggest.module.scss';

export type TErrorScreenProps = {
  error: Error;
};

export const DefaultErrorScreen: FC<TErrorScreenProps> = () => {
  const { t } = useTranslation();

  return (
    <div className={s.errorScreen}>
      <Text variant={'body-1'}>{t('errorMessage')}</Text>
    </div>
  );
};
