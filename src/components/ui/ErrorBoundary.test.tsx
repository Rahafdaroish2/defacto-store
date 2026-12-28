import { render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import ErrorBoundary from './ErrorBoundary'

const BrokenPage = () => {
  throw new Error('Failed to fetch dynamically imported module')
}

it('shows a message with a retry button instead of an empty screen', () => {
  // React also logs the error, which is expected here
  vi.spyOn(console, 'error').mockImplementation(() => {})

  render(
    <ErrorBoundary>
      <BrokenPage />
    </ErrorBoundary>,
  )

  expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong')
  expect(screen.getByRole('button', { name: 'Try Again' })).toBeInTheDocument()
})
