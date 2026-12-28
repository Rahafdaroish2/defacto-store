import { describe, expect, it } from 'vitest'
import { createCartItem } from '../../../test/cartItem'
import { getOrderTotals } from './orderTotals'

describe('getOrderTotals', () => {
  it('charges shipping just below the free shipping limit', () => {
    const items = [createCartItem({ price: 33.33, quantity: 3 })]

    expect(getOrderTotals(items)).toEqual({ subtotal: 99.99, shipping: 5, total: 104.99 })
  })

  it('makes shipping free from exactly $100', () => {
    const items = [createCartItem({ price: 50, quantity: 2 })]

    expect(getOrderTotals(items)).toEqual({ subtotal: 100, shipping: 0, total: 100 })
  })

  it('removes the small errors of decimal sums', () => {
    const items = [createCartItem({ price: 0.1 }), createCartItem({ price: 0.2 })]

    // 0.1 + 0.2 is 0.30000000000000004 in JavaScript
    expect(getOrderTotals(items).subtotal).toBe(0.3)
  })
})
