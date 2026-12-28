import { useTranslation } from 'react-i18next'

export const isVolume = (size: string) => /^\d+ml$/.test(size)

// Sizes are stored as ids: "M", "4-5Y", "one-size" or "50ml"
export function useSizeLabel() {
  const { t } = useTranslation()

  return (size: string) => {
    if (size === 'one-size') {
      return t('sizes.oneSize')
    }

    return isVolume(size) ? t('sizes.volume', { value: parseInt(size) }) : size
  }
}
