import type { ReactNode } from 'react'
import { greetingLink } from '../lib/whatsapp'
import { BrandIcon } from './BrandIcons'

interface Props {
  children: ReactNode
  className?: string
  /** With onClick it is a button; without, a link that opens a new chat. */
  onClick?: () => void
}

export function WhatsAppOrderButton({ children, className = '', onClick }: Props) {
  const content = (
    <>
      <BrandIcon brand="whatsapp" />
      {children}
    </>
  )
  return onClick ? (
    <button type="button" onClick={onClick} className={`btn-whatsapp ${className}`}>
      {content}
    </button>
  ) : (
    <a
      href={greetingLink()}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-whatsapp ${className}`}
    >
      {content}
    </a>
  )
}
