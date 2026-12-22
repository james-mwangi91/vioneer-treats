import { restaurantConfig as config } from '../config/restaurantConfig'
import type { CartLine, CustomerDetails } from '../types'
import { formatKsh } from './format'
import { normaliseKenyanPhone } from './phone'

export const whatsappLink = (message: string) =>
  `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`

export const greetingLink = () =>
  whatsappLink(`Hello ${config.name}! I would like to place an order.`)

export const mapsLink = (coords: { lat: number; lng: number }) =>
  `https://www.google.com/maps?q=${coords.lat.toFixed(6)},${coords.lng.toFixed(6)}`

export interface OrderTotals {
  subtotal: number
  deliveryFee: number
  total: number
}

export function buildOrderMessage(
  lines: CartLine[],
  totals: OrderTotals,
  customer: CustomerDetails,
): string {
  const details = [
    `Name: ${customer.name.trim()}`,
    `Phone: ${normaliseKenyanPhone(customer.phone) ?? customer.phone.trim()}`,
  ]
  if (customer.location.trim()) details.push(`Delivery Location: ${customer.location.trim()}`)
  if (customer.coords) details.push(`GPS Pin: ${mapsLink(customer.coords)}`)
  if (customer.instructions.trim())
    details.push(`Delivery Instructions: ${customer.instructions.trim()}`)

  return [
    `Hello ${config.name}! I would like to place an order.`,
    '',
    '*ORDER DETAILS*',
    ...lines.map((l) => `${l.quantity}x ${l.item.name} - ${formatKsh(l.lineTotal)}`),
    '',
    `Subtotal: ${formatKsh(totals.subtotal)}`,
    `Delivery Fee: ${totals.deliveryFee ? formatKsh(totals.deliveryFee) : 'Free'}`,
    `*TOTAL: ${formatKsh(totals.total)}*`,
    '',
    '*CUSTOMER DETAILS*',
    ...details,
    '',
    'Please confirm my order and estimated delivery time.',
    'Thank you!',
  ].join('\n')
}
