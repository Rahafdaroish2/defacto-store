import { screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { useCartStore } from '../features/cart/store/cartStore'
import { createCartItem } from '../test/cartItem'
import { renderApp } from '../test/renderApp'

it('updates the count and the total with the quantity', async () => {
  useCartStore.getState().addItem(createCartItem({ price: 20 }))
  const user = renderApp('/cart')
  expect(await screen.findByText('1 item in your cart')).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Increase quantity of Test Shirt' }))

  expect(screen.getByText('2 items in your cart')).toBeInTheDocument()
  // The item, the subtotal and the total
  expect(screen.getAllByText('$40.00')).toHaveLength(3)
})

it('switches to Arabic: text, plural, direction and saved language', async () => {
  useCartStore.getState().addItem(createCartItem({ quantity: 2 }))
  const user = renderApp('/cart')

  await user.click(screen.getByRole('button', { name: 'التبديل إلى العربية' }))

  expect(await screen.findByRole('heading', { name: 'سلة التسوق' })).toBeInTheDocument()
  expect(screen.getByText('قطعتان في سلتك')).toBeInTheDocument()
  expect(document.documentElement).toHaveAttribute('dir', 'rtl')
  expect(localStorage.getItem('defacto-language')).toBe('ar')
})
