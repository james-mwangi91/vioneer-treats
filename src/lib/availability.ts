import type { Day, MenuItem } from '../types'

const DAYS: Day[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const DAY_NAMES: Record<Day, string> = {
  Sun: 'Sunday',
  Mon: 'Monday',
  Tue: 'Tuesday',
  Wed: 'Wednesday',
  Thu: 'Thursday',
  Fri: 'Friday',
  Sat: 'Saturday',
}

/** The day in Kenya (UTC+3, no daylight saving), wherever the browser is. */
export const nairobiDay = (now = new Date()): Day =>
  DAYS[new Date(now.getTime() + 3 * 60 * 60 * 1000).getUTCDay()]

export const nairobiDayName = (now = new Date()) => DAY_NAMES[nairobiDay(now)]

export const isAvailable = (item: MenuItem, now = new Date()) =>
  item.price !== null && item.available && (!item.days || item.days.includes(nairobiDay(now)))

/** Explains why a meal cannot be ordered, for example "Served Fri, Sat". */
export const unavailableReason = (item: MenuItem) =>
  item.price === null
    ? 'Price coming soon'
    : item.available && item.days
      ? `Served ${item.days.join(', ')}`
      : 'Sold out today'
