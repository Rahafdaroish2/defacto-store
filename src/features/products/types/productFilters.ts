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
export const DEPARTMENT_FILTERS = ['women', 'men', 'kids', 'girls', 'boys'] as const

export type DepartmentFilter = (typeof DEPARTMENT_FILTERS)[number]

export type ProductSort = (typeof PRODUCT_SORTS)[number]

export interface ProductFilters {
  department: DepartmentFilter | ''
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
