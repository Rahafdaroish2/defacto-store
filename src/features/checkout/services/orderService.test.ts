import { describe, expect, it } from 'vitest'
import { createCartItem } from '../../../test/cartItem'
import { orderService } from './orderService'

const customer = {
  fullName: 'Test Shopper',
  email: 'shopper@example.com',
  phone: '0791234567',
  city: 'Ramallah',
  address: 'Main street 5',
  notes: '',
}

const createOrder = (userId: string | null) =>
  orderService.create({ userId, customer, items: [createCartItem({ price: 20, quantity: 2 })] })

describe('orderService', () => {
  it('calculates the totals itself', async () => {
    expect(await createOrder(null)).toMatchObject({ subtotal: 40, shipping: 5, total: 45 })
  })

  it('shows an account order only to its owner', async () => {
    const { number } = await createOrder('owner')

    expect(await orderService.getByNumber(number, 'owner')).toMatchObject({ number })
    expect(await orderService.getByNumber(number, 'someone-else')).toBeNull()
    expect(await orderService.getByNumber(number, null)).toBeNull()
  })

  it('lists only the orders of the account', async () => {
    const { number } = await createOrder('owner')
    await createOrder('someone-else')
    await createOrder(null)

    expect((await orderService.getByUser('owner')).map((order) => order.number)).toEqual([number])
  })

  it('finds guest orders, and returns null for unknown numbers', async () => {
    const { number } = await createOrder(null)

    expect(await orderService.getByNumber(number, null)).toMatchObject({ number })
    expect(await orderService.getByNumber('DF-00000000', null)).toBeNull()
  })
})
