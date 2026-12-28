import type { LocalizedText } from '../../../utils/localizedText'

export type Department = 'women' | 'men' | 'girls' | 'boys' | 'accessories' | 'perfumes'

export interface ProductColor {
  id: string
  name: LocalizedText
  hex: string
}

export interface ProductVariant {
  id: string
  colorId: string
  size: string
  stock: number
}

export interface ProductCategory {
  id: string
  image: string
}

export interface Product {
  id: string
  slug: string
  name: LocalizedText
  description: LocalizedText

  // More than one for unisex products
  departments: Department[]

  price: number
  compareAtPrice?: number

  category: string

  images: string[]

  // Empty for perfumes
  colors: ProductColor[]
  sizes: string[]
  variants: ProductVariant[]

  rating?: number
  reviewCount?: number

  isFeatured: boolean
  isNew: boolean
  isBestSeller: boolean
}
