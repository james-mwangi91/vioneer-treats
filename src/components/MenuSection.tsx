import { useMemo, useState } from 'react'
import { restaurantConfig as config } from '../config/restaurantConfig'
import { isAvailable, nairobiDayName } from '../lib/availability'
import { CategoryFilter, categories, type Filter } from './CategoryFilter'
import { MenuCard } from './MenuCard'
import { SearchBar } from './SearchBar'

export function MenuSection() {
  const [filter, setFilter] = useState<Filter>('Full menu')
  const [query, setQuery] = useState('')

  const meals = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    return config.menu
      .filter((item) => filter === 'Full menu' || item.categories.includes(filter))
      .filter((item) => words.every((w) => item.name.toLowerCase().includes(w)))
      .sort((a, b) => Number(isAvailable(b)) - Number(isAvailable(a)))
  }, [filter, query])

  const reset = () => {
    setFilter('Full menu')
    setQuery('')
  }

  return (
    <section id="menu" className="shell py-14 sm:py-20" aria-labelledby="menu-heading">
      <h2
        id="menu-heading"
        className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl"
      >
        {nairobiDayName()}'s menu
      </h2>
      <p className="mt-3 max-w-xl text-bark sm:text-lg">
        Pick a main dish, add accompaniments, or grab a snack. Then send your order on WhatsApp.
      </p>

      <div className="mt-7 flex flex-col gap-4 lg:flex-row-reverse lg:items-center lg:justify-between">
        <SearchBar value={query} onChange={setQuery} />
        <CategoryFilter value={filter} onChange={setFilter} />
      </div>

      <p role="status" className="mt-5 text-sm font-semibold text-bark">
        {meals.length} {meals.length === 1 ? 'item' : 'items'}
      </p>

      {meals.length > 0 ? (
        categories.map((category) => {
          const items = meals.filter((item) => item.categories.includes(category))
          if (items.length === 0 || (filter !== 'Full menu' && filter !== category)) return null
          return (
            <section key={category} aria-label={category} className="mt-4 mb-10 last:mb-0">
              <h3 className="mb-4 text-2xl font-extrabold tracking-tight sm:text-3xl">{category}</h3>
              <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
                {items.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </ul>
            </section>
          )
        })
      ) : (
        <div className="mt-3 rounded-3xl bg-oat px-6 py-14 text-center">
          <p className="text-xl font-extrabold">Nothing matches your search</p>
          <p className="mt-2 text-bark">Try another name, or go back to the full menu.</p>
          <button type="button" onClick={reset} className="btn-ember mt-6">
            Show full menu
          </button>
        </div>
      )}
    </section>
  )
}
