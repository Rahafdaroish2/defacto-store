import { useTranslation } from 'react-i18next'
import { formatPrice } from '../../../utils/formatPrice'
import { useLocalizedText } from '../../../utils/localizedText'
import { useSizeLabel } from '../../../utils/sizeLabel'
import type { CartItem } from '../../cart/types/cart'
import type { OrderTotals } from '../types/order'
import { FREE_SHIPPING_FROM } from '../utils/orderTotals'

interface OrderSummaryProps {
  items: CartItem[]
  totals: OrderTotals
  showShippingHint?: boolean
}

function OrderSummary({ items, totals, showShippingHint = false }: OrderSummaryProps) {
  const { t } = useTranslation()
  const localize = useLocalizedText()
  const getSizeLabel = useSizeLabel()

  return (
    <aside className="h-fit border border-gray-200 p-6">
      <h2 className="text-xl font-semibold">{t('checkout.summary')}</h2>

      <ul className="mt-6 space-y-4">
        {items.map((item) => (
          <li key={item.id} className="flex gap-4">
            <img src={item.image} alt="" className="h-20 w-16 object-cover" />

            <div className="min-w-0 flex-1 text-sm">
              <p className="font-medium">{localize(item.name)}</p>
              <p className="mt-1 text-gray-500">
                {item.colorName && `${localize(item.colorName)} · `}
                <bdi>{getSizeLabel(item.size)}</bdi>
              </p>
              <p className="mt-1 text-gray-500">
                {t('checkout.quantity', { quantity: item.quantity })}
              </p>
            </div>

            <bdi className="text-sm font-medium">{formatPrice(item.price * item.quantity)}</bdi>
          </li>
        ))}
      </ul>

      <dl className="mt-6 space-y-3 border-t border-gray-200 pt-6">
        <div className="flex justify-between">
          <dt>{t('checkout.subtotal')}</dt>
          <dd>
            <bdi>{formatPrice(totals.subtotal)}</bdi>
          </dd>
        </div>

        <div className="flex justify-between">
          <dt>{t('checkout.shipping')}</dt>
          <dd>
            {totals.shipping === 0 ? t('checkout.free') : <bdi>{formatPrice(totals.shipping)}</bdi>}
          </dd>
        </div>

        <div className="flex justify-between border-t border-gray-200 pt-3 font-bold">
          <dt>{t('checkout.total')}</dt>
          <dd>
            <bdi>{formatPrice(totals.total)}</bdi>
          </dd>
        </div>
      </dl>

      {showShippingHint && totals.shipping > 0 && (
        <p className="mt-4 text-sm text-gray-500">
          {t('checkout.freeShippingHint', { amount: `$${FREE_SHIPPING_FROM}` })}
        </p>
      )}
    </aside>
  )
}

export default OrderSummary
