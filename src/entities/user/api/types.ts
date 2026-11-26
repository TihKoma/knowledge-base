export enum FeatureFlag {
  USE_FLAPPY_BEE_GAME = 'USE_FLAPPY_BEE_GAME',
  OPEN_SEARCH_IN_NEW_TAB = 'OPEN_SEARCH_IN_NEW_TAB',
  USE_ANSWER_TEMPLATES = 'USE_ANSWER_TEMPLATES',
  USE_SEARCH_V2 = 'USE_SEARCH_V2',
  USE_SEARCH_MATCHED_WORDS = 'USE_SEARCH_MATCHED_WORDS',
  USE_SEARCH_ON_TYPE = 'USE_SEARCH_ON_TYPE',
  YFM_USE_S3_STORAGE = 'YFM_USE_S3_STORAGE',
}

export type TFeatureFlag = {
  name: FeatureFlag;
  state: boolean;
};

export enum UserSettings {
  /** Конфигурация поиска */
  SEARCH_CONFIG = 'SEARCH_CONFIG',
  /** Конфигурация AI поиска */
  AI_SEARCH_CONFIG = 'AI_SEARCH_CONFIG',
  /** Ссылка на форму с фидбеком */
  YaFormFeedback = 'yaFormFeedback',
}

export enum UserRole {
  Admin = 'administrator',
}

export type TSetting = { name: UserSettings; value: string };

export type TGetUserRequest = {
  abortSignal?: AbortSignal;
};

export type TGetUserResponse = {
  login: string;
  firstName: string;
  lastName: string;
  featureFlags: TFeatureFlag[];
  settings: TSetting[];
  roles: UserRole[];
};
