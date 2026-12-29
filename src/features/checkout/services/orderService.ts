import { mockRequest } from '../../../services/mockRequest'
import type { NewOrder, Order } from '../types/order'
import { getOrderTotals } from '../utils/orderTotals'

const ORDERS_KEY = 'defacto-orders'

const readOrders = (): Order[] => JSON.parse(localStorage.getItem(ORDERS_KEY) ?? '[]') as Order[]

export const orderService = {
  create(newOrder: NewOrder): Promise<Order> {
    return mockRequest(() => {
      const now = new Date()
      const order: Order = {
        ...newOrder,
        // Calculated here, not sent by the page. A real server must also check
        // prices and stock, because the cart is stored in the browser.
        ...getOrderTotals(newOrder.items),
        number: `DF-${String(now.getTime()).slice(-8)}`,
        createdAt: now.toISOString(),
        paymentMethod: 'cash-on-delivery',
      }

      localStorage.setItem(ORDERS_KEY, JSON.stringify([...readOrders(), order]))
      return order
    })
  },

  // Newest first. Guest orders are left out, because they don't belong to an account.
  getByUser(userId: string): Promise<Order[]> {
    return mockRequest(() =>
      readOrders()
        .filter((order) => order.userId === userId)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    )
  },

  // The same answer for a missing order and someone else's order, so the page
  // doesn't reveal which numbers exist. Guest orders have no owner to check.
  getByNumber(number: string, userId: string | null): Promise<Order | null> {
    return mockRequest(() => {
      const order = readOrders().find((item) => item.number === number)
      const isAllowed = order && (order.userId === null || order.userId === userId)

      return isAllowed ? order : null
    })
  },
}
