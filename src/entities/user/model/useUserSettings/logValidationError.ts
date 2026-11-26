import { z } from 'zod';

import { rum } from 'shared/lib/rum';

import { type UserSettings } from '../../api';

const MAX_LOGGED_VALUE_LENGTH = 200;

const truncateValue = (value: string) =>
  value.length > MAX_LOGGED_VALUE_LENGTH ? `${value.slice(0, MAX_LOGGED_VALUE_LENGTH)}…` : value;

const formatZodIssues = (zodError: z.ZodError) =>
  zodError.issues.map(({ path, message }) => `${path.length > 0 ? path.join('.') : '<root>'}: ${message}`).join('; ');

const formatValidationReason = (validationError: unknown): string => {
  if (validationError instanceof z.ZodError) {
    return formatZodIssues(validationError);
  }

  if (validationError instanceof Error) {
    return validationError.message;
  }

  return String(validationError);
};

export const logUserSettingValidationError = (
  settingName: UserSettings,
  value: string,
  stage: 'transform' | 'schema',
  validationError: unknown,
) => {
  const reason = formatValidationReason(validationError);
  const error = new Error(
    `User setting "${settingName}" failed at ${stage} stage: ${reason}. Raw value: ${truncateValue(value)}`,
  );

  rum.logError({
    error,
    block: 'entities.user.model.useUserSettings.parseUserSettingValue',
    additional: {
      settingName,
      stage,
      reason,
      value,
    },
  });
};
