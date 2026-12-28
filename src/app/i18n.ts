import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import en from '../locales/en/translation.json'
import ar from '../locales/ar/translation.json'

const LANGUAGE_KEY = 'defacto-language'
const savedLanguage = localStorage.getItem(LANGUAGE_KEY) === 'ar' ? 'ar' : 'en'

// Runs before the first render too, so an Arabic page doesn't start left-to-right
function applyLanguage(language: string) {
  document.documentElement.lang = language
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
}

applyLanguage(savedLanguage)

i18n.on('languageChanged', (language) => {
  localStorage.setItem(LANGUAGE_KEY, language)
  applyLanguage(language)
})

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: en,
    },
    ar: {
      translation: ar,
    },
  },
  lng: savedLanguage,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
