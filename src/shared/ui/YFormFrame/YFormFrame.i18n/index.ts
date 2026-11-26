import { createTranslation } from '@yandex-infradev/shared/i18next';

import { en } from './en';
import { ru } from './ru';

export const { useTranslation } = createTranslation<typeof ru>({ ru, en });
