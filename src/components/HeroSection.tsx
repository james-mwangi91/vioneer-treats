import { ArrowDown } from 'lucide-react'
import { restaurantConfig as config } from '../config/restaurantConfig'
import { WhatsAppOrderButton } from './WhatsAppOrderButton'

export function HeroSection() {
  const { hero } = config
  return (
    <section id="home" className="bg-espresso text-cream">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-12 lg:px-8 lg:py-14">
        <div className="relative lg:order-2">
          <img
            src={hero.image}
            srcSet={`${hero.imageSmall} 800w, ${hero.image} 1400w`}
            sizes="(min-width: 1024px) 50vw, 100vw"
            alt={hero.imageAlt}
            width={1400}
            height={1120}
            fetchPriority="high"
            className="aspect-[5/4] w-full object-cover sm:aspect-[2/1] lg:aspect-[6/5] lg:rounded-[2rem]"
          />
          <p className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-bold text-espresso shadow-lift lg:bottom-6 lg:left-6">
            <span className="size-2.5 rounded-full bg-leaf" aria-hidden />
            Freshly prepared daily
          </p>
        </div>

        <div className="px-4 pt-8 pb-12 sm:px-6 lg:p-0">
          <h1 className="animate-rise text-[2.6rem] leading-[1.04] font-extrabold tracking-[-0.035em] sm:text-6xl xl:text-7xl">
            {hero.headline.map((line, i) => (
              <span key={line} className={`block ${i === 1 ? 'text-gold' : ''}`}>
                {line}{' '}
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-[34rem] animate-rise text-base leading-relaxed text-cream/80 [animation-delay:90ms] sm:text-lg">
            {hero.text}
          </p>
          <div className="mt-7 flex animate-rise flex-col gap-3 [animation-delay:180ms] sm:flex-row">
            <a href="#menu" className="btn bg-gold text-espresso hover:bg-[#ffc557]">
              Explore Today's Menu
              <ArrowDown className="size-4.5" aria-hidden />
            </a>
            <WhatsAppOrderButton>Order via WhatsApp</WhatsAppOrderButton>
          </div>
        </div>
      </div>
    </section>
  )
}
