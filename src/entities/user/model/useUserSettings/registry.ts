import { z } from 'zod';

import { UserSettings } from '../../api';

type TUserSettingConfig<TSchema extends z.ZodType> = {
  schema: TSchema;
  transform?: (value: string) => unknown;
};

const defineUserSettingConfig = <TSchema extends z.ZodType>(config: TUserSettingConfig<TSchema>) => config;

const parseJsonSetting = (value: string): unknown => JSON.parse(value);

export const userSettingRegistry = {
  [UserSettings.SEARCH_CONFIG]: defineUserSettingConfig({
    schema: z.object({
      coefficient_k: z.number().optional(),
      fts_weight: z.number().optional(),
      limit: z.number().optional(),
      similarity_weight: z.number().optional(),
      weight_answer: z.number().optional(),
      weight_folder: z.number().optional(),
      weight_question: z.number().optional(),
    }),
    transform: parseJsonSetting,
  }),
  [UserSettings.AI_SEARCH_CONFIG]: defineUserSettingConfig({
    schema: z.object({ limit: z.number().optional() }),
    transform: parseJsonSetting,
  }),
  [UserSettings.YaFormFeedback]: defineUserSettingConfig({
    schema: z.url(),
  }),
} satisfies Record<UserSettings, TUserSettingConfig<z.ZodType>>;

export type TUserSettingValue<TUserSetting extends UserSettings> = z.infer<
  (typeof userSettingRegistry)[TUserSetting]['schema']
>;

export type TSearchConfig = TUserSettingValue<UserSettings.SEARCH_CONFIG>;
export type TAiSearchConfig = TUserSettingValue<UserSettings.AI_SEARCH_CONFIG>;
