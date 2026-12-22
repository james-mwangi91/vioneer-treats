import { restaurantConfig as config } from '../config/restaurantConfig'
import { greetingLink } from '../lib/whatsapp'
import { BrandIcon, type Brand } from './BrandIcons'
import { Logo } from './Navbar'

const socialNames: Record<Exclude<Brand, 'whatsapp'>, string> = {
  instagram: 'Instagram',
  facebook: 'Facebook',
  tiktok: 'TikTok',
  x: 'X',
}

export function Footer() {
  const socials = (Object.keys(socialNames) as (keyof typeof socialNames)[]).filter(
    (k) => config.socials[k],
  )
  const link = 'inline-flex min-h-11 items-center underline-offset-4 hover:underline sm:min-h-8'

  return (
    <footer className="bg-espresso pt-12 pb-28 text-cream md:pb-10">
      <div className="shell">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-sm leading-relaxed text-cream/75">{config.tagline}</p>
            {socials.length > 0 && (
              <ul className="mt-4 -ml-2 flex">
                {socials.map((k) => (
                  <li key={k}>
                    <a
                      href={config.socials[k]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${config.name} on ${socialNames[k]}`}
                      className="grid size-11 place-items-center rounded-full transition hover:bg-cocoa"
                    >
                      <BrandIcon brand={k} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <h2 className="font-extrabold">Contact</h2>
            <ul className="mt-2 text-cream/75">
              <li>
                <a href={greetingLink()} target="_blank" rel="noopener noreferrer" className={link}>
                  WhatsApp: +{config.whatsappNumber}
                </a>
              </li>
              <li>
                <a href={`tel:${config.phone.replace(/\s/g, '')}`} className={link}>
                  Call: {config.phone}
                </a>
              </li>
              <li>
                <a
                  href={config.location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  {config.location.address}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-extrabold">Opening hours</h2>
            <dl className="mt-3 space-y-2 text-cream/75">
              {config.openingHours.map((h) => (
                <div key={h.days}>
                  <dt>{h.days}</dt>
                  <dd className="text-cream">{h.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 border-t border-cocoa pt-5 text-sm text-cream/75">
          <p>
            © {new Date().getFullYear()} {config.name}. All rights reserved.
          </p>
          <a href="photo-credits.html" className={link}>
            Photo credits
          </a>
        </div>
      </div>
    </footer>
  )
}
