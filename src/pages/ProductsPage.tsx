import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import ErrorMessage from '../components/ui/ErrorMessage'
import Pagination from '../components/ui/Pagination'
import DepartmentFilter from '../features/products/components/DepartmentFilter'
import ProductCard from '../features/products/components/ProductCard'
import ProductFiltersPanel from '../features/products/components/ProductFiltersPanel'
import ProductGridSkeleton from '../features/products/components/ProductGridSkeleton'
import { useProductFilters } from '../features/products/hooks/useProductFilters'
import { productQueries } from '../features/products/services/productQueries'
import { PRODUCT_SORTS } from '../features/products/types/productFilters'
import type {
  FilterOptionsByDepartment,
  ProductSort,
} from '../features/products/types/productFilters'
import { usePageTitle } from '../hooks/usePageTitle'

// The filters in the URL can only be validated once the options are known
function ProductsPage() {
  const {
    data: optionsByDepartment,
    isLoadingError,
    refetch,
  } = useQuery(productQueries.filterOptions())

  if (isLoadingError) {
    return <ErrorMessage onRetry={() => void refetch()} />
  }

  if (!optionsByDepartment) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <ProductGridSkeleton count={12} />
      </section>
    )
  }

  return <ProductListing optionsByDepartment={optionsByDepartment} />
}

interface ProductListingProps {
  optionsByDepartment: FilterOptionsByDepartment
}

function ProductListing({ optionsByDepartment }: ProductListingProps) {
  const { t } = useTranslation()

  // Local UI state: not worth sharing in a link
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const {
    options,
    filters,
    activeFilterCount,
    setDepartment,
    setCategory,
    setMinPrice,
    setMaxPrice,
    setMinRating,
    setOnSale,
    setInStock,
    setSort,
    toggleColor,
    toggleSize,
    clearFilters,
    getPageHref,
  } = useProductFilters(optionsByDepartment)

  // "Women – Dresses", or only the part that is chosen
  const title =
    [
      filters.department && t(`departments.${filters.department}`),
      filters.category && t(`categories.${filters.category}`, { defaultValue: filters.category }),
    ]
      .filter(Boolean)
      .join(' – ') || t('productsPage.title')
  usePageTitle(title)

  const {
    data: list,
    isPlaceholderData,
    isLoadingError,
    refetch,
  } = useQuery(productQueries.list(filters))

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-brand-black">{title}</h1>

        <p className="mt-2 text-sm text-gray-500">{t('productsPage.subtitle')}</p>
      </div>

      <DepartmentFilter value={filters.department} onChange={setDepartment} />

      {/* Products Toolbar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-y border-gray-200 py-4">
        <p role="status" className="text-sm text-gray-600">
          {list && t('productsPage.count', { count: list.total })}
          {!list && !isLoadingError && t('request.loading')}
        </p>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsFilterOpen((previous) => !previous)}
            aria-expanded={isFilterOpen}
            className="border border-gray-300 px-4 py-2 text-sm hover:border-brand-black"
          >
            {isFilterOpen ? t('productsPage.closeFilters') : t('productsPage.filters')}
            {activeFilterCount > 0 && ` (${activeFilterCount})`}
          </button>

          <select
            aria-label={t('productsPage.sortLabel')}
            value={filters.sort}
            onChange={(event) => setSort(event.target.value as ProductSort)}
            className="border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            {PRODUCT_SORTS.map((sort) => (
              <option key={sort} value={sort}>
                {t(`productsPage.sort.${sort}`)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Filters Panel */}
      {isFilterOpen && (
        <ProductFiltersPanel
          options={options}
          filters={filters}
          onCategoryChange={setCategory}
          onMinPriceChange={setMinPrice}
          onMaxPriceChange={setMaxPrice}
          onMinRatingChange={setMinRating}
          onOnSaleChange={setOnSale}
          onInStockChange={setInStock}
          onColorToggle={toggleColor}
          onSizeToggle={toggleSize}
          onClear={clearFilters}
        />
      )}

      {/* Products Grid */}
      {isLoadingError && <ErrorMessage onRetry={() => void refetch()} />}

      {!list && !isLoadingError && <ProductGridSkeleton count={12} />}

      {list && list.products.length > 0 && (
        <div
          aria-busy={isPlaceholderData}
          className={isPlaceholderData ? 'opacity-50 transition-opacity' : undefined}
        >
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {list.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <Pagination page={list.page} totalPages={list.totalPages} getPageHref={getPageHref} />
        </div>
      )}

      {list?.products.length === 0 && (
        <div className="py-16 text-center">
          <h2 className="text-xl font-semibold">{t('productsPage.emptyTitle')}</h2>

          <p className="mt-3 text-gray-500">{t('productsPage.emptyText')}</p>

          <button
            type="button"
            onClick={clearFilters}
            className="mt-6 bg-brand-black px-6 py-3 text-white hover:bg-gray-800"
          >
            {t('productsPage.clearFilters')}
          </button>
        </div>
      )}
    </section>
  )
}

export default ProductsPage
