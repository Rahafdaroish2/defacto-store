import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useNavigationType } from 'react-router'
import { formatDate } from '../../../utils/formatDate'
import type { Order } from '../types/order'
import OrderSummary from './OrderSummary'

interface OrderDetailsProps {
  order: Order
}

function OrderDetails({ order }: OrderDetailsProps) {
  const { t, i18n } = useTranslation()
  const navigationType = useNavigationType()
  const location = useLocation()
  // Set by checkout and kept after a refresh. Opened from anywhere else, it's an older order.
  const isNewOrder = Boolean((location.state as { isNewOrder?: boolean } | null)?.isNewOrder)
  const headingRef = useRef<HTMLHeadingElement>(null)

  // Checkout replaces itself with this page, and AppLayout only scrolls on PUSH.
  // A refresh or Back is a POP, which keeps the browser's position.
  useEffect(() => {
    if (navigationType === 'REPLACE') {
      window.scrollTo(0, 0)
      headingRef.current?.focus({ preventScroll: true })
    }
  }, [navigationType])

  const { customer } = order

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 ref={headingRef} tabIndex={-1} className="text-3xl font-bold outline-none">
        {t(isNewOrder ? 'orderPage.title' : 'orderPage.detailsTitle')}
      </h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <dl className="grid gap-6 border-y border-gray-200 py-6 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-gray-500">{t('orderPage.number')}</dt>
              <dd className="mt-1 text-lg font-semibold">
                <bdi>{order.number}</bdi>
              </dd>
            </div>

            <div>
              <dt className="text-sm text-gray-500">{t('orderPage.date')}</dt>
              <dd className="mt-1 font-medium">
                <time dateTime={order.createdAt}>{formatDate(order.createdAt, i18n.language)}</time>
              </dd>
            </div>

            <div className="min-w-0">
              <dt className="text-sm text-gray-500">{t('checkout.contact')}</dt>
              <dd className="mt-1 break-words">
                <p className="font-medium">{customer.fullName}</p>
                <p>
                  <bdi>{customer.email}</bdi>
                </p>
                <p>
                  <bdi>{customer.phone}</bdi>
                </p>
              </dd>
            </div>

            <div className="min-w-0">
              <dt className="text-sm text-gray-500">{t('checkout.delivery')}</dt>
              <dd className="mt-1 break-words">
                <p className="font-medium">{customer.city}</p>
                <p>{customer.address}</p>
                {customer.notes && <p className="mt-1 text-gray-500">{customer.notes}</p>}
              </dd>
            </div>

            <div>
              <dt className="text-sm text-gray-500">{t('checkout.payment')}</dt>
              <dd className="mt-1 font-medium">{t('checkout.cashOnDelivery')}</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/products" className="bg-brand-black px-6 py-3 text-white hover:bg-gray-800">
              {t('orderPage.continueShopping')}
            </Link>

            {order.userId && (
              <Link
                to="/orders"
                className="border border-gray-300 px-6 py-3 hover:border-brand-black"
              >
                {t('ordersPage.title')}
              </Link>
            )}
          </div>
        </div>

        <OrderSummary items={order.items} totals={order} />
      </div>
    </section>
  )
}

export default OrderDetails
