
import { products } from '../data/products'
import type { Product, ProductCategory } from '../types/product'

export const productService = {
  getAll(): Product[] {
    return products
  },

  getBySlug(slug: string): Product | undefined {
    return products.find((product) => product.slug === slug)
  },

  getByIds(ids: string[]): Product[] {
    return ids
      .map((id) => products.find((product) => product.id === id))
      .filter((product) => product !== undefined)
  },

  getCategories(): ProductCategory[] {
    const categoryIds = [...new Set(products.map((product) => product.category))]

    return categoryIds.map((id) => ({
      id,
      image: products.find((product) => product.category === id)?.images[0] ?? '',
    }))
  },

  getFeatured(): Product[] {
    return products.filter((product) => product.isFeatured)
  },

  getNewArrivals(): Product[] {
    return products.filter((product) => product.isNew)
  },

  getBestSellers(): Product[] {
    return products.filter((product) => product.isBestSeller)
  },
}
