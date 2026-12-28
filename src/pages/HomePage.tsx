import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import FeaturedCategories from '../features/products/components/FeaturedCategories'
import ProductSection from '../features/products/components/ProductSection'
import { productService } from '../features/products/services/productService'

const HERO_IMAGE = 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600'
const SECTION_SIZE = 4

function HomePage() {
  const { t } = useTranslation()

  const categories = productService.getCategories()
  const featured = productService.getFeatured().slice(0, SECTION_SIZE)
  const newArrivals = productService.getNewArrivals().slice(0, SECTION_SIZE)
  const bestSellers = productService.getBestSellers().slice(0, SECTION_SIZE)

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

      <FeaturedCategories categories={categories} />

      <ProductSection title={t('homePage.featured')} products={featured} viewAllHref="/products" />
      <ProductSection title={t('homePage.newArrivals')} products={newArrivals} />
      <ProductSection title={t('homePage.bestSellers')} products={bestSellers} />
    </>
  )
}

export default HomePage
