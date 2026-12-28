import type { Product } from '../types/product'

// 0 when the product isn't made in this color and size
export const getStock = (product: Product, colorId: string, size: string) =>
  product.variants.find((variant) => variant.colorId === colorId && variant.size === size)?.stock ??
  0

export const findAvailableSize = (product: Product, colorId: string) =>
  product.sizes.find((size) => getStock(product, colorId, size) > 0)
