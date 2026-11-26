import { createWithHAR } from '@yandex-infradev/playwright-helpers';

import { HAR_FOLDER, IS_UPDATE_HAR_FILES, WEB_SERVER_URL } from '../constants';

const PATTERNS = [
  '*/back/**',
  '*/admin/**',
  '*/search.yandex-team.ru/suggest/**',
  '*/staff-api.yandex-team.ru/**',
  '**/jing.yandex-team.ru/**',
];

export const withHar = createWithHAR({
  patterns: PATTERNS,
  isUpdate: IS_UPDATE_HAR_FILES,
  harFolder: HAR_FOLDER,
  webServerUrl: WEB_SERVER_URL,
});
