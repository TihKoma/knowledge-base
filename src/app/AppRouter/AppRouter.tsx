import { enableSearchParamsHistorySync } from '@yandex-infradev/shared/searchParams';
import { ModalsContainer } from '@yandex-infradev/show-modal';
import { type FC } from 'react';
import { Outlet, Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router';

import { FolderPage } from 'pages/FolderPage';
import { HomePage } from 'pages/HomePage/ui/HomePage';
import { NotFoundPage } from 'pages/NotFoundPage';
import { QuestionPage } from 'pages/QuestionPage';
import { Routes } from 'shared/constants/routes';
import { rum } from 'shared/lib/rum';

import { useTitleManager } from '../TitleManager';
import { TreeLayout } from '../layouts';

const WithRouterContext: FC = () => {
  rum.useUpdatePage();
  useTitleManager();

  return (
    <>
      <Outlet />
      <ModalsContainer delayBeforeUnmount={150} visibilityProperty={'open'} />
    </>
  );
};

const routes = createRoutesFromElements(
  <Route Component={WithRouterContext}>
    <Route Component={TreeLayout}>
      <Route path={Routes.HOME} Component={HomePage} />
      <Route path={Routes.FOLDER} Component={FolderPage} />
      <Route path={Routes.QUESTION} Component={QuestionPage} />
    </Route>
    <Route path={'*'} Component={NotFoundPage} />
  </Route>,
);

const getBaseName = () => {
  // Развертывание тестовых веточек доступно только на тестовом стенде
  if (!location.host.includes('test')) {
    return;
  }

  const regex = /^(\/INFRADEV-\d+\/)/;

  return regex.exec(window.location.pathname)?.[0];
};

const router = createBrowserRouter(routes, { basename: getBaseName() });

enableSearchParamsHistorySync();

export const AppRouter: FC = () => {
  return <RouterProvider router={router} />;
};
