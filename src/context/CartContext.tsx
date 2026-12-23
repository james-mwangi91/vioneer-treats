import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { restaurantConfig as config } from '../config/restaurantConfig'
import { isAvailable } from '../lib/availability'
import type { CartLine } from '../types'

const STORAGE_KEY = 'vioneer-treats-cart'
export const MAX_QUANTITY = 50

/** Meal id to quantity. Prices always come from the config, never from storage. */
type Quantities = Record<string, number>

interface CartValue {
  lines: CartLine[]
  /** Meals saved in the cart that can no longer be ordered today. */
  unavailableLines: CartLine[]
  count: number
  subtotal: number
  deliveryFee: number
  total: number
  quantityOf: (id: string) => number
  add: (id: string) => void
  setQuantity: (id: string, quantity: number) => void
  remove: (id: string) => void
  clear: () => void
}

const CartContext = createContext<CartValue | null>(null)

function load(): Quantities {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    if (!saved || typeof saved !== 'object') return {}
    return Object.fromEntries(
      Object.entries(saved).filter(
        ([id, q]) =>
          config.menu.some((m) => m.id === id) &&
          Number.isInteger(q) &&
          q > 0 &&
          q <= MAX_QUANTITY,
      ),
    )
  } catch {
    return {}
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [quantities, setQuantities] = useState<Quantities>(load)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities))
    } catch {
      // Storage can be blocked or full. The cart still works until the page closes.
    }
  }, [quantities])

  // Keep several open tabs in step.
  useEffect(() => {
    const sync = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setQuantities(load())
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  const setQuantity = useCallback((id: string, quantity: number) => {
    setQuantities((prev) => {
      const next = { ...prev }
      if (quantity <= 0) delete next[id]
      else next[id] = Math.min(quantity, MAX_QUANTITY)
      return next
    })
  }, [])

  const add = useCallback((id: string) => {
    const item = config.menu.find((m) => m.id === id)
    if (!item || !isAvailable(item)) return
    setQuantities((prev) => ({ ...prev, [id]: Math.min((prev[id] ?? 0) + 1, MAX_QUANTITY) }))
  }, [])

  const remove = useCallback((id: string) => setQuantity(id, 0), [setQuantity])
  const clear = useCallback(() => setQuantities({}), [])

  const value = useMemo<CartValue>(() => {
    const all = Object.entries(quantities).flatMap(([id, quantity]) => {
      const item = config.menu.find((m) => m.id === id)
      return item ? [{ item, quantity, lineTotal: (item.price ?? 0) * quantity }] : []
    })
    const lines = all.filter((l) => isAvailable(l.item))
    const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0)
    const { fee, freeAbove } = config.delivery
    const deliveryFee =
      lines.length === 0 || (freeAbove !== null && subtotal >= freeAbove) ? 0 : fee
    return {
      lines,
      unavailableLines: all.filter((l) => !isAvailable(l.item)),
      count: lines.reduce((sum, l) => sum + l.quantity, 0),
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      quantityOf: (id) => quantities[id] ?? 0,
      add,
      setQuantity,
      remove,
      clear,
    }
  }, [quantities, add, setQuantity, remove, clear])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('useCart must be used inside CartProvider')
  return cart
}
