import { act, screen, within } from '@testing-library/react'
import type { UserEvent } from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { useAuthStore } from '../features/auth/store/authStore'
import { useCartStore } from '../features/cart/store/cartStore'
import { orderService } from '../features/checkout/services/orderService'
import { useCheckoutDraftStore } from '../features/checkout/store/checkoutDraftStore'
import { createCartItem } from '../test/cartItem'
import { renderApp } from '../test/renderApp'

const testUser = { id: 'u1', name: 'Test Shopper', email: 'shopper@example.com' }

const fillForm = async (user: UserEvent) => {
  await user.type(await screen.findByLabelText('Full Name'), 'Test Shopper')
  await user.type(screen.getByLabelText('Email'), 'shopper@example.com')
  await user.type(screen.getByLabelText('Phone Number'), '0791234567')
  await user.type(screen.getByLabelText('City'), 'Ramallah')
  await user.type(screen.getByLabelText('Street and Building'), 'Main street 5')
}

const getOrderButton = () => screen.getByRole('button', { name: /Place Order/ })

describe('CheckoutPage', () => {
  it('sends visitors with an empty cart back to the cart', async () => {
    renderApp('/checkout')

    expect(await screen.findByText('Your cart is currently empty.')).toBeInTheDocument()
  })

  it('shows the errors, focuses the first field, and sends nothing', async () => {
    const create = vi.spyOn(orderService, 'create')
    useCartStore.getState().addItem(createCartItem())
    const user = renderApp('/checkout')

    await user.click(await screen.findByRole('button', { name: /Place Order/ }))

    expect(await screen.findByText('Enter your full name.')).toBeInTheDocument()
    expect(screen.getByText('Enter your city.')).toBeInTheDocument()
    expect(screen.getByLabelText('Full Name')).toHaveFocus()
    expect(create).not.toHaveBeenCalled()
  })

  // This bug really happened in T25
  it('creates one order for a fast double click, then empties the cart', async () => {
    const create = vi.spyOn(orderService, 'create')
    useCartStore.getState().addItem(createCartItem())
    const user = renderApp('/checkout')
    await fillForm(user)

    // Two clicks before React can disable the button
    const button = getOrderButton()
    button.click()
    button.click()

    expect(
      await screen.findByRole('heading', { name: 'Thank you, we received your order' }),
    ).toBeInTheDocument()
    expect(create).toHaveBeenCalledTimes(1)
    expect(useCartStore.getState().items).toEqual([])
  })

  it('keeps the cart and the details when the order fails, so the user can retry', async () => {
    vi.spyOn(orderService, 'create').mockRejectedValueOnce(new Error('Simulated API error'))
    useCartStore.getState().addItem(createCartItem())
    const user = renderApp('/checkout')
    await fillForm(user)

    await user.click(getOrderButton())

    expect(await screen.findByRole('alert')).toHaveTextContent("We couldn't place your order")
    expect(screen.getByLabelText('City')).toHaveValue('Ramallah')
    expect(useCartStore.getState().items).toHaveLength(1)

    await user.click(getOrderButton())
    expect(await screen.findByText('Order number')).toBeInTheDocument()
  })

  it('keeps the typed details while the user logs in, and fills the empty ones', async () => {
    useCartStore.getState().addItem(createCartItem())
    const user = renderApp('/checkout')
    await user.type(await screen.findByLabelText('City'), 'Ramallah')

    await user.click(within(screen.getByRole('main')).getByRole('link', { name: 'Log In' }))
    await screen.findByRole('heading', { name: 'Log In' })
    act(() => useAuthStore.getState().setUser(testUser))

    expect(await screen.findByLabelText('City')).toHaveValue('Ramallah')
    expect(screen.getByLabelText('Full Name')).toHaveValue('Test Shopper')
  })

  it('forgets the details after an order', async () => {
    useCartStore.getState().addItem(createCartItem())
    const user = renderApp('/checkout')
    await fillForm(user)
    expect(useCheckoutDraftStore.getState().draft?.city).toBe('Ramallah')

    await user.click(getOrderButton())

    expect(await screen.findByText('Order number')).toBeInTheDocument()
    expect(useCheckoutDraftStore.getState().draft).toBeNull()
  })
})
