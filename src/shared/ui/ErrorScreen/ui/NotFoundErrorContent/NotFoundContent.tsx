import { Button, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { useNavigate } from 'react-router';

import { FeatureFlag, useFeatureFlag } from 'entities/user';
import { Routes } from 'shared/constants/routes';
import { FlappyBeeGame } from 'shared/ui/FlappyBeeGame';

import { Logo } from '../../../Logo';
import { useTranslationNotFoundErrorContent } from '../../lib';

import s from './NotFoundErrorContent.module.scss';

export const NotFoundErrorContent = () => {
  const { t } = useTranslationNotFoundErrorContent();
  const navigate = useNavigate();
  const isFlappyBeeEnabled = useFeatureFlag(FeatureFlag.USE_FLAPPY_BEE_GAME);

  const goToHome = () => {
    navigate(Routes.HOME);
  };

  return (
    <div className={s.container}>
      <Logo size={120} />
      <Text variant={'display-1'}>{t('title')}</Text>
      <Text variant={'body-1'} color={'secondary'}>
        {t('description')}
      </Text>
      <Button className={clsx({ [s.button]: !isFlappyBeeEnabled })} size={'l'} onClick={goToHome}>
        {t('buttonText')}
      </Button>
      {isFlappyBeeEnabled ? <FlappyBeeGame /> : null}
    </div>
  );
};
