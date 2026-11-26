import { type UserSettings } from '../../api';
import { useUserStore } from '../useUserStore';

import { parseUserSettingValue } from './parseUserSettingValue';

export type { TAiSearchConfig, TSearchConfig, TUserSettingValue } from './registry';

export const getUserSetting = <TUserSetting extends UserSettings>(settingName: TUserSetting) => {
  const settings = useUserStore.getState().data?.settings;

  if (!settings) {
    return null;
  }

  const value = settings[settingName] ?? null;

  return parseUserSettingValue(settingName, value);
};

export const useUserSettings = <TUserSetting extends UserSettings>(settingName: TUserSetting) => {
  const settings = useUserStore((state) => state.data?.settings);

  if (!settings) {
    return null;
  }

  const value = settings[settingName] ?? null;

  return parseUserSettingValue(settingName, value);
};
