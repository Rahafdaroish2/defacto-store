import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigationType } from 'react-router'
import type { Order } from '../types/order'
import OrderSummary from './OrderSummary'

interface OrderDetailsProps {
  order: Order
}

function OrderDetails({ order }: OrderDetailsProps) {
  const { t, i18n } = useTranslation()
  const navigationType = useNavigationType()
  const headingRef = useRef<HTMLHeadingElement>(null)

  // Checkout replaces itself with this page, and AppLayout only scrolls on PUSH.
  // A refresh or Back is a POP, which keeps the browser's position.
  useEffect(() => {
    if (navigationType === 'REPLACE') {
      window.scrollTo(0, 0)
      headingRef.current?.focus({ preventScroll: true })
    }
  }, [navigationType])

  // Latin digits, like the prices and the order number
  const date = new Intl.DateTimeFormat(`${i18n.language}-u-nu-latn`, {
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(new Date(order.createdAt))

  const { customer } = order

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 ref={headingRef} tabIndex={-1} className="text-3xl font-bold outline-none">
        {t('orderPage.title')}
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
                <time dateTime={order.createdAt}>{date}</time>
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

          <Link
            to="/products"
            className="mt-8 inline-block bg-brand-black px-6 py-3 text-white hover:bg-gray-800"
          >
            {t('orderPage.continueShopping')}
          </Link>
        </div>

        <OrderSummary items={order.items} totals={order} />
      </div>
    </section>
  )
}

export default OrderDetails
