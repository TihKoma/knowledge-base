import { $api } from 'shared/lib/axios';

import { type TGetUserRequest, type TGetUserResponse } from './types';

export const getUser = async ({ abortSignal }: TGetUserRequest): Promise<TGetUserResponse> => {
  const { data } = await $api.get('/v1/users/myself/', { signal: abortSignal });

  return data;
};
