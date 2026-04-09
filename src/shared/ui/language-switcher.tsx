import { FormattedMessage, useIntl } from 'react-intl'

import { type Locale, locales } from '@/i18n'
import { useLocale } from '@/app/providers/locale-provider'
import { cn } from '@/shared/lib/utils'
import { Label } from '@/shared/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select'

type LanguageSwitcherProps = {
  /** Wider label + trigger for settings; compact for header */
  variant?: 'default' | 'compact'
  className?: string
}

const localeValue = (loc: Locale): string => loc

export function LanguageSwitcher({ variant = 'default', className }: LanguageSwitcherProps) {
  const intl = useIntl()
  const { locale, setLocale } = useLocale()
  const compact = variant === 'compact'

  return (
    <div className={cn(compact ? 'flex items-center' : 'space-y-2', className)}>
      {!compact ? (
        <span className="text-muted-foreground text-sm font-medium">
          <FormattedMessage id="layout.language.label" />
        </span>
      ) : null}
      <Select value={locale} onValueChange={(v) => setLocale(v as Locale)}>
        <SelectTrigger
          className={cn(compact ? 'w-30' : 'w-full max-w-xs')}
          aria-label={intl.formatMessage({ id: 'layout.language.label' })}
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {locales.map((loc) => (
            <SelectItem key={loc} value={localeValue(loc)}>
              {intl.formatMessage({
                id: loc === 'en' ? 'layout.language.en' : 'layout.language.ar',
              })}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

export function LanguageSwitcherField({ className }: { className?: string }) {
  const intl = useIntl()
  const { locale, setLocale } = useLocale()

  return (
    <div className={cn('space-y-2', className)}>
      <Label>
        <FormattedMessage id="settings.languageTitle" />
      </Label>
      <p className="text-muted-foreground text-sm">
        <FormattedMessage id="settings.languageHint" />
      </p>
      <Select value={locale} onValueChange={(v) => setLocale(v as Locale)}>
        <SelectTrigger className="w-full max-w-md">
          <SelectValue placeholder={intl.formatMessage({ id: 'layout.language.label' })} />
        </SelectTrigger>
        <SelectContent>
          {locales.map((loc) => (
            <SelectItem key={loc} value={localeValue(loc)}>
              {intl.formatMessage({
                id: loc === 'en' ? 'layout.language.en' : 'layout.language.ar',
              })}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
