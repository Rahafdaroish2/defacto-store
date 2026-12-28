
import { products } from '../data/products'
import { searchKeywords } from '../data/searchKeywords'
import type { Product, ProductCategory } from '../types/product'

// Makes "T-Shirt" match "tshirt" and "أحمر" match "احمر"
const normalizeText = (text: string) =>
  text
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640-]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')

const toWords = (text: string) => normalizeText(text).split(/\s+/).filter(Boolean)

const getSearchWords = (product: Product) =>
  toWords(
    [
      product.name,
      product.category,
      ...(searchKeywords[product.category] ?? []),
      ...product.colors.flatMap((color) => [color.name, ...(searchKeywords[color.id] ?? [])]),
    ].join(' '),
  )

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

  search(query: string): Product[] {
    const queryWords = toWords(query)

    if (queryWords.length === 0) {
      return []
    }

    return products.filter((product) => {
      const productWords = getSearchWords(product)

      // Match word beginnings, otherwise "tshirt" would also find "sweatshirt"
      return queryWords.every((queryWord) =>
        productWords.some((productWord) => productWord.startsWith(queryWord)),
      )
    })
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
