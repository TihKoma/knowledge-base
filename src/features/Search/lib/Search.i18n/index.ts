import { createTranslation } from 'shared/lib/i18n';

import { en } from './en';
import { ru } from './ru';

export const { useTranslation, Trans, t } = createTranslation<typeof ru>({ ru, en });
export type TKeys = Parameters<typeof t>[0];
