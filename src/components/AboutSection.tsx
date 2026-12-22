import { restaurantConfig as config } from '../config/restaurantConfig'
import { Reveal } from './Reveal'

export function AboutSection() {
  const { about } = config
  return (
    <section id="about" aria-labelledby="about-heading" className="shell py-14 sm:py-20">
      <Reveal className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
        <img
          src={about.image}
          alt={about.imageAlt}
          width={1000}
          height={800}
          loading="lazy"
          decoding="async"
          className="aspect-[5/4] w-full rounded-[2rem] object-cover"
        />
        <div>
          <h2
            id="about-heading"
            className="text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl"
          >
            {about.heading}
          </h2>
          <p className="mt-5 leading-relaxed text-cocoa sm:text-lg">{about.story}</p>
          <dl className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {about.commitments.map((c) => (
              <div key={c.title}>
                <dt className="font-extrabold">{c.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-bark">{c.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  )
}
