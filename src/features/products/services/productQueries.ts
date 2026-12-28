import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import type { ProductFilters } from '../types/productFilters'
import { productService } from './productService'

// One place for every product query, so a key and its request can't drift apart
export const productQueries = {
  filterOptions: () =>
    queryOptions({
      queryKey: ['products', 'filter-options'],
      queryFn: () => productService.getFilterOptions(),
    }),

  list: (filters: ProductFilters) =>
    queryOptions({
      queryKey: ['products', 'list', filters],
      queryFn: () => productService.getList(filters),
      // Keep the current grid on screen while the next page or filter loads
      placeholderData: keepPreviousData,
    }),

  detail: (slug: string) =>
    queryOptions({
      queryKey: ['products', 'detail', slug],
      queryFn: () => productService.getBySlug(slug),
    }),

  byIds: (ids: string[]) =>
    queryOptions({
      queryKey: ['products', 'by-ids', ids],
      queryFn: () => productService.getByIds(ids),
      enabled: ids.length > 0,
      placeholderData: keepPreviousData,
    }),

  search: (query: string) =>
    queryOptions({
      queryKey: ['products', 'search', query],
      queryFn: () => productService.search(query),
      enabled: query !== '',
    }),

  categories: () =>
    queryOptions({
      queryKey: ['products', 'categories'],
      queryFn: () => productService.getCategories(),
    }),

  featured: () =>
    queryOptions({
      queryKey: ['products', 'featured'],
      queryFn: () => productService.getFeatured(),
    }),

  newArrivals: () =>
    queryOptions({
      queryKey: ['products', 'new-arrivals'],
      queryFn: () => productService.getNewArrivals(),
    }),

  bestSellers: () =>
    queryOptions({
      queryKey: ['products', 'best-sellers'],
      queryFn: () => productService.getBestSellers(),
    }),
}
