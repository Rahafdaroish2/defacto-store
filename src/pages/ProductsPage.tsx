import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Pagination from '../components/ui/Pagination'
import ProductCard from '../features/products/components/ProductCard'
import ProductFiltersPanel from '../features/products/components/ProductFiltersPanel'
import { useProductFilters } from '../features/products/hooks/useProductFilters'
import { productService } from '../features/products/services/productService'
import { PRODUCT_SORTS } from '../features/products/types/productFilters'
import type { ProductSort } from '../features/products/types/productFilters'

function ProductsPage() {
  const { t } = useTranslation()

  // Local UI state: not worth sharing in a link
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const options = productService.getFilterOptions()
  const {
    filters,
    activeFilterCount,
    setCategory,
    setMaxPrice,
    setSort,
    toggleColor,
    toggleSize,
    clearFilters,
    getPageHref,
  } = useProductFilters(options)

  const { products, total, page, totalPages } = productService.getList(filters)

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-brand-black">
          {filters.category
            ? t(`categories.${filters.category}`, { defaultValue: filters.category })
            : t('productsPage.title')}
        </h1>

        <p className="mt-2 text-sm text-gray-500">{t('productsPage.subtitle')}</p>
      </div>

      {/* Products Toolbar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-y border-gray-200 py-4">
        <p role="status" className="text-sm text-gray-600">
          {t('productsPage.count', { count: total })}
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
          onMaxPriceChange={setMaxPrice}
          onColorToggle={toggleColor}
          onSizeToggle={toggleSize}
          onClear={clearFilters}
        />
      )}

      {/* Products Grid */}
      {products.length > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <Pagination page={page} totalPages={totalPages} getPageHref={getPageHref} />
        </>
      ) : (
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
