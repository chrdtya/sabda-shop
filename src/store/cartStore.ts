import { create } from 'zustand'
import { persist, createJSONStorage, type StateStorage } from 'zustand/middleware'

export interface CartLine {
  key: string; productId: string; slug: string; name: string; variant: string; price: number; quantity: number
}

const memory = new Map<string, string>()
const safeStorage: StateStorage = {
  getItem: (k) => { try { return localStorage.getItem(k) } catch { return memory.get(k) ?? null } },
  setItem: (k, v) => { try { localStorage.setItem(k, v) } catch { memory.set(k, v) } },
  removeItem: (k) => { try { localStorage.removeItem(k) } catch { memory.delete(k) } },
}

interface CartState {
  lines: CartLine[]; isOpen: boolean; wishlist: string[]
  add: (l: Omit<CartLine, 'key' | 'quantity'>, qty?: number) => void
  setQty: (key: string, qty: number) => void
  remove: (key: string) => void
  clear: () => void
  open: () => void; close: () => void
  toggleWish: (id: string) => void
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [], isOpen: false, wishlist: [],
      add: (l, qty = 1) => set((s) => {
        const key = `${l.productId}::${l.variant}`
        const found = s.lines.find((x) => x.key === key)
        const lines = found
          ? s.lines.map((x) => (x.key === key ? { ...x, quantity: Math.min(99, x.quantity + qty) } : x))
          : [...s.lines, { ...l, key, quantity: qty }]
        return { lines }
      }),
      setQty: (key, qty) => set((s) => ({
        lines: qty <= 0 ? s.lines.filter((x) => x.key !== key) : s.lines.map((x) => (x.key === key ? { ...x, quantity: Math.min(99, qty) } : x)),
      })),
      remove: (key) => set((s) => ({ lines: s.lines.filter((x) => x.key !== key) })),
      clear: () => set({ lines: [] }),
      open: () => set({ isOpen: true }), close: () => set({ isOpen: false }),
      toggleWish: (id) => set((s) => ({ wishlist: s.wishlist.includes(id) ? s.wishlist.filter((w) => w !== id) : [...s.wishlist, id] })),
    }),
    { name: 'sabda-cart', storage: createJSONStorage(() => safeStorage), partialize: (s) => ({ lines: s.lines, wishlist: s.wishlist }) },
  ),
)

export const cartCount = (lines: CartLine[]) => lines.reduce((s, l) => s + l.quantity, 0)
export const cartSubtotal = (lines: CartLine[]) => lines.reduce((s, l) => s + l.price * l.quantity, 0)
