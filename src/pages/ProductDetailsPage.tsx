
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router'
import ErrorMessage from '../components/ui/ErrorMessage'
import { productQueries } from '../features/products/services/productQueries'
import ProductDetails from '../features/products/components/ProductDetails'

function ProductDetailsPage() {
  const { t } = useTranslation()
  const { slug = '' } = useParams()

  const { data: product, isPending, isLoadingError, refetch } = useQuery(productQueries.detail(slug))

  if (isPending) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <span className="sr-only">{t('request.loading')}</span>

        <div aria-hidden="true" className="grid animate-pulse gap-10 md:grid-cols-2">
          <div className="aspect-3/4 bg-gray-200" />

          <div className="space-y-4">
            <div className="h-9 w-3/4 bg-gray-200" />
            <div className="h-7 w-1/4 bg-gray-200" />
            <div className="h-20 bg-gray-200" />
          </div>
        </div>
      </section>
    )
  }

  if (isLoadingError) {
    return <ErrorMessage onRetry={() => void refetch()} />
  }

  if (!product) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-brand-black">
          Product Not Found
        </h1>

        <p className="mt-3 text-gray-500">
          Sorry, we couldn't find this product.
        </p>

        <Link
          to="/products"
          className="mt-6 inline-block bg-brand-black px-6 py-3 text-sm text-white hover:bg-gray-800"
        >
          Back to Products
        </Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <ProductDetails key={product.id} product={product} />
    </section>
  )
}

export default ProductDetailsPage
