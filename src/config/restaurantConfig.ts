import type { MenuItem } from '../types'

/**
 * Everything the restaurant needs to update lives in this file.
 *
 * Daily routine: find the meal in `menu` below and set `available: false`
 * when it sells out, or `true` when it is back. Prices are in KSh.
 * An item with `price: null` shows "Price coming soon" and cannot be ordered.
 */

interface RestaurantConfig {
  name: string
  logo: string
  tagline: string
  whatsappNumber: string
  phone: string
  location: { address: string; mapsUrl: string }
  openingHours: { days: string; hours: string }[]
  delivery: { fee: number; freeAbove: number | null }
  socials: Partial<Record<'instagram' | 'facebook' | 'tiktok' | 'x', string>>
  hero: { headline: string[]; text: string; image: string; imageSmall: string; imageAlt: string }
  about: {
    heading: string
    story: string
    image: string
    imageAlt: string
    commitments: { title: string; text: string }[]
  }
  menu: MenuItem[]
}

export const restaurantConfig: RestaurantConfig = {
  name: 'Vioneer Treats',
  logo: 'logo.svg',
  tagline: 'Fresh Kenyan meals, cooked daily and ordered in a simple WhatsApp chat.',

  // International format without "+": 254 followed by the number without its first 0.
  whatsappNumber: '254795909460',
  phone: '+254 795 909 460',

  location: {
    address: 'Muchatha, near Kenge Kenge',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Muchatha%2C%20Kenya',
  },
  openingHours: [
    { days: 'Monday to Saturday', hours: '7:00 am to 9:00 pm' },
    { days: 'Sunday', hours: '9:00 am to 8:00 pm' },
  ],
  delivery: {
    fee: 100,
    /** Orders at or above this subtotal are delivered free. Use null to always charge. */
    freeAbove: null,
  },

  // Add full links, for example instagram: 'https://instagram.com/yourpage'.
  // An icon appears in the footer for each link you add.
  socials: {},

  hero: {
    headline: ['Good food.', 'Made fresh.', 'Delivered to your door.'],
    text: "Your favorite Kenyan meals, freshly prepared every day. Browse today's menu and order your next delicious meal directly through WhatsApp.",
    image: 'images/hero.webp',
    /** The same photo, 800px wide, for phones. */
    imageSmall: 'images/hero-small.webp',
    imageAlt: 'Bowls of chicken and beef stew over rice with peppers, on a dark table',
  },

  about: {
    heading: 'Good food brings people together',
    story:
      "At Vioneer Treats, we prepare fresh, flavorful meals inspired by Kenya's rich food culture, using quality ingredients and serving generous portions. Pair ugali, mukimo, chapati or rice with your favorite accompaniments, or grab a quick snack like smocha or chipo.",
    image: 'images/about.webp',
    imageAlt: 'A pot of stew simmering with fresh coriander on top',
    commitments: [
      { title: 'Quality', text: 'Good ingredients, properly seasoned and cooked with care.' },
      { title: 'Freshness', text: "The menu shows what we are cooking today." },
      { title: 'Convenience', text: 'Pick your meals, send one message, and we bring them over.' },
      { title: 'Your satisfaction', text: 'Something not right? Tell us in the chat and we will help.' },
    ],
  },

  /**
   * To add a meal, copy a block, give it a new `id`, and put its photo in
   * public/images (720 x 540 .webp works best).
   *
   * Optional: days: ['Fri', 'Sat'] serves a meal only on those days.
   */
  menu: [
    // Main dishes
    {
      id: 'ugali',
      name: 'Ugali',
      description: 'Hot, firm ugali, ready for your favorite stew or greens.',
      price: null,
      categories: ['Main dishes'],
      image: 'images/ugali.webp',
      available: true,
    },
    {
      id: 'mukimo',
      name: 'Mukimo',
      description: 'Mashed potatoes with greens and maize.',
      price: null,
      categories: ['Main dishes'],
      image: 'images/mukimo.webp',
      available: true,
    },
    {
      id: 'chapati',
      name: 'Chapati',
      description: 'Soft, layered chapati, cooked golden on the pan.',
      price: null,
      categories: ['Main dishes'],
      image: 'images/chapati.webp',
      available: true,
    },
    {
      id: 'rice',
      name: 'Rice',
      description: 'A plate of fluffy white rice.',
      price: null,
      categories: ['Main dishes'],
      image: 'images/rice.webp',
      available: true,
    },
    // Accompaniments
    {
      id: 'beef',
      name: 'Beef',
      description: 'Tender beef in a rich, well-seasoned stew.',
      price: null,
      categories: ['Accompaniments'],
      image: 'images/beef.webp',
      available: true,
    },
    {
      id: 'chicken',
      name: 'Chicken Stew',
      description: 'Chicken pieces simmered in a savory tomato stew.',
      price: null,
      categories: ['Accompaniments'],
      image: 'images/chicken.webp',
      available: true,
    },
    {
      id: 'minji',
      name: 'Minji',
      description: 'Green peas stewed with carrots and potatoes.',
      price: null,
      categories: ['Accompaniments'],
      image: 'images/minji.webp',
      available: true,
    },
    {
      id: 'greens',
      name: 'Greens',
      description: 'Fresh greens, lightly fried.',
      price: null,
      categories: ['Accompaniments'],
      image: 'images/greens.webp',
      available: true,
    },
    {
      id: 'kachumbari',
      name: 'Kachumbari',
      description: 'Fresh tomato and onion salad.',
      price: null,
      categories: ['Accompaniments'],
      image: 'images/kachumbari.webp',
      available: true,
    },
    {
      id: 'soup',
      name: 'Soup',
      description: 'A warm bowl of light, seasoned soup.',
      price: null,
      categories: ['Accompaniments'],
      image: 'images/soup.webp',
      available: true,
    },
    {
      id: 'fried-eggs',
      name: 'Fried Eggs',
      description: 'Eggs fried fresh when you order.',
      price: null,
      categories: ['Accompaniments'],
      image: 'images/fried-eggs.webp',
      available: true,
    },
    // Snacks
    {
      id: 'chipo',
      name: 'Chipo',
      description: 'Hot, golden chips.',
      price: null,
      categories: ['Snacks'],
      image: 'images/chipo.webp',
      available: true,
    },
    {
      id: 'sausage',
      name: 'Sausage',
      description: 'Browned, juicy sausage.',
      price: null,
      categories: ['Snacks'],
      image: 'images/sausage.webp',
      available: true,
    },
    {
      id: 'smocha',
      name: 'Smocha',
      description: 'A smokie rolled in warm chapati.',
      price: null,
      categories: ['Snacks'],
      image: 'images/smocha.webp',
      available: true,
    },
    {
      id: 'hot-dog',
      name: 'Hot Dog',
      description: 'Sausage in a soft bun with ketchup and mustard.',
      price: null,
      categories: ['Snacks'],
      image: 'images/hot-dog.webp',
      available: true,
    },
    {
      id: 'boiled-egg',
      name: 'Boiled Egg',
      description: 'A simple, filling boiled egg.',
      price: null,
      categories: ['Snacks'],
      image: 'images/boiled-egg.webp',
      available: true,
    },
    {
      id: 'fried-chicken',
      name: 'Fried Chicken',
      description: 'Crispy, golden fried chicken.',
      price: null,
      categories: ['Snacks'],
      image: 'images/fried-chicken.webp',
      available: true,
    },
  ],
}
