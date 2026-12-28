import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useParams } from 'react-router'
import ErrorMessage from '../components/ui/ErrorMessage'
import { useAuthStore } from '../features/auth/store/authStore'
import OrderDetails from '../features/checkout/components/OrderDetails'
import { orderQueries } from '../features/checkout/services/orderQueries'
import { usePageTitle } from '../hooks/usePageTitle'

function OrderPage() {
  const { t } = useTranslation()
  const location = useLocation()
  const { number = '' } = useParams()
  const user = useAuthStore((state) => state.user)

  const {
    data: order,
    isPending,
    isLoadingError,
    refetch,
  } = useQuery(orderQueries.detail(number, user?.id ?? null))

  const isMissing = !order && !isPending && !isLoadingError
  const orderTitle = order ? `${t('orderPage.number')} ${order.number}` : undefined
  usePageTitle(isMissing ? t('orderPage.notFoundTitle') : orderTitle)

  if (isPending) {
    return (
      <p role="status" className="px-4 py-20 text-center text-gray-500">
        {t('request.loading')}
      </p>
    )
  }

  if (isLoadingError) {
    return <ErrorMessage onRetry={() => void refetch()} />
  }

  if (!order) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold">{t('orderPage.notFoundTitle')}</h1>
        <p className="mt-4 text-gray-500">{t('orderPage.notFoundText')}</p>

        {!user && (
          <p className="mt-2 text-gray-500">
            {t('orderPage.loginHint')}{' '}
            <Link to="/login" state={{ from: location }} className="text-brand-black underline">
              {t('auth.login.title')}
            </Link>
          </p>
        )}

        <Link
          to="/products"
          className="mt-8 inline-block bg-brand-black px-6 py-3 text-white hover:bg-gray-800"
        >
          {t('orderPage.continueShopping')}
        </Link>
      </section>
    )
  }

  return <OrderDetails order={order} />
}

export default OrderPage
