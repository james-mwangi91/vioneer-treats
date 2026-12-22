import { useLayoutEffect } from 'react'

/**
 * Stops the page behind from scrolling while any overlay is open, then returns
 * focus to whatever opened it. This lives in App, not in each overlay, because
 * the cart and checkout briefly overlap when one hands over to the other.
 */
export function usePageLock(locked: boolean) {
  // A layout effect runs before the dialog takes focus, so the opener is still active.
  useLayoutEffect(() => {
    if (!locked) return
    const opener = document.activeElement as HTMLElement | null
    const { style } = document.body
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    style.overflow = 'hidden'
    if (scrollbar > 0) style.paddingRight = `${scrollbar}px`
    return () => {
      style.overflow = ''
      style.paddingRight = ''
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [locked])
}
