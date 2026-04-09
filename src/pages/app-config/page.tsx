import { FormattedMessage } from 'react-intl'

import { AppConfigCatalog } from '@/features/app-config'

export function AppConfigPage() {
  return (
    <div className="space-y-5 md:space-y-6">
      <header className="space-y-1">
        <h2 className="text-xl font-semibold tracking-tight">
          <FormattedMessage id="appConfig.title" />
        </h2>
        <p className="text-muted-foreground text-sm">
          <FormattedMessage id="appConfig.description" />
        </p>
      </header>
      <AppConfigCatalog />
    </div>
  )
}
