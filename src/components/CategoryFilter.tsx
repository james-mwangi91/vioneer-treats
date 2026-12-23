import type { Category } from '../types'

export const categories: Category[] = ['Main dishes', 'Accompaniments', 'Snacks']

export type Filter = 'Full menu' | Category

const filters: Filter[] = ['Full menu', ...categories]

export function CategoryFilter({
  value,
  onChange,
}: {
  value: Filter
  onChange: (f: Filter) => void
}) {
  return (
    <div
      role="group"
      aria-label="Filter menu"
      className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-1"
    >
      {filters.map((f) => (
        <button
          key={f}
          type="button"
          aria-pressed={f === value}
          onClick={() => onChange(f)}
          className={`min-h-11 shrink-0 rounded-full px-5 text-sm font-bold transition active:scale-[0.97] ${
            f === value ? 'bg-espresso text-cream' : 'bg-oat text-cocoa hover:bg-sand'
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  )
}
