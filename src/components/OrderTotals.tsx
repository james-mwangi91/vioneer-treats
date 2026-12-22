import { restaurantConfig as config } from '../config/restaurantConfig'
import { useCart } from '../context/CartContext'
import { formatKsh } from '../lib/format'

export function OrderTotals() {
  const { subtotal, deliveryFee, total } = useCart()
  const { freeAbove } = config.delivery
  return (
    <div>
      <dl className="grid grid-cols-2 gap-y-1.5 tabular-nums [&_dd]:text-right">
        <dt className="text-bark">Subtotal</dt>
        <dd className="font-semibold">{formatKsh(subtotal)}</dd>
        <dt className="text-bark">Delivery fee</dt>
        <dd className="font-semibold">{deliveryFee ? formatKsh(deliveryFee) : 'Free'}</dd>
        <dt className="pt-1.5 text-lg font-extrabold">Total</dt>
        <dd className="pt-1.5 text-lg font-extrabold">{formatKsh(total)}</dd>
      </dl>
      {freeAbove !== null && deliveryFee > 0 && (
        <p className="mt-2 text-sm font-semibold text-leaf">
          Add {formatKsh(freeAbove - subtotal)} more for free delivery.
        </p>
      )}
    </div>
  )
}
