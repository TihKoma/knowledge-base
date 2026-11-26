import axios, { isAxiosError } from 'axios';

import { TECHNICAL_WORK_STATUS } from 'shared/constants/httpStatus';
import { createStore } from 'shared/lib/zustand';

const POLL_URL = '/back/v1/users/myself/';
const POLL_INTERVAL = 30_000;
const POLL_JITTER = 5000;

const getNextInterval = () => POLL_INTERVAL + Math.random() * POLL_JITTER;

// Отдельный axios instance т.к. на $api лежит interceptor который вызывает enable
const pollingClient = axios.create({
  withCredentials: true,
});

type TMaintenanceState = {
  isActive: boolean;
  detail: string | null;
};

const initialState: TMaintenanceState = {
  isActive: false,
  detail: null,
};

export const useMaintenanceStore = createStore(initialState, (setState, getState) => {
  let timer: number;

  const schedulePoll = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(poll, getNextInterval());
  };

  const poll = async () => {
    try {
      await pollingClient.get(POLL_URL);
      window.location.reload();

      return;
    } catch (error) {
      // если упали с 418, 500+ — сервис ещё недоступен, продолжаем поллить
      if (!isAxiosError(error) || error.response?.status !== TECHNICAL_WORK_STATUS || error.response?.status < 500) {
        window.location.reload();

        return;
      }
    }
    schedulePoll();
  };

  const enable = (detail: string | null) => {
    if (getState().isActive) return;

    setState((state) => {
      state.isActive = true;
      state.detail = detail;
    });

    schedulePoll();
  };

  return { enable };
});

const { enable } = useMaintenanceStore.getState();

export const maintenanceModel = { enable };
