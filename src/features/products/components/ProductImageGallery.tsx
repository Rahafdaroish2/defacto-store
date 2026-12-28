
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

interface ProductImageGalleryProps {
  images: string[]
  productName: string
}

function ProductImageGallery({
  images,
  productName,
}: ProductImageGalleryProps) {
  const { t } = useTranslation()
  const [selectedImage, setSelectedImage] = useState(0)

  if (images.length === 0) {
    return (
      <div className="flex aspect-3/4 items-center justify-center bg-gray-100 text-gray-500">
        {t('productPage.noImage')}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="overflow-hidden bg-gray-100">
        <img
          src={images[selectedImage]}
          alt={productName}
          className="aspect-3/4 w-full object-cover"
        />
      </div>

      {/* Thumbnail Images */}
      {images.length > 1 && (
        <div className="flex flex-wrap gap-3">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setSelectedImage(index)}
              aria-label={t('productPage.viewImage', { number: index + 1 })}
              aria-pressed={selectedImage === index}
              className={`w-20 overflow-hidden border-2 ${
                selectedImage === index
                  ? 'border-brand-black'
                  : 'border-transparent'
              }`}
            >
              <img
                src={image}
                alt=""
                className="aspect-3/4 w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductImageGallery
