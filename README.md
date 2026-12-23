# Vioneer Treats

Mobile-first ordering site: browse the daily menu, fill a cart, send the order on WhatsApp.
Built with React, TypeScript, Vite, Tailwind CSS and Framer Motion.

```
npm install
npm run dev       # work on it locally
npm run build     # production files in dist/
npm run preview   # try the production build
```

## Updating the restaurant

Everything is in `src/config/restaurantConfig.ts`: name, logo, WhatsApp number, phone,
address, hours, delivery fee, social links and the menu.

- Sold out: set `available: false` on the meal.
- Only on certain days: add `days: ['Fri', 'Sat']` (Kenyan time).
- New photo: put a 720 x 540 `.webp` in `public/images` and point `image` at it.

The page title and description for search engines are in `index.html`.

## Deploying

Upload `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, cPanel), on its own
domain or in a subfolder. Use HTTPS: browsers only allow "Share My Location" on secure sites.

Rebuild and redeploy after each change to the config file.

## Photos

Credits are in `public/photo-credits.html`, linked from the footer. Keep that page while you
use the Wikimedia Commons photos; their licences require it.

## Client preview

Every push to `main` rebuilds the GitHub Pages preview (`.github/workflows/preview.yml`).
The preview asks search engines not to list it, so it will not compete with the real domain.
A normal `npm run build` does not include that.
