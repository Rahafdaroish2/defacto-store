import { useTranslation } from 'react-i18next'

export interface LocalizedText {
  en: string
  ar: string
}

// Carts and orders saved before product names were translated contain plain strings
export type SavedText = LocalizedText | string

export function useLocalizedText() {
  const { i18n } = useTranslation()
  const language = i18n.language === 'ar' ? 'ar' : 'en'

  return (text: SavedText) => (typeof text === 'string' ? text : text[language])
}
