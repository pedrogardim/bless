import { getLocales } from 'expo-localization';
import { initReactI18next } from 'react-i18next';
import i18n from 'i18next';
import * as pt from './pt.json';
import * as en from './en.json';
import * as es from './es.json';

i18n.use(initReactI18next).init({
  compatibilityJSON: 'v3',
  resources: { en, pt, es },
  fallbackLng: 'pt',
  lng: getLocales()[0].languageCode,
  interpolation: {
    escapeValue: false,
  },
});
