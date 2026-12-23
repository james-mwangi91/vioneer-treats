import type { MenuItem } from '../types'

/**
 * Everything the restaurant needs to update lives in this file.
 *
 * Daily routine: find the meal in `menu` below and set `available: false`
 * when it sells out, or `true` when it is back. Prices are in KSh.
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
      "At Vioneer Treats, we prepare fresh, flavorful meals inspired by Kenya's rich food culture, using quality ingredients and serving generous portions. Whether you're craving chapati and beef stew, a plate of pilau, or crispy chips masala, we've got something delicious waiting for you.",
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
    {
      id: 'chapati-beef-stew',
      name: 'Chapati with Beef Stew',
      description: 'Soft layered chapati with tender beef in a rich tomato gravy.',
      price: 250,
      categories: ['Lunch', 'Dinner'],
      image: 'images/chapati-beef-stew.webp',
      available: true,
      badge: 'Popular',
    },
    {
      id: 'pilau',
      name: 'Pilau',
      description: 'Fragrant rice cooked with beef, cumin, cardamom and cloves.',
      price: 280,
      categories: ['Lunch', 'Dinner'],
      image: 'images/pilau.webp',
      available: true,
      badge: "Chef's choice",
    },
    {
      id: 'chips-masala',
      name: 'Chips Masala',
      description: 'Crisp chips tossed in a spiced tomato and coriander sauce.',
      price: 150,
      categories: ['Lunch', 'Dinner', 'Snacks'],
      image: 'images/chips-masala.webp',
      available: true,
      badge: 'Popular',
    },
    {
      id: 'ugali-beef',
      name: 'Ugali with Beef',
      description: 'Hot, firm ugali with well-seasoned fried beef.',
      price: 270,
      categories: ['Lunch', 'Dinner'],
      image: 'images/ugali-beef.webp',
      available: true,
    },
    {
      id: 'chips-chicken',
      name: 'Chips and Chicken',
      description: 'Golden fried chicken with a generous helping of hot chips.',
      price: 350,
      categories: ['Lunch', 'Dinner'],
      image: 'images/chips-chicken.webp',
      available: true,
      badge: 'Popular',
    },
    {
      id: 'chapati-beans',
      name: 'Chapati with Beans',
      description: 'Creamy stewed beans with warm chapati for scooping.',
      price: 150,
      categories: ['Breakfast', 'Lunch', 'Dinner'],
      image: 'images/chapati-beans.webp',
      available: true,
    },
    {
      id: 'chapati-ndengu',
      name: 'Chapati with Ndengu',
      description: 'Green grams simmered with tomato, onion and garlic, with chapati.',
      price: 150,
      categories: ['Lunch', 'Dinner'],
      image: 'images/chapati-ndengu.webp',
      available: true,
    },
    {
      id: 'chicken-stew-rice',
      name: 'Kenyan Chicken Stew with Rice',
      description: 'Chicken simmered in a savoury tomato stew over fluffy rice.',
      price: 320,
      categories: ['Lunch', 'Dinner'],
      image: 'images/chicken-stew-rice.webp',
      available: true,
    },
    {
      id: 'ugali-sukuma',
      name: 'Ugali with Sukuma Wiki',
      description: 'Sukuma wiki fried with onion and tomato, served with ugali.',
      price: 120,
      categories: ['Lunch', 'Dinner'],
      image: 'images/ugali-sukuma.webp',
      available: true,
    },
    {
      id: 'mukimo-beef-stew',
      name: 'Mukimo with Beef Stew',
      description: 'Mashed potato, greens and maize with slow-cooked beef stew.',
      price: 300,
      categories: ['Lunch', 'Dinner'],
      image: 'images/mukimo-beef-stew.webp',
      available: true,
      badge: "Chef's choice",
    },
    {
      id: 'githeri',
      name: 'Githeri',
      description: 'Maize and beans cooked together with tomato, onion and carrot.',
      price: 130,
      categories: ['Lunch', 'Dinner'],
      image: 'images/githeri.webp',
      available: true,
    },
    {
      id: 'matumbo-ugali',
      name: 'Matumbo with Ugali',
      description: 'Tender fried tripe with onions and spices, served with ugali.',
      price: 220,
      categories: ['Lunch', 'Dinner'],
      image: 'images/matumbo-ugali.webp',
      available: false,
    },
    {
      id: 'beef-burger',
      name: 'Beef Burger',
      description: 'Juicy beef patty with crisp lettuce and tomato in a soft bun.',
      price: 350,
      categories: ['Lunch', 'Dinner', 'Snacks'],
      image: 'images/beef-burger.webp',
      available: true,
    },
    {
      id: 'sausage-chips',
      name: 'Sausage and Chips',
      description: 'Browned sausages with a plate of hot, salted chips.',
      price: 200,
      categories: ['Lunch', 'Dinner', 'Snacks'],
      image: 'images/sausage-chips.webp',
      available: true,
    },
    {
      id: 'smokie-pasua',
      name: 'Smokie Pasua',
      description: 'Smokie split and filled with fresh, tangy kachumbari.',
      price: 50,
      categories: ['Breakfast', 'Snacks'],
      image: 'images/smokie-pasua.webp',
      available: true,
    },
    {
      id: 'samosas',
      name: 'Samosas',
      description: 'Two crisp, golden pastries with a spiced beef filling.',
      price: 100,
      categories: ['Breakfast', 'Snacks'],
      image: 'images/samosas.webp',
      available: true,
    },
    {
      id: 'bhajia',
      name: 'Bhajia',
      description: 'Sliced potatoes fried in spiced gram-flour batter.',
      price: 150,
      categories: ['Lunch', 'Snacks'],
      image: 'images/bhajia.webp',
      available: true,
    },
    {
      id: 'mandazi',
      name: 'Mandazi',
      description: 'Three lightly sweet, golden mandazi. Lovely with tea.',
      price: 60,
      categories: ['Breakfast', 'Snacks'],
      image: 'images/mandazi.webp',
      available: true,
    },
    {
      id: 'fresh-juice',
      name: 'Fresh Juice',
      description: 'Real fruit, blended fresh and served cold.',
      price: 100,
      categories: ['Breakfast', 'Lunch', 'Dinner', 'Drinks'],
      image: 'images/fresh-juice.webp',
      available: true,
    },
  ],
}
