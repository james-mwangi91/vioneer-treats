import { Search, X } from 'lucide-react'

export function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="relative w-full lg:w-80">
      <Search
        className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-bark"
        aria-hidden
      />
      <input
        type="text"
        inputMode="search"
        enterKeyHint="search"
        aria-label="Search the menu by name"
        placeholder="Search the menu"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="field rounded-full px-12"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute top-1/2 right-1 grid size-11 -translate-y-1/2 place-items-center rounded-full text-bark hover:text-espresso"
        >
          <X className="size-5" aria-hidden />
        </button>
      )}
    </div>
  )
}
