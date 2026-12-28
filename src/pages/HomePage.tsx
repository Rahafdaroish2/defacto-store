import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import ErrorMessage from '../components/ui/ErrorMessage'
import FeaturedCategories from '../features/products/components/FeaturedCategories'
import ProductSection from '../features/products/components/ProductSection'
import { productQueries } from '../features/products/services/productQueries'
import { usePageTitle } from '../hooks/usePageTitle'

const HERO_IMAGE = 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600'
const SECTION_SIZE = 4

function HomePage() {
  const { t } = useTranslation()
  usePageTitle()

  // These four requests run in parallel
  const categories = useQuery(productQueries.categories())
  const featured = useQuery(productQueries.featured())
  const newArrivals = useQuery(productQueries.newArrivals())
  const bestSellers = useQuery(productQueries.bestSellers())

  const failedQueries = [categories, featured, newArrivals, bestSellers].filter(
    (query) => query.isLoadingError,
  )

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[60vh] items-center bg-brand-black">
        <img
          src={HERO_IMAGE}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-16 text-brand-white sm:px-6">
          <h1 className="max-w-xl text-4xl font-bold sm:text-5xl">{t('homePage.heroTitle')}</h1>

          <p className="mt-4 max-w-md text-lg">{t('homePage.heroText')}</p>

          <Link
            to="/products"
            className="mt-8 inline-block bg-brand-white px-8 py-3 font-semibold text-brand-black hover:bg-gray-200"
          >
            {t('homePage.shopNow')}
          </Link>
        </div>
      </section>

      {failedQueries.length > 0 ? (
        // One message for the page, instead of one per section
        <ErrorMessage onRetry={() => failedQueries.forEach((query) => void query.refetch())} />
      ) : (
        <>
          <FeaturedCategories categories={categories.data} />

          <ProductSection
            title={t('homePage.featured')}
            products={featured.data?.slice(0, SECTION_SIZE)}
            viewAllHref="/products"
          />
          <ProductSection
            title={t('homePage.newArrivals')}
            products={newArrivals.data?.slice(0, SECTION_SIZE)}
          />
          <ProductSection
            title={t('homePage.bestSellers')}
            products={bestSellers.data?.slice(0, SECTION_SIZE)}
          />
        </>
      )}
    </>
  )
}

export default HomePage
