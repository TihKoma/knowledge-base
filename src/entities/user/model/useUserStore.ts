import { createGetAbortSignal } from '@yandex-infradev/shared/api';
import { type AxiosError, isCancel } from 'axios';

import { metrika } from 'shared/lib/metrika';
import { rum } from 'shared/lib/rum';
import { createStore } from 'shared/lib/zustand';

import { api } from '../api';

import { transformUserData } from './transformUserData';
import { type TUserStoreState } from './types';

const initialState: TUserStoreState = {
  data: null,
  isLoading: false,
  error: null,
};

const { getAbortSignal } = createGetAbortSignal();

export const useUserStore = createStore(initialState, (setState) => {
  setState({ error: null, isLoading: true });

  const getUser = async () => {
    try {
      const data = await api.getUser({ abortSignal: getAbortSignal('getUser') });

      metrika.setUser(data.login);

      setState({ data: transformUserData(data), isLoading: false, error: null });
    } catch (error) {
      if (isCancel(error)) {
        return;
      }

      setState({ isLoading: false, error: error as AxiosError });
      rum.logError({ error, block: 'entities.user.model.useUserStore.getUser' });
      throw error;
    }
  };

  return {
    getUser,
  };
});

const { getUser } = useUserStore.getState();
const getUserInfo = () => {
  const data = useUserStore.getState().data;

  if (!data) {
    return null;
  }

  return {
    login: data.login,
  };
};

export const userModel = { getUser, getUserInfo };
