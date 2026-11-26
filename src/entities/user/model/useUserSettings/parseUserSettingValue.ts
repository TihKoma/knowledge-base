import { type UserSettings } from '../../api';

import { logUserSettingValidationError } from './logValidationError';
import { type TUserSettingValue, userSettingRegistry } from './registry';

const parsedUserSettingCache = new Map<UserSettings, unknown>();

export const parseUserSettingValue = <TUserSetting extends UserSettings>(
  settingName: TUserSetting,
  value: string | null,
): TUserSettingValue<TUserSetting> | null => {
  if (parsedUserSettingCache.has(settingName)) {
    return parsedUserSettingCache.get(settingName) as TUserSettingValue<TUserSetting> | null;
  }

  if (value === null) {
    parsedUserSettingCache.set(settingName, null);

    return null;
  }

  const { schema, transform } = userSettingRegistry[settingName];
  let transformedValue: unknown;

  try {
    transformedValue = transform ? transform(value) : value;
  } catch (error) {
    logUserSettingValidationError(settingName, value, 'transform', error);
    parsedUserSettingCache.set(settingName, null);

    return null;
  }

  const parseResult = schema.safeParse(transformedValue);

  if (parseResult.success) {
    parsedUserSettingCache.set(settingName, parseResult.data);

    return parseResult.data as TUserSettingValue<TUserSetting>;
  }

  logUserSettingValidationError(settingName, value, 'schema', parseResult.error);
  parsedUserSettingCache.set(settingName, null);

  return null;
};
