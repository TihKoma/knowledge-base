import { createTranslation } from 'shared/lib/i18n';

import { en } from './en';
import { ru } from './ru';

export const { useTranslation: useTranslationBaseErrorContent } = createTranslation<typeof ru>({ ru, en });
