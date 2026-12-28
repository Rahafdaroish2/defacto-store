import { useLocation, useSearchParams } from 'react-router'
import { DEPARTMENT_FILTERS, PRODUCT_SORTS } from '../types/productFilters'
import type {
  DepartmentFilter,
  ProductFilterOptions,
  ProductFilters,
  ProductSort,
} from '../types/productFilters'

// The URL is the only source of truth for the listing. Values are validated on read,
// because anyone can edit the address bar.
export function useProductFilters(options: ProductFilterOptions) {
  const { pathname } = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()

  const categoryParam = searchParams.get('category') ?? ''
  const colorParams = searchParams.getAll('color')
  const sizeParams = searchParams.getAll('size')
  const maxPriceParam = Number(searchParams.get('maxPrice') || options.maxPrice)
  const pageParam = Number(searchParams.get('page') || 1)

  const filters: ProductFilters = {
    department: DEPARTMENT_FILTERS.find((id) => id === searchParams.get('department')) ?? '',
    category: options.categories.includes(categoryParam) ? categoryParam : '',
    colors: options.colors.map((color) => color.id).filter((id) => colorParams.includes(id)),
    sizes: options.sizes.filter((size) => sizeParams.includes(size)),
    maxPrice:
      maxPriceParam >= 0 && maxPriceParam <= options.maxPrice ? maxPriceParam : options.maxPrice,
    sort: PRODUCT_SORTS.find((sort) => sort === searchParams.get('sort')) ?? 'recommended',
    page: Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1,
  }

  const activeFilterCount =
    (filters.category ? 1 : 0) +
    filters.colors.length +
    filters.sizes.length +
    (filters.maxPrice < options.maxPrice ? 1 : 0)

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
    setMaxPrice: (price: number) =>
      setOrDelete('maxPrice', price < options.maxPrice ? String(price) : ''),
    setSort: (sort: ProductSort) => setOrDelete('sort', sort === 'recommended' ? '' : sort),
    toggleColor: (colorId: string) => toggleValue('color', colorId),
    toggleSize: (size: string) => toggleValue('size', size),

    // Keeps the department and the chosen sort
    clearFilters: () => {
      updateParams((params) => {
        for (const key of ['category', 'color', 'size', 'maxPrice']) {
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
