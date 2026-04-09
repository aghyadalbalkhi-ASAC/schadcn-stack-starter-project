import { FormattedMessage, useIntl } from 'react-intl'
import { Monitor, Moon, Sun } from 'lucide-react'

import { useTheme } from '@/app/providers/theme-provider'
import { buttonVariants } from '@/shared/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu'
import { cn } from '@/shared/lib/utils'

export function ThemeToggle() {
  const intl = useIntl()
  const { theme, setTheme, resolvedTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        type="button"
        className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }))}
        aria-label={intl.formatMessage({ id: 'layout.theme.aria' })}
      >
        {theme === 'system' ? (
          <Monitor className="size-5" aria-hidden />
        ) : resolvedTheme === 'dark' ? (
          <Moon className="size-5" aria-hidden />
        ) : (
          <Sun className="size-5" aria-hidden />
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-40">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <FormattedMessage id="layout.theme.label" />
          </DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={theme}
            onValueChange={(v) => setTheme(v as 'light' | 'dark' | 'system')}
          >
            <DropdownMenuRadioItem value="light" closeOnClick>
              <Sun className="size-4" aria-hidden />
              <FormattedMessage id="layout.theme.light" />
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="dark" closeOnClick>
              <Moon className="size-4" aria-hidden />
              <FormattedMessage id="layout.theme.dark" />
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="system" closeOnClick>
              <Monitor className="size-4" aria-hidden />
              <FormattedMessage id="layout.theme.system" />
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
