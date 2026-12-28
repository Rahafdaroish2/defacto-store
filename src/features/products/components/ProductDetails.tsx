import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import QuantitySelector from '../../../components/ui/QuantitySelector'
import { formatPrice } from '../../../utils/formatPrice'
import { useLocalizedText } from '../../../utils/localizedText'
import { useCartStore } from '../../cart/store/cartStore'
import WishlistButton from '../../wishlist/components/WishlistButton'
import type { Product } from '../types/product'
import { findAvailableSize, getStock } from '../utils/variants'
import ProductImageGallery from './ProductImageGallery'
import ProductOptions from './ProductOptions'
import Rating from './Rating'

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
  const localize = useLocalizedText()
  const name = localize(product.name)
  const addItem = useCartStore((state) => state.addItem)

  // Stays empty for products without colors, like their variants
  const firstColorId = product.colors[0]?.id ?? ''
  const [selectedColorId, setSelectedColorId] = useState(firstColorId)
  const [selectedSize, setSelectedSize] = useState(
    findAvailableSize(product, firstColorId) ?? product.sizes[0] ?? '',
  )
  const [quantity, setQuantity] = useState(1)
  const [cartMessage, setCartMessage] = useState<CartMessage | null>(null)

  const selectedColor = product.colors.find((color) => color.id === selectedColorId)
  const stock = getStock(product, selectedColorId, selectedSize)
  const isAvailable = stock > 0

  const handleSizeChange = (size: string) => {
    setSelectedSize(size)
    setQuantity(1)
    setCartMessage(null)
  }

  const handleColorChange = (colorId: string) => {
    setSelectedColorId(colorId)
    handleSizeChange(findAvailableSize(product, colorId) ?? '')
  }

  const handleAddToCart = () => {
    if (!isAvailable) {
      return
    }

    const getCartQuantity = () =>
      useCartStore
        .getState()
        .items.find(
          (item) =>
            item.productId === product.id &&
            item.colorId === selectedColorId &&
            item.size === selectedSize,
        )?.quantity ?? 0

    const previousQuantity = getCartQuantity()

    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0] ?? '',
      price: product.price,
      colorId: selectedColorId,
      colorName: selectedColor?.name ?? '',
      colorHex: selectedColor?.hex ?? '',
      size: selectedSize,
      quantity,
      stock,
    })

    // The store never goes above the stock, so check what really changed
    const count = getCartQuantity()
    setCartMessage({ wasAdded: count > previousQuantity, count })
  }

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <ProductImageGallery images={product.images} productName={name} />

      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-brand-black">{name}</h1>

        {product.rating !== undefined && (
          <Rating rating={product.rating} reviewCount={product.reviewCount} />
        )}

        <div className="flex items-center gap-3">
          <span className="text-xl font-semibold">
            <bdi>{formatPrice(product.price)}</bdi>
          </span>

          {product.compareAtPrice !== undefined && product.compareAtPrice > product.price && (
            <span className="text-base text-gray-500 line-through">
              <bdi>{formatPrice(product.compareAtPrice)}</bdi>
            </span>
          )}
        </div>

        <p className="leading-7 text-gray-600">{localize(product.description)}</p>

        <ProductOptions
          product={product}
          selectedColorId={selectedColorId}
          selectedSize={selectedSize}
          onColorChange={handleColorChange}
          onSizeChange={handleSizeChange}
        />

        <p className="text-sm">
          {isAvailable ? t('productPage.available', { count: stock }) : t('productPage.outOfStock')}
        </p>

        <div className="space-y-3">
          <h2 className="text-sm font-semibold">{t('productPage.quantity')}</h2>

          <QuantitySelector
            quantity={quantity}
            max={stock}
            decreaseLabel={t('productPage.decrease')}
            increaseLabel={t('productPage.increase')}
            onChange={setQuantity}
          />
        </div>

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
            productName={name}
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
