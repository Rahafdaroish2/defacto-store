import { useTranslation } from 'react-i18next'

interface ProductGridSkeletonProps {
  count?: number
}

// Same grid and image shape as ProductCard, so the page doesn't jump when data arrives
function ProductGridSkeleton({ count = 4 }: ProductGridSkeletonProps) {
  const { t } = useTranslation()

  return (
    <div>
      <span className="sr-only">{t('request.loading')}</span>

      <div
        aria-hidden="true"
        className="grid animate-pulse grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4"
      >
        {Array.from({ length: count }, (_, index) => (
          <div key={index}>
            <div className="aspect-3/4 bg-gray-200" />

            <div className="space-y-2 py-3">
              <div className="h-6 w-3/4 bg-gray-200" />
              <div className="h-6 w-1/3 bg-gray-200" />
              <div className="h-4 w-1/4 bg-gray-200" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductGridSkeleton
