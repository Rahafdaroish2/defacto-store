import { useTranslation } from 'react-i18next'
import { useLocalizedText } from '../../../utils/localizedText'
import { isVolume, useSizeLabel } from '../../../utils/sizeLabel'
import { RATING_FILTERS } from '../types/productFilters'
import type { ProductFilterOptions, ProductFilters } from '../types/productFilters'
import PriceSlider from './PriceSlider'

interface ProductFiltersPanelProps {
  options: ProductFilterOptions
  filters: ProductFilters
  onCategoryChange: (category: string) => void
  onMinPriceChange: (price: number) => void
  onMaxPriceChange: (price: number) => void
  onMinRatingChange: (rating: number) => void
  onOnSaleChange: (onSale: boolean) => void
  onInStockChange: (inStock: boolean) => void
  onColorToggle: (colorId: string) => void
  onSizeToggle: (size: string) => void
  onClear: () => void
}

function ProductFiltersPanel({
  options,
  filters,
  onCategoryChange,
  onMinPriceChange,
  onMaxPriceChange,
  onMinRatingChange,
  onOnSaleChange,
  onInStockChange,
  onColorToggle,
  onSizeToggle,
  onClear,
}: ProductFiltersPanelProps) {
  const { t } = useTranslation()
  const localize = useLocalizedText()
  const getSizeLabel = useSizeLabel()

  return (
    <div className="mb-8 grid gap-6 border-b border-gray-200 pb-6 sm:grid-cols-2">
      {/* Category Filter */}
      <div className="space-y-3">
        <label htmlFor="category-filter" className="block text-sm font-semibold text-brand-black">
          {t('productsPage.category')}
        </label>

        <select
          id="category-filter"
          value={filters.category}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="w-full border border-gray-300 bg-white px-3 py-2 text-sm"
        >
          <option value="">{t('productsPage.allCategories')}</option>

          {options.categories.map((category) => (
            <option key={category} value={category}>
              {t(`categories.${category}`, { defaultValue: category })}
            </option>
          ))}
        </select>
      </div>

      {/* Rating Filter */}
      <div className="space-y-3">
        <label htmlFor="rating-filter" className="block text-sm font-semibold text-brand-black">
          {t('productsPage.rating')}
        </label>

        <select
          id="rating-filter"
          value={filters.minRating}
          onChange={(event) => onMinRatingChange(Number(event.target.value))}
          className="w-full border border-gray-300 bg-white px-3 py-2 text-sm"
        >
          <option value={0}>{t('productsPage.anyRating')}</option>

          {RATING_FILTERS.map((rating) => (
            <option key={rating} value={rating}>
              {t('productsPage.minRating', { rating })}
            </option>
          ))}
        </select>
      </div>

      {/* Price Filters */}
      <PriceSlider
        id="min-price-filter"
        label={t('productsPage.minPrice')}
        value={filters.minPrice}
        max={options.maxPrice}
        onChange={onMinPriceChange}
      />
      <PriceSlider
        id="price-filter"
        label={t('productsPage.maxPrice')}
        value={filters.maxPrice}
        max={options.maxPrice}
        onChange={onMaxPriceChange}
      />

      {/* Color Filter */}
      {options.colors.length > 0 && (
        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-brand-black">
            {t('productsPage.colors')}
          </legend>

          <div className="flex flex-wrap gap-3">
            {options.colors.map((color) => (
              <label key={color.id} className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={filters.colors.includes(color.id)}
                  onChange={() => onColorToggle(color.id)}
                  className="accent-brand-cyan"
                />

                <span
                  className="h-4 w-4 rounded-full border border-gray-300"
                  style={{ backgroundColor: color.hex }}
                />

                {localize(color.name)}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {/* Size Filter */}
      <fieldset>
        <legend className="mb-3 text-sm font-semibold text-brand-black">
          {t(options.sizes.every(isVolume) ? 'productsPage.volumes' : 'productsPage.sizes')}
        </legend>

        <div className="flex flex-wrap gap-2">
          {options.sizes.map((size) => (
            <label
              key={size}
              className={`cursor-pointer border px-3 py-2 text-sm has-focus-visible:outline-2 ${
                filters.sizes.includes(size)
                  ? 'border-brand-black bg-brand-black text-white'
                  : 'border-gray-300 text-brand-black'
              }`}
            >
              <input
                type="checkbox"
                checked={filters.sizes.includes(size)}
                onChange={() => onSizeToggle(size)}
                className="sr-only"
              />

              {getSizeLabel(size)}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Availability Filters */}
      <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm sm:col-span-2">
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={filters.onSale}
            onChange={(event) => onOnSaleChange(event.target.checked)}
            className="accent-brand-cyan"
          />
          {t('productsPage.onSale')}
        </label>

        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={filters.inStock}
            onChange={(event) => onInStockChange(event.target.checked)}
            className="accent-brand-cyan"
          />
          {t('productsPage.inStock')}
        </label>
      </div>

      {/* Clear Filters */}
      <button
        type="button"
        onClick={onClear}
        className="text-start text-sm font-medium text-gray-600 underline hover:text-brand-black sm:col-span-2"
      >
        {t('productsPage.clearFilters')}
      </button>
    </div>
  )
}

export default ProductFiltersPanel
