import { type ReactNode } from 'react'
import { IntlProvider } from 'react-intl'

import { defaultLocale, messages } from '@/i18n'
import { LocaleProvider, useLocale } from '@/app/providers/locale-provider'

/** For tests: matches production LocaleProvider + IntlProvider wiring. */
function IntlFromLocale({ children }: { children: ReactNode }) {
  const { locale } = useLocale()
  return (
    <IntlProvider locale={locale} defaultLocale={defaultLocale} messages={messages[locale]}>
      {children}
    </IntlProvider>
  )
}

export function LocaleIntlProvider({ children }: { children: ReactNode }) {
  return (
    <LocaleProvider>
      <IntlFromLocale>{children}</IntlFromLocale>
    </LocaleProvider>
  )
}
