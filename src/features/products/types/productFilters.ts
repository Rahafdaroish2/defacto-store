import type { Product, ProductColor } from './product'

export const PRODUCT_SORTS = [
  'recommended',
  'newest',
  'price-low',
  'price-high',
  'top-rated',
  'biggest-discount',
] as const

export type ProductSort = (typeof PRODUCT_SORTS)[number]

export interface ProductFilters {
  category: string
  colors: string[]
  sizes: string[]
  maxPrice: number
  sort: ProductSort
  page: number
}

export interface ProductFilterOptions {
  categories: string[]
  colors: ProductColor[]
  sizes: string[]
  maxPrice: number
}

export interface ProductListResult {
  products: Product[]
  total: number
  page: number
  totalPages: number
}
