import { type TSegmentedControlOption } from '../SegmentedControl';

import { t } from './LnaugageToggler.i18n';

export enum Language {
  RU = 'RU',
  EN = 'EN',
}

export const LANGUAGE_OPTIONS: TSegmentedControlOption<Language>[] = Object.values(Language).map((value) => ({
  value,
  content: value,
  title: t('changeLanguage', { lang: value }),
}));
