import { Link } from 'react-router'
import { formatPrice } from '../../../utils/formatPrice'
import { useLocalizedText } from '../../../utils/localizedText'
import type { Product } from '../types/product'
import { useTranslation } from 'react-i18next'
import Rating from './Rating'
import WishlistButton from '../../wishlist/components/WishlistButton'

interface ProductCardProps {
  product: Product
}

function ProductCard({ product }: ProductCardProps) {
  const { t } = useTranslation()
  const localize = useLocalizedText()
  const name = localize(product.name)

  const isSoldOut = product.variants.every((variant) => variant.stock === 0)

  const originalPrice = product.compareAtPrice

  const hasDiscount = originalPrice !== undefined && originalPrice > product.price

  const discountPercentage =
    hasDiscount && originalPrice !== undefined
      ? Math.round(((originalPrice - product.price) / originalPrice) * 100)
      : 0

  return (
    <article className="group relative">
      <div className="relative overflow-hidden bg-gray-100">
        <Link to={`/products/${product.slug}`}>
          <img
            src={product.images[0]}
            alt={name}
            className="aspect-[3/4] w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {hasDiscount && (
          <span className="absolute start-3 top-3 bg-brand-gold px-2 py-1 text-xs font-semibold text-brand-black">
            {/* Without dir, Arabic pages move the minus sign to the other side */}
            <span dir="ltr">-{discountPercentage}%</span>
          </span>
        )}

        {isSoldOut && (
          <span className="absolute inset-x-0 bottom-0 bg-brand-black py-2 text-center text-xs font-semibold text-white">
            {t('productPage.soldOut')}
          </span>
        )}

        <WishlistButton
          productId={product.id}
          productName={name}
          className="absolute end-3 top-3 flex size-10 items-center justify-center rounded-full bg-white"
        />
      </div>

      <div className="space-y-2 py-3">
        <Link
          to={`/products/${product.slug}`}
          className="block font-medium text-brand-black hover:underline"
        >
          {name}
        </Link>

        {product.rating !== undefined && (
          <Rating rating={product.rating} reviewCount={product.reviewCount} />
        )}

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-brand-black">
            <bdi>{formatPrice(product.price)}</bdi>
          </span>

          {hasDiscount && originalPrice !== undefined && (
            <span className="text-sm text-gray-500 line-through">
              <bdi>{formatPrice(originalPrice)}</bdi>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {product.colors.map((color) => (
            <span
              key={color.id}
              role="img"
              title={localize(color.name)}
              aria-label={localize(color.name)}
              className="h-4 w-4 rounded-full border border-gray-300"
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </div>
      </div>
    </article>
  )
}

export default ProductCard
