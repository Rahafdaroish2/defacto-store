import { useQuery } from '@tanstack/react-query'
import { Link, useSearchParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import ErrorMessage from '../components/ui/ErrorMessage'
import FeaturedCategories from '../features/products/components/FeaturedCategories'
import ProductCard from '../features/products/components/ProductCard'
import ProductGridSkeleton from '../features/products/components/ProductGridSkeleton'
import SearchForm from '../features/products/components/SearchForm'
import { productQueries } from '../features/products/services/productQueries'
import { usePageTitle } from '../hooks/usePageTitle'

function SearchPage() {
  const { t } = useTranslation()
  const [searchParams] = useSearchParams()

  const query = (searchParams.get('q') ?? '').trim()
  usePageTitle(query ? t('searchPage.resultsFor', { query }) : t('searchPage.title'))
  const {
    data: results,
    isLoading,
    isLoadingError,
    refetch,
  } = useQuery(productQueries.search(query))
  const { data: categories } = useQuery(productQueries.categories())

  const hasNoResults = results?.length === 0

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <h1 className="mb-6 text-center text-3xl font-bold break-words text-brand-black">
          {query ? t('searchPage.resultsFor', { query }) : t('searchPage.title')}
        </h1>

        {/* The key resets the input when the URL query changes (new search, Back, Forward) */}
        <SearchForm key={query} initialQuery={query} />

        {/* Always mounted, so screen readers announce the new count */}
        <p role="status" className="mt-6 text-center text-gray-500">
          {!query && t('searchPage.prompt')}
          {isLoading && t('request.loading')}
          {hasNoResults && t('searchPage.empty')}
          {results && results.length > 0 && t('searchPage.count', { count: results.length })}
        </p>

        {isLoading && (
          <div className="mt-8">
            <ProductGridSkeleton />
          </div>
        )}

        {isLoadingError && <ErrorMessage onRetry={() => void refetch()} />}

        {hasNoResults && (
          <div className="mt-6 text-center">
            <Link to="/products" className="inline-block bg-brand-black px-6 py-3 text-white">
              {t('searchPage.browseProducts')}
            </Link>
          </div>
        )}

        {results && results.length > 0 && (
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {(!query || hasNoResults) && categories && <FeaturedCategories categories={categories} />}
    </>
  )
}

export default SearchPage
