import { screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { useAuthStore } from '../features/auth/store/authStore'
import type { Order } from '../features/checkout/types/order'
import { createCartItem } from '../test/cartItem'
import { renderApp } from '../test/renderApp'

const createOrder = (changes: Partial<Order>): Order => ({
  number: 'DF-00000001',
  userId: 'u1',
  createdAt: '2026-01-05T10:00:00.000Z',
  paymentMethod: 'cash-on-delivery',
  customer: {
    fullName: 'Test Shopper',
    email: 'shopper@example.com',
    phone: '0791234567',
    city: 'Ramallah',
    address: 'Main street 5',
    notes: '',
  },
  items: [createCartItem({ quantity: 2 })],
  subtotal: 40,
  shipping: 5,
  total: 45,
  ...changes,
})

const saveOrders = (orders: Order[]) =>
  localStorage.setItem('defacto-orders', JSON.stringify(orders))

const logIn = () =>
  useAuthStore.getState().setUser({ id: 'u1', name: 'Test Shopper', email: 'shopper@example.com' })

it('asks guests to log in', async () => {
  renderApp('/orders')

  expect(await screen.findByRole('heading', { name: 'Log In' })).toBeInTheDocument()
})

it('opens from the account page, and explains an empty list', async () => {
  logIn()
  const user = renderApp('/account')
  await user.click(await screen.findByRole('link', { name: 'My Orders' }))

  expect(await screen.findByText(/haven't placed any orders/)).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Start Shopping' })).toBeInTheDocument()
})

it('lists the newest order first, and opens it without thanking again', async () => {
  logIn()
  saveOrders([
    createOrder({}),
    createOrder({ number: 'DF-00000002', createdAt: '2026-02-05T10:00:00.000Z' }),
    createOrder({ number: 'DF-00000003', userId: 'someone-else' }),
  ])
  const user = renderApp('/orders')

  const links = await screen.findAllByRole('link', { name: /Order number/ })
  expect(links.map((link) => link.textContent)).toEqual([
    'Order number DF-00000002',
    'Order number DF-00000001',
  ])
  expect(screen.getAllByText('2 items')).toHaveLength(2)

  await user.click(links[0])
  expect(await screen.findByRole('heading', { name: 'Order Details' })).toBeInTheDocument()

  await user.click(screen.getByRole('link', { name: 'My Orders' }))
  expect(await screen.findAllByRole('article')).toHaveLength(2)
})
