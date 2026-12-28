import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { useAuthStore } from '../features/auth/store/authStore'
import { usePageTitle } from '../hooks/usePageTitle'

function AccountPage() {
  const { t } = useTranslation()
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  usePageTitle(t('account'))

  // ProtectedRoute already guarantees a user; this narrows the type
  if (!user) {
    return null
  }

  return (
    <section className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold break-words text-brand-black">
        {t('accountPage.greeting', { name: user.name })}
      </h1>

      <dl className="mt-8 space-y-4 border-y border-gray-200 py-6">
        <div>
          <dt className="text-sm text-gray-500">{t('auth.name')}</dt>
          <dd className="mt-1 font-medium break-words">{user.name}</dd>
        </div>

        <div>
          <dt className="text-sm text-gray-500">{t('auth.email')}</dt>
          <dd className="mt-1 font-medium break-words">
            <bdi>{user.email}</bdi>
          </dd>
        </div>
      </dl>

      <div className="mt-8 flex flex-wrap gap-4">
        <Link to="/wishlist" className="border border-gray-300 px-6 py-3 hover:border-brand-black">
          {t('wishlist')}
        </Link>

        <button
          type="button"
          onClick={logout}
          className="bg-brand-black px-6 py-3 text-white hover:bg-gray-800"
        >
          {t('accountPage.logout')}
        </button>
      </div>
    </section>
  )
}

export default AccountPage
