import { screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { renderApp } from '../test/renderApp'

const PRODUCT_PATH = '/products/classic-cotton-t-shirt'

it('confirms each addition with the quantity in the cart', async () => {
  const user = renderApp(PRODUCT_PATH)
  const addButton = await screen.findByRole('button', { name: 'Add to Cart' })

  await user.click(addButton)
  expect(screen.getByRole('status')).toHaveTextContent('Added. Quantity in your cart: 1')

  await user.click(addButton)
  expect(screen.getByRole('status')).toHaveTextContent('Added. Quantity in your cart: 2')
  expect(screen.getByRole('link', { name: 'Shopping Cart: 2' })).toBeInTheDocument()
})

it('does not say "Added" when the cart already has all the stock', async () => {
  const user = renderApp(PRODUCT_PATH)
  const addButton = await screen.findByRole('button', { name: 'Add to Cart' })
  const increaseButton = screen.getByRole('button', { name: 'Increase quantity' })

  while (!increaseButton.hasAttribute('disabled')) {
    await user.click(increaseButton)
  }
  await user.click(addButton)
  await user.click(addButton)

  expect(screen.getByRole('status')).toHaveTextContent('Your cart already has everything in stock')
})

it('adds a product without colors, and the cart shows its volume', async () => {
  const user = renderApp('/products/rose-veil-50ml')
  await user.click(await screen.findByRole('button', { name: 'Add to Cart' }))
  expect(screen.queryByText('Select Color')).not.toBeInTheDocument()

  await user.click(screen.getByRole('link', { name: 'View Cart' }))

  expect(await screen.findByText(/^Volume: .*50 ml/)).toBeInTheDocument()
  expect(screen.queryByText(/^Color:/)).not.toBeInTheDocument()
})

it('explains that a product does not exist', async () => {
  renderApp('/products/unknown')

  expect(await screen.findByRole('heading', { name: 'Product Not Found' })).toBeInTheDocument()
})
