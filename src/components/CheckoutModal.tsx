import { useState, type FormEvent, type ReactNode } from 'react'
import { m } from 'framer-motion'
import { X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useDialog } from '../hooks/useDialog'
import { formatKsh } from '../lib/format'
import { normaliseKenyanPhone } from '../lib/phone'
import { buildOrderMessage, whatsappLink } from '../lib/whatsapp'
import type { CustomerDetails } from '../types'
import { BrandIcon } from './BrandIcons'
import { DeliveryLocationInput } from './DeliveryLocationInput'
import { OrderTotals } from './OrderTotals'
import { WhatsAppOrderButton } from './WhatsAppOrderButton'

interface Props {
  customer: CustomerDetails
  onCustomerChange: (c: CustomerDetails) => void
  onClose: () => void
  onEditCart: () => void
}

type Errors = Partial<Record<'name' | 'phone' | 'location', string>>

function validate(c: CustomerDetails): Errors {
  const errors: Errors = {}
  if (c.name.trim().length < 2) errors.name = 'Enter your name.'
  if (!normaliseKenyanPhone(c.phone))
    errors.phone = 'Enter a Kenyan phone number, for example 0712 345 678.'
  if (!c.coords && c.location.trim().length < 3)
    errors.location = 'Enter your delivery location or share your GPS location.'
  return errors
}

function openWhatsApp(url: string) {
  const tab = window.open(url, '_blank')
  if (tab) tab.opener = null
  else window.location.href = url // The new tab was blocked, so use this one.
}

export function CheckoutModal({ customer, onCustomerChange, onClose, onEditCart }: Props) {
  const { lines, clear, ...totals } = useCart()
  const [submitted, setSubmitted] = useState(false)
  const [sentUrl, setSentUrl] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const ref = useDialog(onClose)

  const errors = submitted ? validate(customer) : {}
  const update = (patch: Partial<CustomerDetails>) => onCustomerChange({ ...customer, ...patch })

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    const found = validate(customer)
    const first = (['name', 'phone', 'location'] as const).find((k) => found[k])
    if (first) {
      document.getElementById(first)?.focus()
      return
    }
    if (lines.length === 0) return
    const url = whatsappLink(buildOrderMessage(lines, totals, customer))
    setSentUrl(url)
    openWhatsApp(url)
  }

  let title = 'Complete your order'
  let body: ReactNode

  if (done) {
    title = 'Thank you'
    body = (
      <Message
        heading="Your cart is cleared"
        text="We will confirm your order and delivery time in the WhatsApp chat."
      >
        <button type="button" onClick={onClose} className="btn-ember w-full">
          Back to the menu
        </button>
      </Message>
    )
  } else if (sentUrl) {
    title = 'Finish in WhatsApp'
    body = (
      <Message
        heading="Press send in WhatsApp"
        text="Your order is written out in the chat, but it only reaches us once you press send. Your cart is saved here until then."
      >
        <button
          type="button"
          className="btn-ember w-full"
          onClick={() => {
            clear()
            setDone(true)
          }}
        >
          I've sent it, clear my cart
        </button>
        <WhatsAppOrderButton className="w-full" onClick={() => openWhatsApp(sentUrl)}>
          Open WhatsApp again
        </WhatsAppOrderButton>
        <button
          type="button"
          className="btn w-full bg-oat hover:bg-sand"
          onClick={() => setSentUrl(null)}
        >
          Change my order details
        </button>
      </Message>
    )
  } else {
    body = (
      <form noValidate onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
        <div className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-5 py-5">
          <Field
            id="name"
            label="Your name"
            autoComplete="name"
            placeholder="Full name"
            value={customer.name}
            error={errors.name}
            onChange={(name) => update({ name })}
          />
          <Field
            id="phone"
            label="Phone number"
            type="tel"
            autoComplete="tel"
            placeholder="07XX XXX XXX"
            value={customer.phone}
            error={errors.phone}
            onChange={(phone) => update({ phone })}
          />
          <DeliveryLocationInput
            location={customer.location}
            coords={customer.coords}
            error={errors.location}
            onLocationChange={(location) => update({ location })}
            onCoordsChange={(coords) => update({ coords })}
          />
          <div>
            <label htmlFor="instructions" className="mb-1.5 block font-bold">
              Delivery instructions <span className="font-medium text-bark">(optional)</span>
            </label>
            <textarea
              id="instructions"
              rows={2}
              maxLength={300}
              className="field resize-none"
              placeholder="For example, call when you arrive"
              value={customer.instructions}
              onChange={(e) => update({ instructions: e.target.value })}
            />
          </div>

          <section aria-labelledby="summary-title" className="rounded-3xl bg-white p-5 shadow-card">
            <div className="flex items-center justify-between">
              <h3 id="summary-title" className="text-lg font-extrabold">
                Order summary
              </h3>
              <button
                type="button"
                onClick={onEditCart}
                className="-my-2 -mr-2 min-h-11 px-2 text-sm font-bold underline underline-offset-4"
              >
                Edit cart
              </button>
            </div>
            <ul className="mt-3 mb-4 space-y-2 border-b border-sand pb-4 text-sm">
              {lines.map((l) => (
                <li key={l.item.id} className="flex justify-between gap-4">
                  <span>
                    {l.quantity}x {l.item.name}
                  </span>
                  <span className="font-semibold whitespace-nowrap tabular-nums">
                    {formatKsh(l.lineTotal)}
                  </span>
                </li>
              ))}
            </ul>
            <OrderTotals />
          </section>
        </div>

        <footer className="border-t border-sand bg-white px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <button
            type="submit"
            disabled={lines.length === 0}
            className="btn-whatsapp min-h-14 w-full disabled:opacity-50"
          >
            <BrandIcon brand="whatsapp" />
            Order on WhatsApp, {formatKsh(totals.total)}
          </button>
          <p className="mt-2 text-center text-sm text-bark">
            You review and send the message yourself.
          </p>
        </footer>
      </form>
    )
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center sm:items-center sm:p-6">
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
        aria-labelledby="checkout-title"
        tabIndex={-1}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 60 }}
        transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
        className="relative flex max-h-[94dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-[1.75rem] bg-cream !shadow-none !outline-none sm:max-h-[90dvh] sm:rounded-[1.75rem]"
      >
        <header className="flex items-center justify-between border-b border-sand py-3 pr-3 pl-5">
          <h2 id="checkout-title" className="text-xl font-extrabold tracking-tight">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="grid size-11 place-items-center rounded-full transition hover:bg-oat"
          >
            <X aria-hidden />
          </button>
        </header>
        {body}
      </m.div>
    </div>
  )
}

function Message(props: { heading: string; text: string; children: ReactNode }) {
  return (
    <div className="overflow-y-auto px-5 pt-7 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <div role="status">
        <p className="text-2xl font-extrabold tracking-tight">{props.heading}</p>
        <p className="mt-2 leading-relaxed text-bark">{props.text}</p>
      </div>
      <div className="mt-7 space-y-3">{props.children}</div>
    </div>
  )
}

interface FieldProps {
  id: string
  label: string
  value: string
  error?: string
  type?: string
  autoComplete: string
  placeholder: string
  onChange: (v: string) => void
}

function Field({ id, label, error, onChange, ...input }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-bold">
        {label}
      </label>
      <input
        id={id}
        className="field"
        maxLength={80}
        required
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
        {...input}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-ember">
          {error}
        </p>
      )}
    </div>
  )
}
