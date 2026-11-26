import { type AxiosError } from 'axios';

import { type FeatureFlag, type UserRole, type UserSettings } from '../api';

export type TSettings = Partial<Record<UserSettings, string>>;

export type TUserData = {
  login: string;
  firstName: string;
  lastName: string;
  featureFlags: Partial<Record<FeatureFlag, boolean>>;
  settings: TSettings;
  roles: Set<UserRole>;
};

export type TUserStoreState = {
  data: TUserData | null;
  isLoading: boolean;
  error: AxiosError | null;
};
