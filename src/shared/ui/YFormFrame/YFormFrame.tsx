import { Loader, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';

import { useTranslation } from './YFormFrame.i18n';
import { useYFormFrame } from './useYFormFrame';

import s from './YFormFrame.module.scss';

export type TYFormFrameProps = {
  url: string;
  /** Предзаполненные поля формы, будут переданы квери параметрами в iframe */
  preFilledFields?: Record<string, string | number | boolean>;
};

export const YFormFrame: FC<TYFormFrameProps> = (props) => {
  const { src, height, isLoading, isError } = useYFormFrame(props);
  const { t } = useTranslation();

  return (
    <div className={s.container}>
      {isError ? (
        <div className={s.error}>
          <Text variant={'header-1'}>{t('errorTitle')}</Text>
          <Text variant={'body-3'}>{t('errorDescription')}</Text>
        </div>
      ) : (
        <iframe className={clsx(s.iframe, { [s.loading]: isLoading })} src={src} height={height} />
      )}
      {isLoading && !isError ? <Loader size={'l'} className={s.loader} /> : null}
    </div>
  );
};
