import type { CartItem } from '../../cart/types/cart'
import type { OrderTotals } from '../types/order'

export const SHIPPING_FEE = 5
export const FREE_SHIPPING_FROM = 100

// Adding decimals leaves tiny errors (0.1 + 0.2), which could miss the free shipping limit
const roundPrice = (amount: number) => Math.round(amount * 100) / 100

export function getOrderTotals(items: CartItem[]): OrderTotals {
  const subtotal = roundPrice(items.reduce((sum, item) => sum + item.price * item.quantity, 0))
  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE

  return { subtotal, shipping, total: roundPrice(subtotal + shipping) }
}
