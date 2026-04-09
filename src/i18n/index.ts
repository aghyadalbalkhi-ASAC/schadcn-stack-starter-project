import ar from './messages/ar.json'
import en from './messages/en.json'

export const locales = ['en', 'ar'] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'en'

export const messages: Record<Locale, Record<string, string>> = {
  en,
  ar,
}
