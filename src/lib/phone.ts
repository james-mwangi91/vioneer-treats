/** Accepts 07…, 01…, 254… and +254… and returns 07…/01…, or null if invalid. */
export function normaliseKenyanPhone(input: string): string | null {
  const digits = input.replace(/[\s\-().]/g, '')
  const match = /^(?:\+?254|0)([17]\d{8})$/.exec(digits)
  return match ? `0${match[1]}` : null
}
