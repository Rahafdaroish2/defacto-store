import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import QuantitySelector from '../components/ui/QuantitySelector'
import { useCartStore } from '../features/cart/store/cartStore'
import { getOrderTotals } from '../features/checkout/utils/orderTotals'
import { usePageTitle } from '../hooks/usePageTitle'
import { formatPrice } from '../utils/formatPrice'
import { useLocalizedText } from '../utils/localizedText'
import { isVolume, useSizeLabel } from '../utils/sizeLabel'

function CartPage() {
  const { t } = useTranslation()
  const localize = useLocalizedText()
  const getSizeLabel = useSizeLabel()
  usePageTitle(t('cart'))

  const items = useCartStore((state) => state.items)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)

  const totalItems = items.reduce((total, item) => total + item.quantity, 0)

  const { subtotal } = getOrderTotals(items)

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold">{t('cart')}</h1>

        <p className="mt-4 text-gray-500">{t('cartPage.empty')}</p>

        <Link to="/products" className="mt-6 inline-block bg-brand-black px-6 py-3 text-white">
          {t('cartPage.continueShopping')}
        </Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold">{t('cart')}</h1>

      <p className="mt-2 text-gray-500">{t('cartPage.count', { count: totalItems })}</p>

      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {items.map((item) => (
            <article key={item.id} className="flex gap-4 border-b border-gray-200 pb-6">
              <img src={item.image} alt={localize(item.name)} className="h-36 w-28 object-cover" />

              <div className="flex-1 space-y-2">
                <Link to={`/products/${item.slug}`} className="font-semibold hover:underline">
                  {localize(item.name)}
                </Link>

                {item.colorName && (
                  <p className="text-sm text-gray-500">
                    {t('cartPage.color', { color: localize(item.colorName) })}
                  </p>
                )}

                {/* The invisible isolate marks keep "4-5Y" from turning into "5Y-4" in Arabic */}
                <p className="text-sm text-gray-500">
                  {t(isVolume(item.size) ? 'cartPage.volume' : 'cartPage.size', {
                    size: `\u2068${getSizeLabel(item.size)}\u2069`,
                  })}
                </p>

                <QuantitySelector
                  quantity={item.quantity}
                  max={item.stock}
                  decreaseLabel={t('cartPage.decrease', { name: localize(item.name) })}
                  increaseLabel={t('cartPage.increase', { name: localize(item.name) })}
                  onChange={(quantity) => updateQuantity(item.id, quantity)}
                />

                <p className="font-semibold">
                  <bdi>{formatPrice(item.price * item.quantity)}</bdi>
                </p>

                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label={t('cartPage.removeProduct', { name: localize(item.name) })}
                  className="py-2 text-sm text-red-600 hover:underline"
                >
                  {t('cartPage.remove')}
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="h-fit border border-gray-200 p-6">
          <h2 className="text-xl font-semibold">{t('checkout.summary')}</h2>

          <div className="mt-6 flex justify-between">
            <span>{t('checkout.subtotal')}</span>
            <bdi>{formatPrice(subtotal)}</bdi>
          </div>

          <div className="mt-4 flex justify-between border-t border-gray-200 pt-4 font-bold">
            <span>{t('checkout.total')}</span>
            <bdi>{formatPrice(subtotal)}</bdi>
          </div>

          <p className="mt-2 text-sm text-gray-500">{t('cartPage.shippingNote')}</p>

          <Link
            to="/checkout"
            className="mt-6 block bg-brand-black py-3 text-center text-white hover:bg-gray-800"
          >
            {t('checkout.title')}
          </Link>
        </aside>
      </div>
    </section>
  )
}

export default CartPage
