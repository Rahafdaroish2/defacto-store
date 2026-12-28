import { screen, within } from '@testing-library/react'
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
