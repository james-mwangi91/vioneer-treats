import { useCallback, useState } from 'react'
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { AboutSection } from './components/AboutSection'
import { CartDrawer } from './components/CartDrawer'
import { CheckoutModal } from './components/CheckoutModal'
import { ContactSection } from './components/ContactSection'
import { FloatingCartButton } from './components/FloatingCartButton'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { MenuSection } from './components/MenuSection'
import { Navbar } from './components/Navbar'
import { WhyChooseUs } from './components/WhyChooseUs'
import { usePageLock } from './hooks/usePageLock'
import type { CustomerDetails } from './types'

type Overlay = 'cart' | 'checkout' | null

const emptyCustomer: CustomerDetails = {
  name: '',
  phone: '',
  location: '',
  instructions: '',
  coords: null,
}

export default function App() {
  const [overlay, setOverlay] = useState<Overlay>(null)
  // Kept here so closing checkout to edit the cart does not lose what was typed.
  const [customer, setCustomer] = useState(emptyCustomer)

  usePageLock(overlay !== null)

  const openCart = useCallback(() => setOverlay('cart'), [])
  const close = useCallback(() => setOverlay(null), [])

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <div inert={overlay !== null}>
          <Navbar onOpenCart={openCart} />
          <main>
            <HeroSection />
            <MenuSection />
            <WhyChooseUs />
            <AboutSection />
            <ContactSection />
          </main>
          <Footer />
          <FloatingCartButton onClick={openCart} />
        </div>
        <AnimatePresence>
          {overlay === 'cart' && (
            <CartDrawer key="cart" onClose={close} onCheckout={() => setOverlay('checkout')} />
          )}
          {overlay === 'checkout' && (
            <CheckoutModal
              key="checkout"
              customer={customer}
              onCustomerChange={setCustomer}
              onClose={close}
              onEditCart={openCart}
            />
          )}
        </AnimatePresence>
      </LazyMotion>
    </MotionConfig>
  )
}
