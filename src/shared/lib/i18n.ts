import { use } from 'i18next';
import { initReactI18next } from 'react-i18next';

// eslint-disable-next-line react-hooks/rules-of-hooks
use(initReactI18next).init({
  resources: {},
  lng: 'ru',
  interpolation: {
    escapeValue: false,
  },
});

export { createTranslation, getLanguage, setLanguage } from '@yandex-infradev/shared/i18next';
