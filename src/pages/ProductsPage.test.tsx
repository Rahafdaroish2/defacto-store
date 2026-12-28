import { fireEvent, screen, within } from '@testing-library/react'
import { expect, it } from 'vitest'
import { renderApp } from '../test/renderApp'

it('opens a department from the menu and marks it as the current page', async () => {
  const user = renderApp('/products')
  await user.click(await screen.findByRole('link', { name: 'Kids' }))

  expect(await screen.findByRole('heading', { name: 'Kids' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Kids' })).toHaveAttribute('aria-current', 'page')
  expect(screen.getByRole('link', { name: 'Shop' })).not.toHaveAttribute('aria-current')
})

it('drops the category when the department changes, but keeps the sort', async () => {
  const user = renderApp('/products?department=women&category=dresses&sort=price-low')
  expect(await screen.findByRole('heading', { name: 'Women – Dresses' })).toBeInTheDocument()

  const departments = screen.getByRole('group', { name: 'Departments' })
  await user.click(within(departments).getByRole('button', { name: 'Men' }))

  expect(await screen.findByRole('heading', { name: 'Men' })).toBeInTheDocument()
  expect(screen.getByRole('combobox', { name: 'Sort products' })).toHaveValue('price-low')
})

it('ignores an unknown department in the address bar', async () => {
  renderApp('/products?department=pets')

  expect(await screen.findByRole('heading', { name: 'All Products' })).toBeInTheDocument()
})

it('adapts the filters panel to the department', async () => {
  const user = renderApp('/products?department=perfumes')
  await user.click(await screen.findByRole('button', { name: 'Filters' }))

  expect(screen.getByRole('group', { name: 'Volumes' })).toBeInTheDocument()
  expect(screen.getByRole('checkbox', { name: '50 ml' })).toBeInTheDocument()
  expect(screen.queryByRole('group', { name: 'Colors' })).not.toBeInTheDocument()
})

it('hides sold out products, counts the filter, and clears it', async () => {
  const user = renderApp('/products?department=accessories&category=hats')
  expect(await screen.findByText('Sold Out')).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Filters (1)' }))
  await user.click(screen.getByRole('checkbox', { name: 'In stock' }))
  expect(await screen.findByText('3 products')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Close Filters (2)' })).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Clear Filters' }))
  expect(await screen.findByText('13 products')).toBeInTheDocument()
})

it('never lets the minimum price pass the maximum', async () => {
  const user = renderApp('/products?maxPrice=50')
  await user.click(await screen.findByRole('button', { name: 'Filters (1)' }))

  const slider = screen.getByRole('slider', { name: /Minimum Price/ })
  fireEvent.change(slider, { target: { value: '90' } })
  fireEvent.pointerUp(slider)

  expect(await screen.findByRole('slider', { name: 'Minimum Price: $50' })).toBeInTheDocument()
})
