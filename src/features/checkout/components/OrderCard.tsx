import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { formatDate } from '../../../utils/formatDate'
import { formatPrice } from '../../../utils/formatPrice'
import { useLocalizedText } from '../../../utils/localizedText'
import type { Order } from '../types/order'

const MAX_PHOTOS = 3

interface OrderCardProps {
  order: Order
}

function OrderCard({ order }: OrderCardProps) {
  const { t, i18n } = useTranslation()
  const localize = useLocalizedText()

  const pieceCount = order.items.reduce((sum, item) => sum + item.quantity, 0)
  const hiddenPhotos = order.items.length - MAX_PHOTOS
  const names = new Intl.ListFormat(i18n.language).format(
    order.items.map((item) => localize(item.name)),
  )

  return (
    <article className="relative border border-gray-200 p-4 hover:border-brand-black sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div>
          <h2 className="font-semibold">
            {/* after: makes the whole card clickable, with one link for screen readers */}
            <Link to={`/orders/${order.number}`} className="after:absolute after:inset-0">
              {t('orderPage.number')} <bdi>{order.number}</bdi>
            </Link>
          </h2>

          <time dateTime={order.createdAt} className="mt-1 block text-sm text-gray-500">
            {formatDate(order.createdAt, i18n.language)}
          </time>
        </div>

        <div className="sm:text-end">
          <p className="font-semibold">
            <bdi>{formatPrice(order.total)}</bdi>
          </p>
          <p className="mt-1 text-sm text-gray-500">
            {t('ordersPage.pieces', { count: pieceCount })}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <div className="flex shrink-0 gap-2">
          {order.items.slice(0, MAX_PHOTOS).map((item) => (
            <img
              key={item.id}
              src={item.image}
              alt=""
              loading="lazy"
              className="h-16 w-12 bg-gray-100 object-cover"
            />
          ))}

          {hiddenPhotos > 0 && (
            <span
              aria-hidden="true"
              className="flex h-16 w-12 items-center justify-center bg-gray-100 text-sm text-gray-600"
            >
              <bdi dir="ltr">+{hiddenPhotos}</bdi>
            </span>
          )}
        </div>

        <p className="line-clamp-2 min-w-0 text-sm text-gray-600">{names}</p>
      </div>
    </article>
  )
}

export default OrderCard
