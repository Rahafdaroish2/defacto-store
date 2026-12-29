import { useRef } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { useAuthStore } from '../features/auth/store/authStore'
import { useCartStore } from '../features/cart/store/cartStore'
import CheckoutForm from '../features/checkout/components/CheckoutForm'
import OrderSummary from '../features/checkout/components/OrderSummary'
import type { CheckoutValues } from '../features/checkout/schemas/checkoutSchema'
import { orderQueries } from '../features/checkout/services/orderQueries'
import { orderService } from '../features/checkout/services/orderService'
import { useCheckoutDraftStore } from '../features/checkout/store/checkoutDraftStore'
import { getOrderTotals } from '../features/checkout/utils/orderTotals'
import { usePageTitle } from '../hooks/usePageTitle'

function CheckoutPage() {
  const { t } = useTranslation()
  usePageTitle(t('checkout.title'))
  const location = useLocation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const user = useAuthStore((state) => state.user)
  const items = useCartStore((state) => state.items)
  const clearCart = useCartStore((state) => state.clearCart)
  const clearDraft = useCheckoutDraftStore((state) => state.clearDraft)

  // The button is disabled only after the next render, so a fast double click
  // could send two orders. A ref changes immediately.
  const isSending = useRef(false)

  const mutation = useMutation({
    mutationFn: orderService.create,
    onSuccess: (order) => {
      // We already have the order, so its page can show it without another request
      queryClient.setQueryData(orderQueries.detail(order.number, order.userId).queryKey, order)
      // A list loaded before this order is out of date now
      if (order.userId) {
        void queryClient.invalidateQueries(orderQueries.list(order.userId))
      }
      clearCart()
      clearDraft()
      // replace: Back must not return to a form that was already sent
      void navigate(`/orders/${order.number}`, { replace: true, state: { isNewOrder: true } })
    },
    onSettled: () => {
      isSending.current = false
    },
  })

  const placeOrder = (customer: CheckoutValues) => {
    if (isSending.current) return

    isSending.current = true
    mutation.mutate({ userId: user?.id ?? null, customer, items })
  }

  if (items.length === 0) {
    // After an order the cart is empty too, but the order page is about to open
    const isLeaving = mutation.isPending || mutation.isSuccess
    return isLeaving ? null : <Navigate to="/cart" replace />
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

        <OrderSummary items={items} totals={totals} showShippingHint />
      </div>
    </section>
  )
}

export default CheckoutPage
