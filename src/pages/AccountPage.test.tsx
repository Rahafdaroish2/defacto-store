import { screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { useAuthStore } from '../features/auth/store/authStore'
import { useCartStore } from '../features/cart/store/cartStore'
import { useCheckoutDraftStore } from '../features/checkout/store/checkoutDraftStore'
import { createCartItem } from '../test/cartItem'
import { renderApp } from '../test/renderApp'

const testUser = { id: 'u1', name: 'Test Shopper', email: 'shopper@example.com' }

const draft = {
  fullName: 'Test Shopper',
  email: 'shopper@example.com',
  phone: '0791234567',
  city: 'Ramallah',
  address: 'Main street 5',
  notes: '',
}

it('sends guests to login, and back to their account after registering', async () => {
  const user = renderApp('/account')
  expect(await screen.findByRole('heading', { name: 'Log In' })).toBeInTheDocument()

  await user.click(screen.getByRole('link', { name: 'Create one' }))
  await user.type(await screen.findByLabelText('Full Name'), 'Test Shopper')
  await user.type(screen.getByLabelText('Email'), 'shopper@example.com')
  await user.type(screen.getByLabelText('Password'), 'demo-pass-1')
  await user.type(screen.getByLabelText('Confirm Password'), 'demo-pass-1')
  await user.click(screen.getByRole('button', { name: 'Create Account' }))

  expect(await screen.findByRole('heading', { name: 'Hello, Test Shopper' })).toBeInTheDocument()
})

it('explains a short password and a wrong confirmation', async () => {
  const user = renderApp('/register')

  await user.type(await screen.findByLabelText('Password'), 'short')
  await user.type(screen.getByLabelText('Confirm Password'), 'other')
  await user.click(screen.getByRole('button', { name: 'Create Account' }))

  expect(screen.getByText('Use at least 8 characters.')).toBeInTheDocument()
  expect(screen.getByText('The two passwords do not match.')).toBeInTheDocument()
})

it('keeps signed-in users away from the login page', async () => {
  useAuthStore.getState().setUser(testUser)
  renderApp('/login')

  expect(await screen.findByRole('heading', { name: 'Hello, Test Shopper' })).toBeInTheDocument()
})

it('logs out without emptying the cart, but forgets the delivery details', async () => {
  useAuthStore.getState().setUser(testUser)
  useCartStore.getState().addItem(createCartItem())
  useCheckoutDraftStore.getState().saveDraft(draft)
  const user = renderApp('/account')

  await user.click(await screen.findByRole('button', { name: 'Log Out' }))

  expect(await screen.findByRole('heading', { name: 'Log In' })).toBeInTheDocument()
  expect(useCartStore.getState().items).toHaveLength(1)
  expect(useCheckoutDraftStore.getState().draft).toBeNull()
})
