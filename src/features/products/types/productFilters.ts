import type { Product, ProductColor } from './product'

export const PRODUCT_SORTS = [
  'recommended',
  'newest',
  'price-low',
  'price-high',
  'top-rated',
  'biggest-discount',
] as const

// "kids" is not a department of its own: it shows girls and boys together
export const DEPARTMENT_FILTERS = [
  'women',
  'men',
  'kids',
  'girls',
  'boys',
  'accessories',
  'perfumes',
] as const

export type DepartmentFilter = (typeof DEPARTMENT_FILTERS)[number]

export const RATING_FILTERS = [4, 4.5] as const

export type ProductSort = (typeof PRODUCT_SORTS)[number]

export interface ProductFilters {
  department: DepartmentFilter | ''
  category: string
  colors: string[]
  sizes: string[]
  minPrice: number
  maxPrice: number
  // 0 means any rating
  minRating: number
  onSale: boolean
  inStock: boolean
  sort: ProductSort
  page: number
}

export interface ProductFilterOptions {
  categories: string[]
  colors: ProductColor[]
  sizes: string[]
  maxPrice: number
}

// Every department in one answer, so switching between them needs no extra request
export type FilterOptionsByDepartment = Record<ProductFilters['department'], ProductFilterOptions>

export interface ProductListResult {
  products: Product[]
  total: number
  page: number
  totalPages: number
}
