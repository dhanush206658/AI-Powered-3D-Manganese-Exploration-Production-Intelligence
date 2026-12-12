import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import ta from './locales/ta.json';
import te from './locales/te.json';
import kn from './locales/kn.json';
import sr from './locales/sr.json';
import zhCN from './locales/zh-CN.json';
import ml from './locales/ml.json';

const savedLang = localStorage.getItem('manganex_lang') || 'en';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ta: { translation: ta },
      te: { translation: te },
      kn: { translation: kn },
      sr: { translation: sr },
      'zh-CN': { translation: zhCN },
      ml: { translation: ml },
    },
    lng: savedLang,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
