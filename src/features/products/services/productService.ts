import { mockRequest } from '../../../services/mockRequest'
import { products } from '../data/products'
import { searchKeywords } from '../data/searchKeywords'
import type { Department, Product, ProductCategory } from '../types/product'
import { DEPARTMENT_FILTERS } from '../types/productFilters'
import type {
  DepartmentFilter,
  FilterOptionsByDepartment,
  ProductFilterOptions,
  ProductFilters,
  ProductListResult,
  ProductSort,
} from '../types/productFilters'

// Fills whole rows in a grid of 2, 3 or 4 columns
const PAGE_SIZE = 12

const departmentsByFilter: Record<DepartmentFilter, Department[]> = {
  women: ['women'],
  men: ['men'],
  kids: ['girls', 'boys'],
  girls: ['girls'],
  boys: ['boys'],
  accessories: ['accessories'],
  perfumes: ['perfumes'],
}

// Makes "T-Shirt" match "tshirt" and "أحمر" match "احمر"
const normalizeText = (text: string) =>
  text
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640-]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')

// Without the Arabic "the", so "الجاكيت" matches "جاكيت"
const removeArticle = (word: string) => word.replace(/^ال(?=..)/, '')

const toWords = (text: string) =>
  normalizeText(text).split(/\s+/).filter(Boolean).map(removeArticle)

const getSearchWords = (product: Product) =>
  toWords(
    [
      product.name.en,
      product.name.ar,
      ...product.departments.flatMap((id) => [id, ...(searchKeywords[id] ?? [])]),
      product.category,
      ...(searchKeywords[product.category] ?? []),
      ...product.colors.flatMap((color) => [
        color.name.en,
        color.name.ar,
        ...(searchKeywords[color.id] ?? []),
      ]),
    ].join(' '),
  )

const isInDepartment = (product: Product, department: ProductFilters['department']) =>
  department === '' ||
  product.departments.some((id) => departmentsByFilter[department].includes(id))

// S, M, L keep their order and come first; numbers follow from small to large
const getSizeOrder = (size: string) => parseInt(size) || 0

const getOptions = (items: Product[]): ProductFilterOptions => ({
  categories: [...new Set(items.map((product) => product.category))],
  colors: [
    ...new Map(
      items.flatMap((product) => product.colors.map((color) => [color.id, color] as const)),
    ).values(),
  ],
  sizes: [...new Set(items.flatMap((product) => product.sizes))].sort(
    (a, b) => getSizeOrder(a) - getSizeOrder(b),
  ),
  // Rounded up so the slider's last step still includes the most expensive product
  maxPrice: Math.ceil(Math.max(...items.map((product) => product.price))),
})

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
  getAll(): Promise<Product[]> {
    return mockRequest(() => products)
  },

  getFilterOptions(): Promise<FilterOptionsByDepartment> {
    return mockRequest(
      () =>
        Object.fromEntries(
          (['', ...DEPARTMENT_FILTERS] as const).map((department) => [
            department,
            getOptions(products.filter((product) => isInDepartment(product, department))),
          ]),
        ) as FilterOptionsByDepartment,
    )
  },

  getList({
    department,
    category,
    colors,
    sizes,
    minPrice,
    maxPrice,
    minRating,
    onSale,
    inStock,
    sort,
    page,
  }: ProductFilters): Promise<ProductListResult> {
    return mockRequest(() => {
      const matches = products
        .filter(
          (product) =>
            isInDepartment(product, department) &&
            (category === '' || product.category === category) &&
            product.price >= minPrice &&
            product.price <= maxPrice &&
            (product.rating ?? 0) >= minRating &&
            (!onSale || getDiscount(product) > 0) &&
            // One variant must match everything: a red dress in S that is sold out
            // doesn't become available because it is in stock in M
            product.variants.some(
              (variant) =>
                (colors.length === 0 || colors.includes(variant.colorId)) &&
                (sizes.length === 0 || sizes.includes(variant.size)) &&
                (!inStock || variant.stock > 0),
            ),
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
    })
  },

  getBySlug(slug: string): Promise<Product | null> {
    return mockRequest(() => products.find((product) => product.slug === slug) ?? null)
  },

  getByIds(ids: string[]): Promise<Product[]> {
    return mockRequest(() => {
      return ids
        .map((id) => products.find((product) => product.id === id))
        .filter((product) => product !== undefined)
    })
  },

  search(query: string): Promise<Product[]> {
    return mockRequest(() => {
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
    })
  },

  getCategories(): Promise<ProductCategory[]> {
    return mockRequest(() => {
      // Accessories and perfumes have their own place in the menu
      const clothing = products.filter(
        ({ departments }) =>
          !departments.includes('accessories') && !departments.includes('perfumes'),
      )
      const categoryIds = [...new Set(clothing.map((product) => product.category))]

      return categoryIds.map((id) => ({
        id,
        image: clothing.find((product) => product.category === id)?.images[0] ?? '',
      }))
    })
  },

  getFeatured(): Promise<Product[]> {
    return mockRequest(() => products.filter((product) => product.isFeatured))
  },

  getNewArrivals(): Promise<Product[]> {
    return mockRequest(() => products.filter((product) => product.isNew))
  },

  getBestSellers(): Promise<Product[]> {
    return mockRequest(() => products.filter((product) => product.isBestSeller))
  },
}
