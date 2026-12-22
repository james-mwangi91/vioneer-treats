import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { restaurantConfig as config } from '../config/restaurantConfig'
import { useCart } from '../context/CartContext'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#menu', label: 'Menu' },
  { href: '#about', label: 'About Us' },
  { href: '#contact', label: 'Contact' },
]

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <img src={config.logo} alt="" width={36} height={36} className="size-9" />
      <span className="text-lg font-extrabold tracking-tight">{config.name}</span>
    </span>
  )
}

export function Navbar({ onOpenCart }: { onOpenCart: () => void }) {
  const { count } = useCart()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-30 bg-espresso text-cream">
      <nav aria-label="Main" className="shell flex h-16 items-center justify-between gap-4">
        <a href="#home" aria-label={`${config.name}, home`} className="rounded-lg">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-cream/85 transition hover:bg-cocoa hover:text-cream"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`}
            className="relative grid size-11 place-items-center rounded-full transition hover:bg-cocoa active:scale-95"
          >
            <ShoppingBag className="size-5.5" aria-hidden />
            {count > 0 && (
              <m.span
                key={count}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                className="absolute top-0.5 right-0 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-xs font-extrabold text-espresso"
              >
                {count}
              </m.span>
            )}
          </button>
          <a
            href="#menu"
            className="hidden min-h-11 items-center rounded-full bg-gold px-5 text-sm font-bold whitespace-nowrap text-espresso transition hover:bg-[#ffc557] active:scale-[0.97] min-[400px]:inline-flex"
          >
            Order Now
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-11 place-items-center rounded-full transition hover:bg-cocoa md:hidden"
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-full border-t border-cocoa bg-espresso shadow-lift md:hidden"
          >
            <ul className="shell py-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-2 py-3.5 text-lg font-bold active:bg-cocoa"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 pb-1">
                <a
                  href="#menu"
                  onClick={() => setOpen(false)}
                  className="btn w-full bg-gold text-espresso"
                >
                  Order Now
                </a>
              </li>
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
