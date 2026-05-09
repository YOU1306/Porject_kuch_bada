export function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(' ')
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('en-AU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function getTimeRemaining(endDate: string) {
  const total = new Date(endDate).getTime() - Date.now()
  if (total <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 }

  const seconds = Math.floor((total / 1000) % 60)
  const minutes = Math.floor((total / 1000 / 60) % 60)
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24)
  const days = Math.floor(total / (1000 * 60 * 60 * 24))

  return { days, hours, minutes, seconds, total }
}

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://penrithexercisephysiology.com.au'
export const SITE_NAME = 'Penrith Exercise Physiology'
export const SITE_TAGLINE = 'Move Better. Feel Stronger.'
export const SITE_PHONE = '7827160351'
export const SITE_EMAIL = 'moitraaryak@gmail.com'
