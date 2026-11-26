import { type TGetUserResponse } from '../api';

import { type TSettings, type TUserData } from './types';

export const transformUserData = (data: TGetUserResponse): TUserData => {
  return {
    ...data,
    featureFlags: data.featureFlags.reduce<TUserData['featureFlags']>((acc, current) => {
      acc[current.name] = current.state;

      return acc;
    }, {}),
    settings: data.settings.reduce<TSettings>((acc, current) => {
      acc[current.name] = current.value;

      return acc;
    }, {}),
    roles: new Set(data.roles),
  };
};
