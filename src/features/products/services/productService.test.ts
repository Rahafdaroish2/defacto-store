import { describe, expect, it } from 'vitest'
import { products } from '../data/products'
import type { ProductFilters } from '../types/productFilters'
import { productService } from './productService'

const getList = async (changes: Partial<ProductFilters> = {}) => {
  const { maxPrice } = await productService.getFilterOptions()

  return productService.getList({
    category: '',
    colors: [],
    sizes: [],
    maxPrice,
    sort: 'recommended',
    page: 1,
    ...changes,
  })
}

const search = async (query: string) =>
  (await productService.search(query)).map((product) => product.name)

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

    expect(new Set(ids).size).toBe(products.length)
  })

  it('opens the last page when the page number is too high', async () => {
    const list = await getList({ page: 99 })

    expect(list.page).toBe(list.totalPages)
    expect(list.products.length).toBeGreaterThan(0)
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
