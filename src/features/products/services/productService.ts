
import { products } from '../data/products'
import { searchKeywords } from '../data/searchKeywords'
import type { Product, ProductCategory } from '../types/product'
import type {
  ProductFilterOptions,
  ProductFilters,
  ProductListResult,
  ProductSort,
} from '../types/productFilters'

const PAGE_SIZE = 6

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

const getDiscount = ({ price, compareAtPrice }: Product) =>
  compareAtPrice !== undefined && compareAtPrice > price
    ? (compareAtPrice - price) / compareAtPrice
    : 0

const comparators: Record<ProductSort, (a: Product, b: Product) => number> = {
  recommended: () => 0,
  newest: (a, b) => Number(b.isNew) - Number(a.isNew),
  'price-low': (a, b) => a.price - b.price,
  'price-high': (a, b) => b.price - a.price,
  'top-rated': (a, b) =>
    (b.rating ?? 0) - (a.rating ?? 0) || (b.reviewCount ?? 0) - (a.reviewCount ?? 0),
  'biggest-discount': (a, b) => getDiscount(b) - getDiscount(a),
}

export const productService = {
  getAll(): Product[] {
    return products
  },

  getFilterOptions(): ProductFilterOptions {
    return {
      categories: [...new Set(products.map((product) => product.category))],
      colors: [
        ...new Map(
          products.flatMap((product) => product.colors.map((color) => [color.id, color] as const)),
        ).values(),
      ],
      sizes: [...new Set(products.flatMap((product) => product.sizes))],
      // Rounded up so the slider's last step still includes the most expensive product
      maxPrice: Math.ceil(Math.max(...products.map((product) => product.price))),
    }
  },

  getList({ category, colors, sizes, maxPrice, sort, page }: ProductFilters): ProductListResult {
    const matches = products
      .filter(
        (product) =>
          (category === '' || product.category === category) &&
          product.price <= maxPrice &&
          (colors.length === 0 || product.colors.some((color) => colors.includes(color.id))) &&
          (sizes.length === 0 || product.sizes.some((size) => sizes.includes(size))),
      )
      .sort(comparators[sort])

    const totalPages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE))
    const currentPage = Math.min(page, totalPages)
    const start = (currentPage - 1) * PAGE_SIZE

    return {
      products: matches.slice(start, start + PAGE_SIZE),
      total: matches.length,
      page: currentPage,
      totalPages,
    }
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
