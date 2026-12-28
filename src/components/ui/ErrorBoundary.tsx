import { Component } from 'react'
import type { ReactNode } from 'react'
import ErrorMessage from './ErrorMessage'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

// Without it, a page that fails to download or render leaves an empty screen.
// React has no Hook for this, so it has to be a class.
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  override render() {
    // lazy() remembers a failed download, so only a reload can try again
    return this.state.hasError ? (
      <ErrorMessage onRetry={() => window.location.reload()} />
    ) : (
      this.props.children
    )
  }
}

export default ErrorBoundary
