import { useLocation, useSearchParams } from 'react-router'
import { DEPARTMENT_FILTERS, PRODUCT_SORTS, RATING_FILTERS } from '../types/productFilters'
import type {
  DepartmentFilter,
  FilterOptionsByDepartment,
  ProductFilterOptions,
  ProductFilters,
  ProductSort,
} from '../types/productFilters'

// The URL is the only source of truth for the listing. Values are validated on read,
// because anyone can edit the address bar.
export function useProductFilters(optionsByDepartment: FilterOptionsByDepartment) {
  const { pathname } = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()

  const department = DEPARTMENT_FILTERS.find((id) => id === searchParams.get('department')) ?? ''
  const options: ProductFilterOptions = optionsByDepartment[department]

  const categoryParam = searchParams.get('category') ?? ''
  const colorParams = searchParams.getAll('color')
  const sizeParams = searchParams.getAll('size')
  const maxPriceParam = Number(searchParams.get('maxPrice') || options.maxPrice)
  const maxPrice =
    maxPriceParam >= 0 && maxPriceParam <= options.maxPrice ? maxPriceParam : options.maxPrice
  const minPriceParam = Number(searchParams.get('minPrice') || 0)
  const ratingParam = Number(searchParams.get('rating'))
  const pageParam = Number(searchParams.get('page') || 1)

  const filters: ProductFilters = {
    department,
    category: options.categories.includes(categoryParam) ? categoryParam : '',
    colors: options.colors.map((color) => color.id).filter((id) => colorParams.includes(id)),
    sizes: options.sizes.filter((size) => sizeParams.includes(size)),
    minPrice: minPriceParam >= 0 && minPriceParam <= maxPrice ? minPriceParam : 0,
    maxPrice,
    minRating: RATING_FILTERS.find((rating) => rating === ratingParam) ?? 0,
    onSale: searchParams.get('sale') === '1',
    inStock: searchParams.get('stock') === '1',
    sort: PRODUCT_SORTS.find((sort) => sort === searchParams.get('sort')) ?? 'recommended',
    page: Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1,
  }

  const activeFilterCount =
    (filters.category ? 1 : 0) +
    filters.colors.length +
    filters.sizes.length +
    (filters.minPrice > 0 ? 1 : 0) +
    (filters.maxPrice < options.maxPrice ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.onSale ? 1 : 0) +
    (filters.inStock ? 1 : 0)

  // Every change starts again from page 1, since the result list is different
  const updateParams = (update: (params: URLSearchParams) => void) => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous)
        update(next)
        next.delete('page')
        return next
      },
      { replace: true },
    )
  }

  const setOrDelete = (key: string, value: string) => {
    updateParams((params) => {
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
    })
  }

  const toggleValue = (key: 'color' | 'size', value: string) => {
    updateParams((params) => {
      if (params.has(key, value)) {
        params.delete(key, value)
      } else {
        params.append(key, value)
      }
    })
  }

  return {
    options,
    filters,
    activeFilterCount,
    // Categories and sizes differ between departments, so keeping them could show an empty page
    setDepartment: (department: DepartmentFilter | '') => {
      updateParams((params) => {
        params.delete('category')
        params.delete('size')

        if (department) {
          params.set('department', department)
        } else {
          params.delete('department')
        }
      })
    },
    setCategory: (category: string) => setOrDelete('category', category),
    // The two prices can meet but never cross
    setMinPrice: (price: number) => {
      const value = Math.min(price, filters.maxPrice)
      setOrDelete('minPrice', value > 0 ? String(value) : '')
    },
    setMaxPrice: (price: number) => {
      const value = Math.max(price, filters.minPrice)
      setOrDelete('maxPrice', value < options.maxPrice ? String(value) : '')
    },
    setMinRating: (rating: number) => setOrDelete('rating', rating > 0 ? String(rating) : ''),
    setOnSale: (onSale: boolean) => setOrDelete('sale', onSale ? '1' : ''),
    setInStock: (inStock: boolean) => setOrDelete('stock', inStock ? '1' : ''),
    setSort: (sort: ProductSort) => setOrDelete('sort', sort === 'recommended' ? '' : sort),
    toggleColor: (colorId: string) => toggleValue('color', colorId),
    toggleSize: (size: string) => toggleValue('size', size),

    // Keeps the department and the chosen sort
    clearFilters: () => {
      updateParams((params) => {
        for (const key of [
          'category',
          'color',
          'size',
          'minPrice',
          'maxPrice',
          'rating',
          'sale',
          'stock',
        ]) {
          params.delete(key)
        }
      })
    },

    getPageHref: (page: number) => {
      const params = new URLSearchParams(searchParams)

      if (page > 1) {
        params.set('page', String(page))
      } else {
        params.delete('page')
      }

      const search = params.toString()
      return search ? `${pathname}?${search}` : pathname
    },
  }
}
