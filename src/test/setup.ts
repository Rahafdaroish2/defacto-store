import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'
import i18n from '../app/i18n'
import { useAuthStore } from '../features/auth/store/authStore'
import { useCartStore } from '../features/cart/store/cartStore'
import { useCheckoutDraftStore } from '../features/checkout/store/checkoutDraftStore'
import { useWishlistStore } from '../features/wishlist/store/wishlistStore'

// Same behaviour without the 500 ms wait
vi.mock('../services/mockRequest', () => ({
  mockRequest: async (getData: () => unknown) => getData(),
}))

// jsdom doesn't implement scrolling
window.scrollTo = vi.fn()

// Every test starts as a new visitor, so the order of the tests can't matter
beforeEach(async () => {
  useAuthStore.setState(useAuthStore.getInitialState(), true)
  useCartStore.setState(useCartStore.getInitialState(), true)
  useCheckoutDraftStore.setState(useCheckoutDraftStore.getInitialState(), true)
  useWishlistStore.setState(useWishlistStore.getInitialState(), true)
  await i18n.changeLanguage('en')
  localStorage.clear()
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
