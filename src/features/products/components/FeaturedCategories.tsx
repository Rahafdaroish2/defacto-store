import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import type { ProductCategory } from '../types/product'

interface FeaturedCategoriesProps {
  // undefined while loading
  categories: ProductCategory[] | undefined
}

function FeaturedCategories({ categories }: FeaturedCategoriesProps) {
  const { t } = useTranslation()

  return (
    <section aria-labelledby="featured-categories" className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h2 id="featured-categories" className="mb-6 text-2xl font-bold text-brand-black">
        {t('homePage.categories')}
      </h2>

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {!categories &&
          Array.from({ length: 6 }, (_, index) => (
            <li key={index} aria-hidden="true" className="animate-pulse">
              <div className="aspect-square bg-gray-200" />
              <div className="mx-auto mt-3 h-5 w-1/2 bg-gray-200" />
            </li>
          ))}

        {categories?.map((category) => (
          <li key={category.id}>
            <Link
              to={`/products?category=${encodeURIComponent(category.id)}`}
              className="group block"
            >
              <div className="overflow-hidden bg-gray-100">
                {/* Decorative: the category name below is the link text */}
                <img
                  src={category.image}
                  alt=""
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <span className="mt-3 block text-center text-sm font-medium group-hover:underline">
                {t(`categories.${category.id}`, { defaultValue: category.id })}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default FeaturedCategories
