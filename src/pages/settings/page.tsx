import { FormattedMessage } from 'react-intl'

import { LanguageSwitcherField } from '@/shared/ui/language-switcher'

export function SettingsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <h2 className="text-xl font-semibold tracking-tight">
          <FormattedMessage id="settings.title" />
        </h2>
        <p className="text-muted-foreground max-w-prose text-sm">
          <FormattedMessage id="settings.description" />
        </p>
      </header>

      <section className="space-y-3">
        <LanguageSwitcherField />
      </section>
    </div>
  )
}
