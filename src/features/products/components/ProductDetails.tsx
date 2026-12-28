
import { useState } from 'react'
import type { Product } from '../types/product'
import ProductImageGallery from './ProductImageGallery'
import { useCartStore } from '../../cart/store/cartStore'
import WishlistButton from '../../wishlist/components/WishlistButton'

interface ProductDetailsProps {
  product: Product
}

function ProductDetails({ product }: ProductDetailsProps) {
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
            ${product.price.toFixed(2)}
          </span>

          {product.compareAtPrice !== undefined &&
            product.compareAtPrice > product.price && (
              <span className="text-base text-gray-400 line-through">
                ${product.compareAtPrice.toFixed(2)}
              </span>
            )}
        </div>

        {/* Description */}
        <p className="leading-7 text-gray-600">
          {product.description}
        </p>

        {/* Color Selection */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold">Select Color</h2>

          <div className="flex flex-wrap gap-3">
            {product.colors.map((color) => (
              <button
                key={color.id}
                type="button"
                onClick={() => handleColorChange(color.id)}
                aria-label={`Select ${color.name}`}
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
          <h2 className="text-sm font-semibold">Select Size</h2>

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
            ? `${stock} items available`
            : 'This color and size combination is out of stock.'}
        </p>

        {/* Quantity */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold">Quantity</h2>

          <div className="flex items-center gap-4">
            <button
              type="button"
              disabled={!isAvailable || quantity <= 1}
              onClick={() =>
                setQuantity((previous) => previous - 1)
              }
              className="h-10 w-10 border border-gray-300 disabled:opacity-30"
              aria-label="Decrease quantity"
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
              aria-label="Increase quantity"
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
            Add to Cart
          </button>

          <WishlistButton
            productId={product.id}
            productName={product.name}
            iconSize={20}
            className="flex w-14 items-center justify-center border border-gray-300 hover:border-brand-black"
          />
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
