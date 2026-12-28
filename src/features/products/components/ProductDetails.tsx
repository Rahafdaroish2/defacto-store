
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { formatPrice } from '../../../utils/formatPrice'
import type { Product } from '../types/product'
import ProductImageGallery from './ProductImageGallery'
import { useCartStore } from '../../cart/store/cartStore'
import WishlistButton from '../../wishlist/components/WishlistButton'

interface ProductDetailsProps {
  product: Product
}

interface CartMessage {
  wasAdded: boolean
  // How many of the chosen color and size are in the cart now
  count: number
}

function ProductDetails({ product }: ProductDetailsProps) {
  const { t } = useTranslation()
  const addItem = useCartStore((state) => state.addItem)

  const [selectedColorId, setSelectedColorId] = useState(
    product.colors[0]?.id ?? '',
  )

  const initialSize =
    product.sizes.find((size) =>
      product.variants.some(
        (variant) =>
          variant.colorId === product.colors[0]?.id &&
          variant.size === size &&
          variant.stock > 0,
      ),
    ) ?? product.sizes[0] ?? ''

  const [selectedSize, setSelectedSize] = useState(initialSize)
  const [quantity, setQuantity] = useState(1)
  const [cartMessage, setCartMessage] = useState<CartMessage | null>(null)

  const selectedVariant = product.variants.find(
    (variant) =>
      variant.colorId === selectedColorId &&
      variant.size === selectedSize,
  )

  const selectedColor = product.colors.find(
    (color) => color.id === selectedColorId,
  )

  const stock = selectedVariant?.stock ?? 0
  const isAvailable = stock > 0

  const isSizeAvailable = (size: string) =>
    product.variants.some(
      (variant) =>
        variant.colorId === selectedColorId &&
        variant.size === size &&
        variant.stock > 0,
    )

  const handleColorChange = (colorId: string) => {
    setSelectedColorId(colorId)
    setQuantity(1)
    setCartMessage(null)

    const firstAvailableSize = product.sizes.find((size) =>
      product.variants.some(
        (variant) =>
          variant.colorId === colorId &&
          variant.size === size &&
          variant.stock > 0,
      ),
    )

    setSelectedSize(firstAvailableSize ?? '')
  }

  const handleAddToCart = () => {
    if (!selectedVariant || !selectedColor || !isAvailable) {
      return
    }

    const getCartQuantity = () =>
      useCartStore
        .getState()
        .items.find(
          (item) =>
            item.productId === product.id &&
            item.colorId === selectedColor.id &&
            item.size === selectedSize,
        )?.quantity ?? 0

    const previousQuantity = getCartQuantity()

    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0] ?? '',
      price: product.price,
      colorId: selectedColor.id,
      colorName: selectedColor.name,
      colorHex: selectedColor.hex,
      size: selectedSize,
      quantity,
      stock: selectedVariant.stock,
    })

    // The store never goes above the stock, so check what really changed
    const count = getCartQuantity()
    setCartMessage({ wasAdded: count > previousQuantity, count })
  }

  return (
    <div className="grid gap-10 md:grid-cols-2">
      {/* Product Image Gallery */}
      <ProductImageGallery
        key={product.id}
        images={product.images}
        productName={product.name}
      />

      {/* Product Information */}
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-brand-black">
          {product.name}
        </h1>

        {/* Price */}
        <div className="flex items-center gap-3">
          <span className="text-xl font-semibold">
            <bdi>{formatPrice(product.price)}</bdi>
          </span>

          {product.compareAtPrice !== undefined &&
            product.compareAtPrice > product.price && (
              <span className="text-base text-gray-400 line-through">
                <bdi>{formatPrice(product.compareAtPrice)}</bdi>
              </span>
            )}
        </div>

        {/* Description */}
        <p className="leading-7 text-gray-600">
          {product.description}
        </p>

        {/* Color Selection */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold">{t('productPage.selectColor')}</h2>

          <div className="flex flex-wrap gap-3">
            {product.colors.map((color) => (
              <button
                key={color.id}
                type="button"
                onClick={() => handleColorChange(color.id)}
                aria-label={t('productPage.colorOption', { color: color.name })}
                aria-pressed={selectedColorId === color.id}
                className={`flex items-center gap-2 border p-2 text-sm ${
                  selectedColorId === color.id
                    ? 'border-brand-black'
                    : 'border-gray-300'
                }`}
              >
                <span
                  className="h-5 w-5 rounded-full border border-gray-300"
                  style={{ backgroundColor: color.hex }}
                />
                {color.name}
              </button>
            ))}
          </div>
        </div>

        {/* Size Selection */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold">{t('productPage.selectSize')}</h2>

          <div className="flex flex-wrap gap-2">
            {product.sizes.map((size) => {
              const available = isSizeAvailable(size)

              return (
                <button
                  key={size}
                  type="button"
                  disabled={!available}
                  onClick={() => {
                    setSelectedSize(size)
                    setQuantity(1)
                    setCartMessage(null)
                  }}
                  aria-pressed={selectedSize === size}
                  className={`border px-4 py-2 text-sm ${
                    selectedSize === size
                      ? 'border-brand-black bg-brand-black text-white'
                      : 'border-gray-300 text-brand-black'
                  } disabled:cursor-not-allowed disabled:opacity-30`}
                >
                  {size}
                </button>
              )
            })}
          </div>
        </div>

        {/* Stock Status */}
        <p className="text-sm">
          {isAvailable
            ? t('productPage.available', { count: stock })
            : t('productPage.outOfStock')}
        </p>

        {/* Quantity */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold">{t('productPage.quantity')}</h2>

          <div className="flex items-center gap-4">
            <button
              type="button"
              disabled={!isAvailable || quantity <= 1}
              onClick={() =>
                setQuantity((previous) => previous - 1)
              }
              className="h-10 w-10 border border-gray-300 disabled:opacity-30"
              aria-label={t('productPage.decrease')}
            >
              -
            </button>

            <span className="min-w-6 text-center">
              {quantity}
            </span>

            <button
              type="button"
              disabled={!isAvailable || quantity >= stock}
              onClick={() =>
                setQuantity((previous) =>
                  Math.min(previous + 1, stock),
                )
              }
              className="h-10 w-10 border border-gray-300 disabled:opacity-30"
              aria-label={t('productPage.increase')}
            >
              +
            </button>
          </div>
        </div>

        {/* Add to Cart and Wishlist */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!isAvailable}
            className="flex-1 bg-brand-black py-4 text-sm font-semibold text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {t('productPage.addToCart')}
          </button>

          <WishlistButton
            productId={product.id}
            productName={product.name}
            iconSize={20}
            className="flex w-14 items-center justify-center border border-gray-300 hover:border-brand-black"
          />
        </div>

        {/* Always rendered: screen readers only announce changes inside an existing status */}
        <div role="status">
          {cartMessage && (
            <div className="flex flex-wrap items-center justify-between gap-3 border border-gray-300 p-4 text-sm">
              <p>
                {t(cartMessage.wasAdded ? 'productPage.added' : 'productPage.cartFull', {
                  count: cartMessage.count,
                })}
              </p>

              <Link to="/cart" className="font-semibold underline">
                {t('productPage.viewCart')}
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
