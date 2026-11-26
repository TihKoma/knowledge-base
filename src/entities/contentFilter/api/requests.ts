import { createGetUrl } from '@yandex-infradev/shared/api';

import { $api } from 'shared/lib/axios';

import { type TGetUserInfoArgs, type TGetUserInfoResponse } from './types';

const getUrl = createGetUrl('v1/external_users');

export const getUserInfoByLogin = async ({ login, abortSignal }: TGetUserInfoArgs) => {
  const encodedLogin = encodeURIComponent(login);
  const { data } = await $api.get<TGetUserInfoResponse>(getUrl(encodedLogin), {
    signal: abortSignal,
  });

  return data;
};
