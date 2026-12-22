import { Bike, ChefHat, MessageCircle, Soup, Wallet } from 'lucide-react'
import { Reveal } from './Reveal'

const reasons = [
  { icon: ChefHat, title: 'Freshly prepared meals', text: 'Cooked fresh every day.' },
  { icon: Soup, title: 'Authentic Kenyan flavors', text: 'The dishes you grew up with.' },
  { icon: Wallet, title: 'Affordable prices', text: 'Filling plates at everyday prices.' },
  { icon: MessageCircle, title: 'Easy WhatsApp ordering', text: 'No app or account needed.' },
  { icon: Bike, title: 'Fast, reliable delivery', text: 'We confirm your time in the chat.' },
]

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-heading" className="bg-oat">
      <Reveal className="shell py-14 sm:py-16">
        <h2 id="why-heading" className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
          Why choose us
        </h2>
        <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:mt-9 lg:grid-cols-5">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex items-start gap-4 border-t border-sand py-4 lg:flex-col lg:py-6"
            >
              <Icon className="size-7 shrink-0 text-ember" strokeWidth={1.75} aria-hidden />
              <div>
                <h3 className="font-extrabold">{title}</h3>
                <p className="mt-0.5 text-sm leading-relaxed text-bark">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
