import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocalizedText } from '../../../utils/localizedText'
import type { ProductFilterOptions, ProductFilters } from '../types/productFilters'

interface ProductFiltersPanelProps {
  options: ProductFilterOptions
  filters: ProductFilters
  onCategoryChange: (category: string) => void
  onMaxPriceChange: (price: number) => void
  onColorToggle: (colorId: string) => void
  onSizeToggle: (size: string) => void
  onClear: () => void
}

function ProductFiltersPanel({
  options,
  filters,
  onCategoryChange,
  onMaxPriceChange,
  onColorToggle,
  onSizeToggle,
  onClear,
}: ProductFiltersPanelProps) {
  const { t } = useTranslation()
  const localize = useLocalizedText()

  // While dragging, the price is only a draft. It goes to the URL on release,
  // so one drag is one URL update instead of dozens.
  const [draftPrice, setDraftPrice] = useState<number | null>(null)
  const shownPrice = draftPrice ?? filters.maxPrice

  const commitPrice = () => {
    if (draftPrice !== null) {
      onMaxPriceChange(draftPrice)
      setDraftPrice(null)
    }
  }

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

      {/* Maximum Price Filter */}
      <div className="space-y-3">
        <label htmlFor="price-filter" className="block text-sm font-semibold text-brand-black">
          {t('productsPage.maxPrice')} <bdi>${shownPrice}</bdi>
        </label>

        <input
          id="price-filter"
          type="range"
          min={0}
          max={options.maxPrice}
          step={1}
          value={shownPrice}
          onChange={(event) => setDraftPrice(Number(event.target.value))}
          onPointerUp={commitPrice}
          onKeyUp={commitPrice}
          onBlur={commitPrice}
          className="w-full accent-brand-cyan"
        />
      </div>

      {/* Color Filter */}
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

      {/* Size Filter */}
      <fieldset>
        <legend className="mb-3 text-sm font-semibold text-brand-black">
          {t('productsPage.sizes')}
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

              {size}
            </label>
          ))}
        </div>
      </fieldset>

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
