import { Minus, Plus } from 'lucide-react'
import { MAX_QUANTITY, useCart } from '../context/CartContext'
import type { MenuItem } from '../types'

export function QuantityStepper({ item, className = '' }: { item: MenuItem; className?: string }) {
  const { quantityOf, setQuantity } = useCart()
  const quantity = quantityOf(item.id)
  const button =
    'grid size-11 shrink-0 place-items-center rounded-full text-espresso transition hover:bg-sand active:scale-90 disabled:opacity-40'
  return (
    <div className={`flex items-center justify-between rounded-full bg-oat ${className}`}>
      <button
        type="button"
        className={button}
        aria-label={`Remove one ${item.name}`}
        onClick={() => setQuantity(item.id, quantity - 1)}
      >
        <Minus className="size-4.5" aria-hidden />
      </button>
      <span className="min-w-6 text-center font-extrabold tabular-nums" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        className={button}
        aria-label={`Add one more ${item.name}`}
        disabled={quantity >= MAX_QUANTITY}
        onClick={() => setQuantity(item.id, quantity + 1)}
      >
        <Plus className="size-4.5" aria-hidden />
      </button>
    </div>
  )
}
