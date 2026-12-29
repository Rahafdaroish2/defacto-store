import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import ErrorMessage from '../components/ui/ErrorMessage'
import { useAuthStore } from '../features/auth/store/authStore'
import OrderCard from '../features/checkout/components/OrderCard'
import { orderQueries } from '../features/checkout/services/orderQueries'
import { usePageTitle } from '../hooks/usePageTitle'

function OrdersPage() {
  const user = useAuthStore((state) => state.user)

  // ProtectedRoute already guarantees a user; this narrows the type
  return user && <OrderList userId={user.id} />
}

function OrderList({ userId }: { userId: string }) {
  const { t } = useTranslation()
  usePageTitle(t('ordersPage.title'))

  const { data: orders, isLoadingError, refetch } = useQuery(orderQueries.list(userId))

  if (isLoadingError) {
    return <ErrorMessage onRetry={() => void refetch()} />
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold">{t('ordersPage.title')}</h1>

      {!orders && (
        <p role="status" className="py-12 text-center text-gray-500">
          {t('request.loading')}
        </p>
      )}

      {orders?.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-gray-500">{t('ordersPage.empty')}</p>

          <Link
            to="/products"
            className="mt-6 inline-block bg-brand-black px-6 py-3 text-white hover:bg-gray-800"
          >
            {t('ordersPage.startShopping')}
          </Link>
        </div>
      )}

      {orders && orders.length > 0 && (
        <ul className="mt-8 space-y-4">
          {orders.map((order) => (
            <li key={order.number}>
              <OrderCard order={order} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default OrdersPage
