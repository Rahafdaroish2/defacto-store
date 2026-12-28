
import { useState } from 'react'
import { useSearchParams } from 'react-router'
import ProductCard from '../features/products/components/ProductCard'
import { products } from '../features/products/data/products'

type SortOption = 'recommended' | 'price-low' | 'price-high' | 'newest'

function ProductsPage() {
  // Sorting State
  const [sortBy, setSortBy] = useState<SortOption>('recommended')

  // Filter Panel State
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  // Filter States
  const [selectedColors, setSelectedColors] = useState<string[]>([])
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])

  // Price Filter
  const maxProductPrice = Math.max(...products.map((product) => product.price))
  const [maxPrice, setMaxPrice] = useState(maxProductPrice)

  // Available Filter Options
  const categories = [...new Set(products.map((product) => product.category))]

  // Category lives in the URL so homepage category links can open a filtered list
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryParam = searchParams.get('category') ?? ''
  const selectedCategory = categories.includes(categoryParam) ? categoryParam : ''

  const setSelectedCategory = (category: string) => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous)

        if (category) {
          next.set('category', category)
        } else {
          next.delete('category')
        }

        return next
      },
      { replace: true },
    )
  }

  const availableColors = [
    ...new Map(
      products.flatMap((product) =>
        product.colors.map((color) => [color.id, color] as const),
      ),
    ).values(),
  ]

  const availableSizes = [
    ...new Set(products.flatMap((product) => product.sizes)),
  ]

  // Filter Products
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === '' || product.category === selectedCategory

    const matchesPrice = product.price <= maxPrice

    const matchesColor =
      selectedColors.length === 0 ||
      product.colors.some((color) => selectedColors.includes(color.id))

    const matchesSize =
      selectedSizes.length === 0 ||
      product.sizes.some((size) => selectedSizes.includes(size))

    return matchesCategory && matchesPrice && matchesColor && matchesSize
  })

  // Sort Filtered Products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price

      case 'price-high':
        return b.price - a.price

      case 'newest':
        return Number(b.isNew) - Number(a.isNew)

      case 'recommended':
      default:
        return 0
    }
  })

  // Clear All Filters
  const clearFilters = () => {
    setSelectedCategory('')
    setMaxPrice(maxProductPrice)
    setSelectedColors([])
    setSelectedSizes([])
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-brand-black">
          All Products
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Discover our latest fashion collection.
        </p>
      </div>

      {/* Products Toolbar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-y border-gray-200 py-4">
        <p className="text-sm text-gray-600">
          {sortedProducts.length} Products
        </p>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsFilterOpen((previous) => !previous)}
            aria-expanded={isFilterOpen}
            className="border border-gray-300 px-4 py-2 text-sm hover:border-brand-black"
          >
            {isFilterOpen ? 'Close Filters' : 'Filters'}
          </button>

          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(event) =>
              setSortBy(event.target.value as SortOption)
            }
            className="border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            <option value="recommended">Recommended</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      {/* Filters Panel */}
      {isFilterOpen && (
        <div className="mb-8 grid gap-6 border-b border-gray-200 pb-6 sm:grid-cols-2">
          {/* Category Filter */}
          <div className="space-y-3">
            <label
              htmlFor="category-filter"
              className="block text-sm font-semibold text-brand-black"
            >
              Category
            </label>

            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="w-full border border-gray-300 bg-white px-3 py-2 text-sm"
            >
              <option value="">All Categories</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Maximum Price Filter */}
          <div className="space-y-3">
            <label
              htmlFor="price-filter"
              className="block text-sm font-semibold text-brand-black"
            >
              Maximum Price: ${maxPrice.toFixed(2)}
            </label>

            <input
              id="price-filter"
              type="range"
              min={0}
              max={maxProductPrice}
              step={1}
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
              className="w-full accent-brand-cyan"
            />
          </div>

          {/* Color Filter */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-brand-black">
              Colors
            </h3>

            <div className="flex flex-wrap gap-3">
              {availableColors.map((color) => (
                <label
                  key={color.id}
                  className="flex cursor-pointer items-center gap-2 text-sm"
                >
                  <input
                    type="checkbox"
                    checked={selectedColors.includes(color.id)}
                    onChange={(event) => {
                      setSelectedColors((previous) =>
                        event.target.checked
                          ? [...previous, color.id]
                          : previous.filter((id) => id !== color.id),
                      )
                    }}
                    className="accent-brand-cyan"
                  />

                  <span
                    className="h-4 w-4 rounded-full border border-gray-300"
                    style={{ backgroundColor: color.hex }}
                  />

                  {color.name}
                </label>
              ))}
            </div>
          </div>

          {/* Size Filter */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-brand-black">
              Sizes
            </h3>

            <div className="flex flex-wrap gap-2">
              {availableSizes.map((size) => (
                <label
                  key={size}
                  className={`cursor-pointer border px-3 py-2 text-sm ${
                    selectedSizes.includes(size)
                      ? 'border-brand-black bg-brand-black text-white'
                      : 'border-gray-300 text-brand-black'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedSizes.includes(size)}
                    onChange={(event) => {
                      setSelectedSizes((previous) =>
                        event.target.checked
                          ? [...previous, size]
                          : previous.filter((item) => item !== size),
                      )
                    }}
                    className="sr-only"
                  />

                  {size}
                </label>
              ))}
            </div>
          </div>

          {/* Clear Filters */}
          <button
            type="button"
            onClick={clearFilters}
            className="text-left text-sm font-medium text-gray-600 underline hover:text-brand-black sm:col-span-2"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Products Grid */}
      {sortedProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="py-16 text-center text-gray-500">
          No products found.
        </p>
      )}
    </section>
  )
}

export default ProductsPage
