import { createTranslation } from '../../../lib/i18n';

import { en } from './en';
import { ru } from './ru';

export const { t } = createTranslation<typeof ru>({ ru, en });
