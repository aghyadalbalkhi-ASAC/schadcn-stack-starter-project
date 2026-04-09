import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ThemeProvider } from '@/app/providers/theme-provider'
import { AppConfigPage } from '@/pages/app-config/page'
import { LocaleIntlProvider } from '@/test/locale-intl-provider'

function renderAppConfig() {
  return render(
    <ThemeProvider>
      <LocaleIntlProvider>
        <AppConfigPage />
      </LocaleIntlProvider>
    </ThemeProvider>,
  )
}

describe('AppConfigPage', () => {
  it('renders page heading, theme config section, and key categories', () => {
    renderAppConfig()
    expect(screen.getByRole('heading', { name: /app config/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /theme & brand tokens/i })).toBeInTheDocument()
    expect(screen.getByText(/forms & inputs/i)).toBeInTheDocument()
    expect(screen.getByText(/overlays/i)).toBeInTheDocument()
  })
})
