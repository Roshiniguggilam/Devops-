import { create } from 'zustand'

interface CartItemState {
  id: string
  name: string
  price: number
  imageUrl?: string
  restaurantId: string
  quantity: number
}

interface CartState {
  isOpen: boolean
  items: Record<string, CartItemState>
  open: () => void
  close: () => void
  toggle: () => void
  addItem: (item: Omit<CartItemState, 'quantity'>, qty?: number) => void
  removeItem: (id: string) => void
  increase: (id: string) => void
  decrease: (id: string) => void
  clear: () => void
}

export const useCartStore = create<CartState>((set) => ({
  isOpen: false,
  items: {},
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  toggle: () => set((s) => ({ isOpen: !s.isOpen })),
  addItem: (item, qty = 1) =>
    set((state) => {
      const existing = state.items[item.id]
      const nextQty = (existing?.quantity ?? 0) + qty
      return {
        items: {
          ...state.items,
          [item.id]: { ...item, quantity: nextQty },
        },
      }
    }),
  removeItem: (id) =>
    set((state) => {
      const { [id]: _, ...rest } = state.items
      return { items: rest }
    }),
  increase: (id) =>
    set((state) => ({
      items: {
        ...state.items,
        [id]: { ...state.items[id], quantity: (state.items[id]?.quantity ?? 0) + 1 },
      },
    })),
  decrease: (id) =>
    set((state) => {
      const current = state.items[id]
      if (!current) return {}
      const q = current.quantity - 1
      if (q <= 0) {
        const { [id]: _, ...rest } = state.items
        return { items: rest }
      }
      return {
        items: {
          ...state.items,
          [id]: { ...current, quantity: q },
        },
      }
    }),
  clear: () => set({ items: {} }),
}))