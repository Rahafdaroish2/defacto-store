import { useId } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import ProductCard from './ProductCard'
import type { Product } from '../types/product'

interface ProductSectionProps {
  title: string
  products: Product[]
  viewAllHref?: string
}

function ProductSection({ title, products, viewAllHref }: ProductSectionProps) {
  const { t } = useTranslation()
  const headingId = useId()

  if (products.length === 0) {
    return null
  }

  return (
    <section aria-labelledby={headingId} className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 id={headingId} className="text-2xl font-bold text-brand-black">
          {title}
        </h2>

        {viewAllHref && (
          <Link to={viewAllHref} className="text-sm font-medium underline hover:text-gray-600">
            {t('homePage.viewAll')}
          </Link>
        )}
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default ProductSection
