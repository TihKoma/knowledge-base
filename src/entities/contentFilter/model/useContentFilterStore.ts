import { createGetAbortSignal } from '@yandex-infradev/shared/api';
import { type AxiosError, isCancel } from 'axios';

import { getErrorDetails, showErrorToast } from 'shared/lib/errors';
import { rum } from 'shared/lib/rum';
import { createStore } from 'shared/lib/zustand';

import { api } from '../api';
import { contentFilterSearchParams, t } from '../lib';

import { type TContentFilterState } from './types';

const initialState: TContentFilterState = { user: null, isLoading: false, error: null };

const { getAbortSignal } = createGetAbortSignal();

export const useContentFilterStore = createStore(initialState, (setState) => {
  const getUserInfo = async (login: string) => {
    setState({ user: null, error: null, isLoading: true });

    try {
      const data = await api.getUserInfoByLogin({
        login,
        abortSignal: getAbortSignal('getUserInfo'),
      });

      setState({ user: { login: data.login, audiences: data.audiences }, isLoading: false, error: null });
      contentFilterSearchParams.data.login = data.login;
    } catch (error) {
      if (isCancel(error)) {
        return;
      }

      setState({ isLoading: false, user: null, error: error as AxiosError });
      contentFilterSearchParams.data.login = undefined;
      rum.logError({ error, block: 'entities.contentFilter.model.useContentFilterStore.getUserInfo' });
      showErrorToast({
        error,
        title: t('getUserInfoErrorTitle'),
        description: getErrorDetails(error),
      });
      throw error;
    }
  };

  const reset = () => {
    setState({ user: null, isLoading: false, error: null });
    contentFilterSearchParams.data.login = undefined;
  };

  return {
    getUserInfo,
    reset,
  };
});

const { getUserInfo, reset } = useContentFilterStore.getState();

export const contentFilterModel = { getUserInfo, reset };
