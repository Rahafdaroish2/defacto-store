import { useTranslation } from 'react-i18next'
import { useLocalizedText } from '../../../utils/localizedText'
import { isVolume, useSizeLabel } from '../../../utils/sizeLabel'
import type { Product } from '../types/product'
import { getStock } from '../utils/variants'

interface ProductOptionsProps {
  product: Product
  selectedColorId: string
  selectedSize: string
  onColorChange: (colorId: string) => void
  onSizeChange: (size: string) => void
}

function ProductOptions({
  product,
  selectedColorId,
  selectedSize,
  onColorChange,
  onSizeChange,
}: ProductOptionsProps) {
  const { t } = useTranslation()
  const localize = useLocalizedText()
  const getSizeLabel = useSizeLabel()

  return (
    <>
      {product.colors.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold">{t('productPage.selectColor')}</h2>

          <div className="flex flex-wrap gap-3">
            {product.colors.map((color) => (
              <button
                key={color.id}
                type="button"
                onClick={() => onColorChange(color.id)}
                aria-label={t('productPage.colorOption', { color: localize(color.name) })}
                aria-pressed={selectedColorId === color.id}
                className={`flex items-center gap-2 border p-2 text-sm ${
                  selectedColorId === color.id ? 'border-brand-black' : 'border-gray-300'
                }`}
              >
                <span
                  className="h-5 w-5 rounded-full border border-gray-300"
                  style={{ backgroundColor: color.hex }}
                />
                {localize(color.name)}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3">
        <h2 className="text-sm font-semibold">
          {t(product.sizes.every(isVolume) ? 'productPage.selectVolume' : 'productPage.selectSize')}
        </h2>

        <div className="flex flex-wrap gap-2">
          {product.sizes.map((size) => (
            <button
              key={size}
              type="button"
              disabled={getStock(product, selectedColorId, size) === 0}
              onClick={() => onSizeChange(size)}
              aria-pressed={selectedSize === size}
              className={`border px-4 py-2 text-sm ${
                selectedSize === size
                  ? 'border-brand-black bg-brand-black text-white'
                  : 'border-gray-300 text-brand-black'
              } disabled:cursor-not-allowed disabled:opacity-30`}
            >
              {getSizeLabel(size)}
            </button>
          ))}
        </div>
      </div>
    </>
  )
}

export default ProductOptions
