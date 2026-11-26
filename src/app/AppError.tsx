import { Text } from '@gravity-ui/uikit';
import { HttpStatusCode, isAxiosError } from 'axios';
import { type FC } from 'react';

import { Logo } from '../shared/ui/Logo';

import { useTranslation } from './App.i18n';

import s from './App.module.scss';

export type TAppErrorProps = {
  error: unknown;
};

export const AppError: FC<TAppErrorProps> = (props) => {
  const { error } = props;
  const { t } = useTranslation();
  const isNotAllowed =
    isAxiosError(error) &&
    error.status &&
    [HttpStatusCode.NotFound, HttpStatusCode.Forbidden, HttpStatusCode.Unauthorized].includes(error.status);

  return (
    <div className={s.errorContainer}>
      <Logo size={120} />
      <Text variant={'display-1'}>{t('errorTitle')}</Text>
      <Text variant={'body-1'} color={'secondary'}>
        {t(isNotAllowed ? 'errorUnauthorizedDescription' : 'errorDescription')}
      </Text>
    </div>
  );
};
