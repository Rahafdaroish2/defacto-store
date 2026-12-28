import { create } from 'zustand'
import type { CheckoutValues } from '../schemas/checkoutSchema'

interface CheckoutDraftState {
  draft: CheckoutValues | null
  saveDraft: (draft: CheckoutValues) => void
  clearDraft: () => void
}

// Keeps the unsent form while the user visits another page, such as login.
// Not persisted on purpose: an address shouldn't stay on a shared computer.
export const useCheckoutDraftStore = create<CheckoutDraftState>()((set) => ({
  draft: null,
  saveDraft: (draft) => set({ draft }),
  clearDraft: () => set({ draft: null }),
}))
