import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { usePageTitle } from '../hooks/usePageTitle'

function NotFoundPage() {
  const { t } = useTranslation()
  usePageTitle(t('notFoundPage.title'))

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 text-center">
      <p className="text-5xl font-bold text-gray-500">404</p>
      <h1 className="mt-4 text-3xl font-bold">{t('notFoundPage.title')}</h1>
      <p className="mt-4 text-gray-500">{t('notFoundPage.text')}</p>

      <Link
        to="/"
        className="mt-8 inline-block bg-brand-black px-6 py-3 text-white hover:bg-gray-800"
      >
        {t('notFoundPage.backHome')}
      </Link>
    </section>
  )
}

export default NotFoundPage
