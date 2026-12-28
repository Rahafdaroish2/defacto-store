
import { Link } from 'react-router'
import type { Product } from '../types/product'
import WishlistButton from '../../wishlist/components/WishlistButton'

interface ProductCardProps {
  product: Product
}

function ProductCard({ product }: ProductCardProps) {
  const originalPrice = product.compareAtPrice

  const hasDiscount =
    originalPrice !== undefined && originalPrice > product.price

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
            alt={product.name}
            className="aspect-[3/4] w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {hasDiscount && (
          <span className="absolute left-3 top-3 bg-brand-gold px-2 py-1 text-xs font-semibold text-white">
            -{discountPercentage}%
          </span>
        )}

        <WishlistButton
          productId={product.id}
          productName={product.name}
          className="absolute right-3 top-3 rounded-full bg-white p-2"
        />
      </div>

      <div className="space-y-2 py-3">
        <Link
          to={`/products/${product.slug}`}
          className="block font-medium text-brand-black hover:underline"
        >
          {product.name}
        </Link>

        <div className="flex items-center gap-2">
          <span className="font-semibold text-brand-black">
            {product.price.toFixed(2)}
          </span>

          {hasDiscount && originalPrice !== undefined && (
            <span className="text-sm text-gray-400 line-through">
              {originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {product.colors.map((color) => (
            <span
              key={color.id}
              role="img"
              title={color.name}
              aria-label={color.name}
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
