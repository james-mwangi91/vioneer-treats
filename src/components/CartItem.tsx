import { Trash2 } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { unavailableReason } from '../lib/availability'
import { formatKsh } from '../lib/format'
import type { CartLine } from '../types'
import { QuantityStepper } from './QuantityStepper'

export function CartItem({ line, unavailable = false }: { line: CartLine; unavailable?: boolean }) {
  const { remove } = useCart()
  const { item, lineTotal } = line
  return (
    <li className="flex gap-3 py-4">
      <img
        src={item.image}
        alt=""
        width={80}
        height={80}
        className={`size-20 shrink-0 rounded-2xl object-cover ${unavailable ? 'opacity-60 grayscale' : ''}`}
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="leading-snug font-bold">{item.name}</h3>
            <p className="mt-0.5 text-sm text-bark">
              {unavailable
                ? `${unavailableReason(item)}. Not included in your order.`
                : `${formatKsh(item.price ?? 0)} each`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => remove(item.id)}
            aria-label={`Remove ${item.name} from cart`}
            className="-mt-2 -mr-2 grid size-11 shrink-0 place-items-center rounded-full text-bark transition hover:bg-oat hover:text-ember"
          >
            <Trash2 className="size-4.5" aria-hidden />
          </button>
        </div>
        {!unavailable && (
          <div className="mt-2 flex items-center justify-between gap-2">
            <QuantityStepper item={item} className="w-28 sm:w-32" />
            <span className="font-extrabold whitespace-nowrap tabular-nums">{formatKsh(lineTotal)}</span>
          </div>
        )}
      </div>
    </li>
  )
}
