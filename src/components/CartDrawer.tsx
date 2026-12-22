import { useState } from 'react'
import { m } from 'framer-motion'
import { ShoppingBag, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useDialog } from '../hooks/useDialog'
import { CartItem } from './CartItem'
import { OrderTotals } from './OrderTotals'

interface Props {
  onClose: () => void
  onCheckout: () => void
}

export function CartDrawer({ onClose, onCheckout }: Props) {
  const { lines, unavailableLines, clear } = useCart()
  const [confirmingClear, setConfirmingClear] = useState(false)
  const ref = useDialog(onClose)
  const hasAnything = lines.length + unavailableLines.length > 0

  return (
    <div className="fixed inset-0 z-40">
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-espresso/60"
      />
      <m.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        tabIndex={-1}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-cream !shadow-none !outline-none"
      >
        <header className="flex items-center justify-between border-b border-sand py-3 pr-3 pl-5">
          <h2 id="cart-title" className="text-xl font-extrabold tracking-tight">
            Your cart
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="grid size-11 place-items-center rounded-full transition hover:bg-oat"
          >
            <X aria-hidden />
          </button>
        </header>

        {hasAnything ? (
          <>
            <div className="flex-1 overflow-y-auto overscroll-contain px-5">
              <ul className="divide-y divide-sand">
                {lines.map((l) => (
                  <CartItem key={l.item.id} line={l} />
                ))}
                {unavailableLines.map((l) => (
                  <CartItem key={l.item.id} line={l} unavailable />
                ))}
              </ul>
              <div className="flex min-h-11 items-center justify-end gap-1 pb-4 text-sm font-bold">
                {confirmingClear ? (
                  <>
                    <span className="mr-2">Remove everything?</span>
                    <button
                      type="button"
                      className="min-h-11 rounded-full px-3 text-ember hover:bg-oat"
                      onClick={() => {
                        clear()
                        setConfirmingClear(false)
                      }}
                    >
                      Clear cart
                    </button>
                    <button
                      type="button"
                      className="min-h-11 rounded-full px-3 hover:bg-oat"
                      onClick={() => setConfirmingClear(false)}
                    >
                      Keep
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="min-h-11 rounded-full px-3 text-bark hover:bg-oat"
                    onClick={() => setConfirmingClear(true)}
                  >
                    Clear cart
                  </button>
                )}
              </div>
            </div>
            <footer className="border-t border-sand bg-white px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <OrderTotals />
              <button
                type="button"
                onClick={onCheckout}
                disabled={lines.length === 0}
                className="btn-ember mt-4 w-full disabled:opacity-50"
              >
                Proceed to Order
              </button>
            </footer>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <ShoppingBag className="size-10 text-ember" strokeWidth={1.5} aria-hidden />
            <p className="mt-4 text-xl font-extrabold">Your cart is empty</p>
            <p className="mt-2 text-bark">Add a meal from today's menu to get started.</p>
            <a href="#menu" onClick={onClose} className="btn-ember mt-6">
              Browse today's menu
            </a>
          </div>
        )}
      </m.div>
    </div>
  )
}
