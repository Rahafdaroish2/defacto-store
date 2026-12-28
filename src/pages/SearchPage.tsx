import { Link, useSearchParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import FeaturedCategories from '../features/products/components/FeaturedCategories'
import ProductCard from '../features/products/components/ProductCard'
import SearchForm from '../features/products/components/SearchForm'
import { productService } from '../features/products/services/productService'

function SearchPage() {
  const { t } = useTranslation()
  const [searchParams] = useSearchParams()

  const query = (searchParams.get('q') ?? '').trim()
  const results = productService.search(query)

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
          {query && results.length === 0 && t('searchPage.empty')}
          {results.length > 0 && t('searchPage.count', { count: results.length })}
        </p>

        {query && results.length === 0 && (
          <div className="mt-6 text-center">
            <Link to="/products" className="inline-block bg-brand-black px-6 py-3 text-white">
              {t('searchPage.browseProducts')}
            </Link>
          </div>
        )}

        {results.length > 0 && (
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {results.length === 0 && <FeaturedCategories categories={productService.getCategories()} />}
    </>
  )
}

export default SearchPage
