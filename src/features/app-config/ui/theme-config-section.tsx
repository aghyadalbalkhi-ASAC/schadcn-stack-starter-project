import { FormattedMessage } from 'react-intl'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'

type TokenSwatch = {
  cssVar: string
  labelKey: string
}

const CORE_BRAND: TokenSwatch[] = [
  { cssVar: '--ocean-boat-blue', labelKey: 'appConfig.theme.core.oceanBoatBlue' },
  { cssVar: '--black-coral', labelKey: 'appConfig.theme.core.blackCoral' },
  { cssVar: '--paradise-pink', labelKey: 'appConfig.theme.core.paradisePink' },
]

const SUPPORTING: TokenSwatch[] = [
  { cssVar: '--marn-support-sky-light', labelKey: 'appConfig.theme.supporting.skyLight' },
  { cssVar: '--marn-support-green', labelKey: 'appConfig.theme.supporting.green' },
  { cssVar: '--marn-support-teal', labelKey: 'appConfig.theme.supporting.teal' },
  { cssVar: '--marn-support-purple', labelKey: 'appConfig.theme.supporting.purple' },
  { cssVar: '--marn-support-lavender', labelKey: 'appConfig.theme.supporting.lavender' },
  { cssVar: '--marn-support-orange', labelKey: 'appConfig.theme.supporting.orange' },
]

function SwatchGrid({ items }: { items: TokenSwatch[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {items.map(({ cssVar, labelKey }) => (
        <li key={cssVar} className="space-y-1.5">
          <div
            className="border-border aspect-5/3 w-full rounded-md border shadow-sm"
            style={{ backgroundColor: `var(${cssVar})` }}
          />
          <p className="text-muted-foreground text-xs leading-tight font-medium">
            <FormattedMessage id={labelKey} />
          </p>
          <p className="text-muted-foreground/80 font-mono text-[10px] leading-tight break-all">
            {cssVar}
          </p>
        </li>
      ))}
    </ul>
  )
}

export function ThemeConfigSection() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">
          <FormattedMessage id="appConfig.theme.title" />
        </CardTitle>
        <CardDescription>
          <FormattedMessage id="appConfig.theme.description" />
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <h3 className="text-sm font-semibold">
            <FormattedMessage id="appConfig.theme.typography.title" />
          </h3>
          <ul className="text-muted-foreground list-inside list-disc space-y-1 text-sm">
            <li>
              <FormattedMessage id="appConfig.theme.typography.latin" />
            </li>
            <li>
              <FormattedMessage id="appConfig.theme.typography.arabic" />
            </li>
            <li>
              <FormattedMessage id="appConfig.theme.typography.axiformaNote" />
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-semibold">
            <FormattedMessage id="appConfig.theme.coreTitle" />
          </h3>
          <SwatchGrid items={CORE_BRAND} />
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-semibold">
            <FormattedMessage id="appConfig.theme.supportingTitle" />
          </h3>
          <SwatchGrid items={SUPPORTING} />
        </div>
      </CardContent>
    </Card>
  )
}
