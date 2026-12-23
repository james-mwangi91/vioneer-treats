export type Category = 'Main dishes' | 'Accompaniments' | 'Snacks'

export type Day = 'Sun' | 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat'

export interface MenuItem {
  /** Unique and stable: saved carts refer to it. */
  id: string
  name: string
  description: string
  /** Price in Kenyan Shillings. Null until it is known; the item cannot be ordered. */
  price: number | null
  /** A meal can appear under several filters. */
  categories: Category[]
  /** File in public/images. */
  image: string
  /** Set to false when the meal has sold out. */
  available: boolean
  /** Only serve on these days. Leave out to serve every day. */
  days?: Day[]
  badge?: 'Popular' | "Chef's choice"
}

export interface CartLine {
  item: MenuItem
  quantity: number
  lineTotal: number
}

export interface Coordinates {
  lat: number
  lng: number
  /** Accuracy radius in metres. */
  accuracy: number
}

export interface CustomerDetails {
  name: string
  phone: string
  location: string
  instructions: string
  coords: Coordinates | null
}
