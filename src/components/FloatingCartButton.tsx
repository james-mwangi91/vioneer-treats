import { AnimatePresence, m } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatKsh } from '../lib/format'

export function FloatingCartButton({ onClick }: { onClick: () => void }) {
  const { count, subtotal } = useCart()
  return (
    <AnimatePresence>
      {count > 0 && (
        <m.div
          initial={{ y: 90 }}
          animate={{ y: 0 }}
          exit={{ y: 90 }}
          transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 md:hidden"
        >
          <button
            type="button"
            onClick={onClick}
            className="flex min-h-14 w-full items-center gap-3 rounded-full bg-espresso px-5 font-bold text-cream shadow-lift ring-1 ring-cream/20 active:scale-[0.98]"
          >
            <ShoppingBag className="size-5 text-gold" aria-hidden />
            View cart
            <span className="grid h-6 min-w-6 place-items-center rounded-full bg-gold px-1.5 text-sm font-extrabold text-espresso">
              {count}
            </span>
            <span className="ml-auto">{formatKsh(subtotal)}</span>
          </button>
        </m.div>
      )}
    </AnimatePresence>
  )
}
