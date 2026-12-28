import type { CartItem } from '../../cart/types/cart'
import type { CheckoutValues } from '../schemas/checkoutSchema'

export interface OrderTotals {
  subtotal: number
  shipping: number
  total: number
}

export interface NewOrder {
  // null for guests
  userId: string | null
  customer: CheckoutValues
  items: CartItem[]
}

export interface Order extends NewOrder, OrderTotals {
  number: string
  createdAt: string
  paymentMethod: 'cash-on-delivery'
}
