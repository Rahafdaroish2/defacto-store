import { useRef } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useLocation } from 'react-router'
import { useAuthStore } from '../features/auth/store/authStore'
import { useCartStore } from '../features/cart/store/cartStore'
import CheckoutForm from '../features/checkout/components/CheckoutForm'
import OrderConfirmation from '../features/checkout/components/OrderConfirmation'
import OrderSummary from '../features/checkout/components/OrderSummary'
import type { CheckoutValues } from '../features/checkout/schemas/checkoutSchema'
import { orderService } from '../features/checkout/services/orderService'
import { getOrderTotals } from '../features/checkout/utils/orderTotals'

function CheckoutPage() {
  const { t } = useTranslation()
  const location = useLocation()

  const user = useAuthStore((state) => state.user)
  const items = useCartStore((state) => state.items)
  const clearCart = useCartStore((state) => state.clearCart)

  // The button is disabled only after the next render, so a fast double click
  // could send two orders. A ref changes immediately.
  const isSending = useRef(false)

  const mutation = useMutation({
    mutationFn: orderService.create,
    onSuccess: clearCart,
    onSettled: () => {
      isSending.current = false
    },
  })

  const placeOrder = (customer: CheckoutValues) => {
    if (isSending.current) return

    isSending.current = true
    mutation.mutate({ userId: user?.id ?? null, customer, items })
  }

  if (mutation.data) {
    return <OrderConfirmation order={mutation.data} />
  }

  // The cart is emptied just before the order arrives in mutation.data
  if (items.length === 0 && !mutation.isPending) {
    return <Navigate to="/cart" replace />
  }

  const totals = getOrderTotals(items)

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold">{t('checkout.title')}</h1>

      {!user && (
        <p className="mt-2 text-gray-500">
          {t('checkout.haveAccount')}{' '}
          <Link to="/login" state={{ from: location }} className="text-brand-black underline">
            {t('auth.login.title')}
          </Link>
        </p>
      )}

      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <CheckoutForm
            total={totals.total}
            isSubmitting={mutation.isPending}
            hasFailed={mutation.isError}
            onSubmit={placeOrder}
          />
        </div>

        <OrderSummary items={items} totals={totals} />
      </div>
    </section>
  )
}

export default CheckoutPage
