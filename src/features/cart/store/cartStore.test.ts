import { describe, expect, it } from 'vitest'
import { createCartItem } from '../../../test/cartItem'
import { useCartStore } from './cartStore'

const { addItem, updateQuantity, removeItem, clearCart } = useCartStore.getState()
const getItems = () => useCartStore.getState().items

describe('cartStore', () => {
  it('merges the same product, color and size', () => {
    addItem(createCartItem({ quantity: 1 }))
    addItem(createCartItem({ quantity: 2 }))

    expect(getItems()).toHaveLength(1)
    expect(getItems()[0]?.quantity).toBe(3)
  })

  it('keeps another size as a separate item', () => {
    addItem(createCartItem({ size: 'M' }))
    addItem(createCartItem({ size: 'L' }))

    expect(getItems().map((item) => item.size)).toEqual(['M', 'L'])
  })

  it('never goes above the stock', () => {
    addItem(createCartItem({ quantity: 4, stock: 5 }))
    addItem(createCartItem({ quantity: 4, stock: 5 }))

    expect(getItems()[0]?.quantity).toBe(5)
  })

  it('ignores a product that is out of stock', () => {
    addItem(createCartItem({ stock: 0 }))

    expect(getItems()).toEqual([])
  })

  it('keeps an updated quantity between 1 and the stock', () => {
    addItem(createCartItem({ stock: 5 }))
    const id = getItems()[0]!.id

    updateQuantity(id, 99)
    expect(getItems()[0]?.quantity).toBe(5)

    updateQuantity(id, 0)
    expect(getItems()[0]?.quantity).toBe(1)
  })

  it('removes one item, or all of them', () => {
    addItem(createCartItem({ size: 'S' }))
    addItem(createCartItem({ size: 'M' }))
    addItem(createCartItem({ size: 'L' }))

    removeItem(getItems()[0]!.id)
    expect(getItems().map((item) => item.size)).toEqual(['M', 'L'])

    clearCart()
    expect(getItems()).toEqual([])
  })
})
