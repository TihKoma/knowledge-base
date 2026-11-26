import { Text } from '@gravity-ui/uikit';
import { type FC } from 'react';

import { TEST_ID } from 'shared/constants/testId';

import { useTranslationMaintenanceScreen } from './MaintenanceScreen.i18n';
import maintenanceIllustration from './maintenance-illustration.svg';
import { useMaintenanceStore } from './useMaintenanceStore';

import s from './MaintenanceScreen.module.scss';

export const MaintenanceScreen: FC = () => {
  const { t } = useTranslationMaintenanceScreen();
  const detail = useMaintenanceStore((state) => state.detail);

  return (
    <div className={s.container} data-qa={TEST_ID.maintenanceScreen.container}>
      <img className={s.illustration} src={maintenanceIllustration} alt={'service unavailable'} />
      <Text variant={'display-1'} className={s.title}>
        {t('title')}
      </Text>
      <Text variant={'body-2'} color={'secondary'} className={s.description}>
        {detail || t('defaultDescription')}
      </Text>
    </div>
  );
};
