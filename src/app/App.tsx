import { Spin, Text, ToasterComponent } from '@gravity-ui/uikit';
import { type FC } from 'react';

import './styles/main.scss';

import { APP_VERSION } from 'shared/constants/environment';
import { ThemeProvider } from 'shared/ui/ThemeProvider';

import { AppError } from './AppError';
import { AppRouter } from './AppRouter';
import { MaintenanceScreen, useMaintenanceStore } from './MaintenanceScreen';
import { ToasterProvider } from './ToasterProvider';
import { useInitApp } from './useInitApp';

import s from './App.module.scss';

export const App: FC = () => {
  const isMaintenance = useMaintenanceStore((state) => state.isActive);
  const { isLoading, error } = useInitApp();
  const showErrorScreen = Boolean(!isLoading && error);
  const showRouter = Boolean(!isLoading && !error);

  const content = isMaintenance ? (
    <MaintenanceScreen />
  ) : (
    <>
      {isLoading ? <Spin size={'l'} className={s.loader} /> : null}
      {showErrorScreen ? <AppError error={error} /> : null}
      {showRouter ? <AppRouter /> : null}
    </>
  );

  return (
    <ToasterProvider>
      <ThemeProvider>
        {content}
        <Text variant={'caption-1'} color={'secondary'} className={s.version}>
          {APP_VERSION}
        </Text>
        <ToasterComponent />
      </ThemeProvider>
    </ToasterProvider>
  );
};
