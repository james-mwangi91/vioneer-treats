import { m } from 'framer-motion'
import { useCart } from '../context/CartContext'
import { isAvailable, unavailableReason } from '../lib/availability'
import { formatKsh } from '../lib/format'
import type { MenuItem } from '../types'
import { QuantityStepper } from './QuantityStepper'

export function MenuCard({ item }: { item: MenuItem }) {
  const { add, quantityOf } = useCart()
  const available = isAvailable(item)

  return (
    <m.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -30px' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-card transition-shadow duration-300 hover:shadow-lift"
    >
      <div className="relative overflow-hidden bg-oat">
        <img
          src={item.image}
          alt={item.name}
          width={720}
          height={540}
          loading="lazy"
          decoding="async"
          className={`aspect-square w-full object-cover transition duration-500 sm:aspect-[4/3] ${
            available || item.price === null ? 'group-hover:scale-[1.04]' : 'opacity-60 grayscale'
          }`}
        />
        {item.badge && available && (
          <span className="absolute top-2.5 left-2.5 rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-espresso">
            {item.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <h4 className="text-[0.95rem] leading-snug font-extrabold tracking-tight sm:text-lg">
          {item.name}
        </h4>
        <p className="mt-1 text-[0.8125rem] leading-snug text-bark sm:text-sm sm:leading-relaxed">
          {item.description}
        </p>

        {item.price !== null && (
          <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 pt-3">
            <span className="font-extrabold whitespace-nowrap sm:text-lg">
              {formatKsh(item.price)}
            </span>
            <span
              className={`flex items-center gap-1.5 text-xs font-bold ${available ? 'text-leaf' : 'text-bark'}`}
            >
              <span
                aria-hidden
                className={`size-1.5 rounded-full ${available ? 'bg-leaf' : 'bg-bark'}`}
              />
              {available ? 'Available' : 'Unavailable'}
            </span>
          </div>
        )}

        <div className={item.price === null ? 'mt-auto pt-3' : 'mt-3'}>
          {!available ? (
            <button
              type="button"
              disabled
              className="min-h-11 w-full rounded-full bg-oat px-2 text-sm font-bold text-bark"
            >
              {unavailableReason(item)}
            </button>
          ) : quantityOf(item.id) > 0 ? (
            <QuantityStepper item={item} />
          ) : (
            <button
              type="button"
              onClick={() => add(item.id)}
              aria-label={`Add ${item.name} to cart`}
              className="min-h-11 w-full rounded-full bg-ember px-3 text-sm font-bold text-white transition hover:bg-ember-dark active:scale-[0.97]"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </m.li>
  )
}
