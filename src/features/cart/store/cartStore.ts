
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { CartItem } from '../types/cart'

interface CartState {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'id'>) => void
  updateQuantity: (id: string, quantity: number) => void
  removeItem: (id: string) => void
  clearCart: () => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      addItem: (newItem) => {
        set((state) => {
          if (newItem.stock <= 0 || newItem.quantity <= 0) {
            return state
          }

          const existingItem = state.items.find(
            (item) =>
              item.productId === newItem.productId &&
              item.colorId === newItem.colorId &&
              item.size === newItem.size,
          )

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.id === existingItem.id
                  ? {
                      ...item,
                      quantity: Math.min(
                        item.quantity + newItem.quantity,
                        item.stock,
                      ),
                    }
                  : item,
              ),
            }
          }

          return {
            items: [
              ...state.items,
              {
                ...newItem,
                id: `${newItem.productId}-${newItem.colorId}-${newItem.size}`,
                quantity: Math.min(newItem.quantity, newItem.stock),
              },
            ],
          }
        })
      },

      updateQuantity: (id, quantity) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id
              ? {
                  ...item,
                  quantity: Math.min(
                    Math.max(quantity, 1),
                    item.stock,
                  ),
                }
              : item,
          ),
        }))
      },

      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        }))
      },

      clearCart: () => {
        set({ items: [] })
      },
    }),
    {
      name: 'defacto-cart',
      storage: createJSONStorage(() => localStorage),
    },
  ),
)
