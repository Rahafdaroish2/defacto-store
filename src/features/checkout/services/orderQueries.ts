import { queryOptions } from '@tanstack/react-query'
import { orderService } from './orderService'

export const orderQueries = {
  list: (userId: string) =>
    queryOptions({
      queryKey: ['orders', 'list', userId],
      queryFn: () => orderService.getByUser(userId),
    }),

  // userId is part of the key, so logging out can't show another user's cached order
  detail: (number: string, userId: string | null) =>
    queryOptions({
      queryKey: ['orders', 'detail', number, userId],
      queryFn: () => orderService.getByNumber(number, userId),
    }),
}
