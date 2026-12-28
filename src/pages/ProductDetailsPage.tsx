
import { Link, useParams } from 'react-router'
import { productService } from '../features/products/services/productService'
import ProductDetails from '../features/products/components/ProductDetails'

function ProductDetailsPage() {
  const { slug } = useParams()

  const product = slug ? productService.getBySlug(slug) : undefined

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
