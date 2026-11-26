import { useMount } from '@yandex-infradev/shared/hooks';
import { useEffect } from 'react';
import { useLocation } from 'react-router';

import { contentFilterModel, useContentFilterStore } from '../model';

import { contentFilterSearchParams } from './contentFilterSearchParams';

export const useContentFilterSearchParamsSync = () => {
  const location = useLocation();

  // для восстановления фильтра из URL при загрузке страницы
  useMount(() => {
    const login = contentFilterSearchParams.data.login;

    if (login && !useContentFilterStore.getState().user) {
      contentFilterModel.getUserInfo(login).catch(() => {});
    }
  });

  // для синхронизации login в URL после навигации (navigate() сбрасывает query-параметры)
  useEffect(() => {
    const login = useContentFilterStore.getState().user?.login;

    if (login && contentFilterSearchParams.data.login !== login) {
      contentFilterSearchParams.data.login = login;
    }
  }, [location.pathname]);
};
