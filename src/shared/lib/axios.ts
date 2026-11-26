import { createGetAbortSignal } from '@yandex-infradev/shared/api';
import axios, { type AxiosError, HttpStatusCode } from 'axios';
import axiosRetry, { exponentialDelay, isNetworkError, isSafeRequestError } from 'axios-retry';

import { maintenanceModel } from '../../app/MaintenanceScreen/useMaintenanceStore';
import { TECHNICAL_WORK_CODE, TECHNICAL_WORK_STATUS } from '../constants/httpStatus';

import { type TStandardizedErrorDetail } from './errors/errors';
import { getLanguage } from './i18n';

export const $api = axios.create();

axiosRetry($api, {
  retries: 3,
  retryDelay: exponentialDelay,
  retryCondition: (error) => isNetworkError(error) || isSafeRequestError(error) || error.code === 'ECONNABORTED',
});

$api.defaults.headers.common['Accept-Language'] = getLanguage();
$api.defaults.withCredentials = true;
$api.defaults.headers.common.Accept = '*/*';
$api.defaults.baseURL = '/back';

$api.interceptors.response.use(
  (res) => res,
  (err: AxiosError<{ errors?: TStandardizedErrorDetail[] }>) => {
    if (err?.response?.status === HttpStatusCode.Unauthorized) {
      window.location.href = `https://passport.yandex-team.ru/auth/guard?retpath=${window.location.href}`;
    }

    if (err?.response?.status === TECHNICAL_WORK_STATUS) {
      const technicalWorkError = err.response.data?.errors?.find((e) => e.code === TECHNICAL_WORK_CODE);

      maintenanceModel.enable(technicalWorkError?.detail || null);
    }

    throw err;
  },
);

export const sharedSignals = createGetAbortSignal();

export enum SharedSignal {
  /**
   * Используется в loadFolder и loadQuestion так как обе являются сущностями страниц
   * и не должны выполняться одновременно (их выполнение приводит к загрузке дерева)
   */
  GET_PAGE_ENTITY = 'GET_PAGE_ENTITY',
}
