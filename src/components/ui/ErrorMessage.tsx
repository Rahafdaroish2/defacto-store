import { useTranslation } from 'react-i18next'

interface ErrorMessageProps {
  onRetry: () => void
}

function ErrorMessage({ onRetry }: ErrorMessageProps) {
  const { t } = useTranslation()

  return (
    <div role="alert" className="mx-auto max-w-7xl px-4 py-20 text-center">
      <h2 className="text-xl font-semibold">{t('request.errorTitle')}</h2>

      <p className="mt-3 text-gray-500">{t('request.errorText')}</p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-6 bg-brand-black px-6 py-3 text-white hover:bg-gray-800"
      >
        {t('request.retry')}
      </button>
    </div>
  )
}

export default ErrorMessage
