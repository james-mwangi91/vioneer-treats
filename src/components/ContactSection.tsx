import { Clock, MapPin, Phone } from 'lucide-react'
import { restaurantConfig as config } from '../config/restaurantConfig'
import { Reveal } from './Reveal'
import { WhatsAppOrderButton } from './WhatsAppOrderButton'

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="shell pb-14 sm:pb-20">
      <Reveal className="grid gap-9 rounded-[2rem] bg-gold p-6 sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-16 lg:p-14">
        <div>
          <h2
            id="contact-heading"
            className="text-3xl leading-tight font-extrabold tracking-[-0.03em] sm:text-5xl"
          >
            Craving something delicious? Order your meal today!
          </h2>
          <WhatsAppOrderButton className="mt-7 w-full sm:w-auto">
            Chat with us on WhatsApp
          </WhatsAppOrderButton>
        </div>
        <ul className="space-y-3 font-semibold">
          <li className="flex items-center gap-3">
            <Phone className="size-5 shrink-0" aria-hidden />
            <a href={`tel:${config.phone.replace(/\s/g, '')}`} className="inline-flex min-h-11 items-center underline underline-offset-4">
              {config.phone}
            </a>
          </li>
          <li className="flex items-center gap-3">
            <MapPin className="size-5 shrink-0" aria-hidden />
            <a
              href={config.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center underline underline-offset-4"
            >
              {config.location.address}
            </a>
          </li>
          <li className="flex gap-3">
            <Clock className="size-5 shrink-0 translate-y-0.5" aria-hidden />
            <div>
              {config.openingHours.map((h) => (
                <p key={h.days}>
                  {h.days}: {h.hours}
                </p>
              ))}
            </div>
          </li>
        </ul>
      </Reveal>
    </section>
  )
}
