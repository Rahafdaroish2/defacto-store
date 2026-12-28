import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import ProductCard from '../features/products/components/ProductCard'
import { productService } from '../features/products/services/productService'
import { useWishlistStore } from '../features/wishlist/store/wishlistStore'

function WishlistPage() {
  const { t } = useTranslation()

  const productIds = useWishlistStore((state) => state.productIds)
  const removeFromWishlist = useWishlistStore((state) => state.removeFromWishlist)
  const clearWishlist = useWishlistStore((state) => state.clearWishlist)

  const products = productService.getByIds(productIds)

  if (products.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold">{t('wishlistPage.title')}</h1>

        <p className="mt-4 text-gray-500">{t('wishlistPage.empty')}</p>

        <Link to="/products" className="mt-6 inline-block bg-brand-black px-6 py-3 text-white">
          {t('wishlistPage.browseProducts')}
        </Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">{t('wishlistPage.title')}</h1>

          <p className="mt-2 text-gray-500">
            {t('wishlistPage.count', { count: products.length })}
          </p>
        </div>

        <button
          type="button"
          onClick={clearWishlist}
          className="text-sm font-medium text-gray-600 underline hover:text-brand-black"
        >
          {t('wishlistPage.clear')}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <div key={product.id}>
            <ProductCard product={product} />

            <button
              type="button"
              onClick={() => removeFromWishlist(product.id)}
              aria-label={t('wishlistPage.removeProduct', { name: product.name })}
              className="text-sm text-red-600 hover:underline"
            >
              {t('wishlistPage.remove')}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default WishlistPage
