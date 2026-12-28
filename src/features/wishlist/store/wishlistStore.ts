import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { WishlistState } from '../types/wishlist'

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set) => ({
      productIds: [],

      toggleWishlist: (productId) => {
        set((state) => ({
          productIds: state.productIds.includes(productId)
            ? state.productIds.filter((id) => id !== productId)
            : [...state.productIds, productId],
        }))
      },

      removeFromWishlist: (productId) => {
        set((state) => ({
          productIds: state.productIds.filter((id) => id !== productId),
        }))
      },

      clearWishlist: () => {
        set({ productIds: [] })
      },
    }),
    {
      name: 'defacto-wishlist',
      storage: createJSONStorage(() => localStorage),
    },
  ),
)
