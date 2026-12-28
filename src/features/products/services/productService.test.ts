import { describe, expect, it } from 'vitest'
import { products } from '../data/products'
import type { ProductFilters } from '../types/productFilters'
import { productService } from './productService'

const getList = async (changes: Partial<ProductFilters> = {}) => {
  const { maxPrice } = (await productService.getFilterOptions())['']

  return productService.getList({
    department: '',
    category: '',
    colors: [],
    sizes: [],
    minPrice: 0,
    maxPrice,
    minRating: 0,
    onSale: false,
    inStock: false,
    sort: 'recommended',
    page: 1,
    ...changes,
  })
}

const search = async (query: string) =>
  (await productService.search(query)).map((product) => product.name.en)

describe('productService.getList', () => {
  it('counts every product, including the most expensive one', async () => {
    expect((await getList()).total).toBe(products.length)
  })

  it('returns only products that match every filter', async () => {
    const { products: matches } = await getList({ category: 'jackets', maxPrice: 90 })

    expect(matches.length).toBeGreaterThan(0)
    expect(matches.every(({ category, price }) => category === 'jackets' && price <= 90)).toBe(true)
  })

  it('sorts by price', async () => {
    const prices = (await getList({ sort: 'price-low' })).products.map(({ price }) => price)

    expect(prices).toEqual(prices.toSorted((a, b) => a - b))
  })

  it('splits the products into pages without repeating any', async () => {
    const first = await getList({ page: 1 })
    const second = await getList({ page: 2 })
    const ids = [...first.products, ...second.products].map(({ id }) => id)

    expect(first.totalPages).toBeGreaterThan(1)
    expect(new Set(ids).size).toBe(first.products.length + second.products.length)
  })

  it('opens the last page when the page number is too high', async () => {
    const list = await getList({ page: 99 })

    expect(list.page).toBe(list.totalPages)
    expect(list.products.length).toBeGreaterThan(0)
  })
})

describe('departments', () => {
  const getIds = async (department: ProductFilters['department']) => {
    const { totalPages } = await getList({ department })
    const pages = await Promise.all(
      Array.from({ length: totalPages }, (_, index) => getList({ department, page: index + 1 })),
    )

    return pages.flatMap((page) => page.products.map(({ id }) => id))
  }

  it('shows girls and boys together in "kids", and unisex products once', async () => {
    const [kids, girls, boys] = await Promise.all([getIds('kids'), getIds('girls'), getIds('boys')])

    expect(new Set(kids)).toEqual(new Set([...girls, ...boys]))
    expect(kids.length).toBe(new Set(kids).size)
    expect(kids.length).toBeLessThan(girls.length + boys.length)
  })

  it('shows a unisex product in both departments', async () => {
    const { id } = products.find(({ slug }) => slug === 'oversized-hoodie')!

    expect(await getIds('women')).toContain(id)
    expect(await getIds('men')).toContain(id)
    expect(await getIds('kids')).not.toContain(id)
  })
})

describe('smart filters', () => {
  it('offers only the options that exist in the department', async () => {
    const options = await productService.getFilterOptions()

    expect(options.women.sizes).not.toContain('4-5Y')
    expect(options.kids.categories).not.toContain('jeans')
    expect(options.perfumes.colors).toEqual([])
    expect(options.perfumes.sizes).toEqual(['30ml', '50ml', '100ml'])
    expect(options.men.sizes).toEqual(['S', 'M', 'L', 'XL', '30', '32', '34', '36'])
  })

  it('filters by price range, rating and discount', async () => {
    const { products: matches } = await getList({ minPrice: 30, maxPrice: 60, minRating: 4.5 })
    const { products: onSale } = await getList({ onSale: true })

    expect(matches.length).toBeGreaterThan(0)
    expect(matches.every(({ price }) => price >= 30 && price <= 60)).toBe(true)
    expect(matches.every(({ rating = 0 }) => rating >= 4.5)).toBe(true)
    expect(onSale.length).toBeGreaterThan(0)
    expect(onSale.every(({ price, compareAtPrice = 0 }) => compareAtPrice > price)).toBe(true)
  })

  it('checks the stock of the chosen color and size together', async () => {
    // The white T-shirt is sold out in M, but not in S; the black one has both
    const getSlugs = async (colors: string[], sizes: string[]) =>
      (
        await getList({ department: 'men', category: 't-shirts', inStock: true, colors, sizes })
      ).products.map(({ slug }) => slug)

    expect(await getSlugs(['white'], ['M'])).not.toContain('classic-cotton-t-shirt')
    expect(await getSlugs(['white'], ['S'])).toContain('classic-cotton-t-shirt')
    expect(await getSlugs(['black'], ['M'])).toContain('classic-cotton-t-shirt')
  })
})

describe('product data', () => {
  it('has unique ids and slugs, and a stock entry for every color and size', () => {
    expect(new Set(products.map(({ id }) => id)).size).toBe(products.length)
    expect(new Set(products.map(({ slug }) => slug)).size).toBe(products.length)

    for (const { slug, colors, sizes, variants } of products) {
      expect(variants.length, slug).toBe(Math.max(colors.length, 1) * sizes.length)
    }
  })
})

describe('productService.search', () => {
  it('ignores case and dashes, and matches word beginnings', async () => {
    const names = await search('TSHIRT')

    expect(names).toContain('Classic Cotton T-Shirt')
    expect(names).not.toContain('Essential Sweatshirt')
  })

  it('finds products by Arabic words', async () => {
    expect(await search('جاكيت')).toContain('Classic Biker Jacket')
  })

  it('finds products by their Arabic name and department', async () => {
    expect(await search('فستان مورّد')).toEqual(['Belted Floral Dress'])
    expect(await search('فستان بنات')).toEqual(['Polka Dot Party Dress'])
    expect(await search('men dress')).toEqual([])
  })

  it('treats different forms of alef as the same letter', async () => {
    const names = await search('أسود')

    expect(names.length).toBeGreaterThan(0)
    expect(await search('اسود')).toEqual(names)
  })

  it('returns nothing for an empty or unknown query', async () => {
    expect(await search('   ')).toEqual([])
    expect(await search('spaceship')).toEqual([])
  })

  it('ignores the Arabic article "ال"', async () => {
    const names = await search('الجاكيت')

    expect(names).toContain('Classic Biker Jacket')
    expect(names).toEqual(await search('جاكيت'))
    expect(await search('الجاكيت الأسود')).toEqual(await search('جاكيت أسود'))
  })
})
