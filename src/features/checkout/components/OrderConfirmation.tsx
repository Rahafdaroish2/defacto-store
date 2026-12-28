import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import type { Order } from '../types/order'

interface OrderConfirmationProps {
  order: Order
}

function OrderConfirmation({ order }: OrderConfirmationProps) {
  const { t } = useTranslation()
  const headingRef = useRef<HTMLHeadingElement>(null)

  // It replaces the form without a navigation, so move the view and the focus here
  useEffect(() => {
    window.scrollTo(0, 0)
    headingRef.current?.focus()
  }, [])

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 text-center">
      <h1 ref={headingRef} tabIndex={-1} className="text-3xl font-bold outline-none">
        {t('checkout.confirmedTitle')}
      </h1>

      <p className="mt-4 text-gray-500">{t('checkout.orderNumber')}</p>
      <p className="mt-1 text-xl font-semibold">
        <bdi>{order.number}</bdi>
      </p>

      <Link to="/products" className="mt-8 inline-block bg-brand-black px-6 py-3 text-white">
        {t('checkout.continueShopping')}
      </Link>
    </section>
  )
}

export default OrderConfirmation
