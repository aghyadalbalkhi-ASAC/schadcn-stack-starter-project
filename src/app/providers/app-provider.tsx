import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { type ReactNode, useState } from 'react'
import { IntlProvider } from 'react-intl'
import { Toaster } from 'sonner'

import { defaultLocale, messages } from '@/i18n'

import { LocaleProvider, useLocale } from './locale-provider'
import { ThemeProvider } from './theme-provider'

function AppIntlProvider({ children }: { children: ReactNode }) {
  const { locale } = useLocale()

  return (
    <IntlProvider
      locale={locale}
      defaultLocale={defaultLocale}
      messages={messages[locale] as Record<string, string>}
    >
      <Toaster richColors position="top-right" />
      {children}
    </IntlProvider>
  )
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <LocaleProvider>
          <AppIntlProvider>{children}</AppIntlProvider>
        </LocaleProvider>
      </QueryClientProvider>
    </ThemeProvider>
  )
}

export type { Locale } from '@/i18n'
