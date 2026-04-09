import { CalendarDays, LayoutList } from 'lucide-react'
import { FormattedMessage, useIntl } from 'react-intl'

import { Button } from '@/shared/ui/button'
import { cn } from '@/shared/lib/utils'

export type DashboardJobsView = 'list' | 'calendar'

type DashboardViewSwitchProps = {
  value: DashboardJobsView
  onValueChange: (next: DashboardJobsView) => void
  className?: string
}

export function DashboardViewSwitch({ value, onValueChange, className }: DashboardViewSwitchProps) {
  const intl = useIntl()

  return (
    <div
      role="group"
      aria-label="dashboard-jobs-view"
      className={cn(
        'grid grid-cols-2 gap-0.5 rounded-lg border border-border bg-muted/35 p-1 shadow-ambient sm:inline-flex sm:grid-cols-none sm:gap-0.5',
        className,
      )}
    >
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className={cn(
          'h-9 justify-center gap-2 rounded-md px-3 sm:min-h-8 sm:min-w-[7.5rem]',
          value === 'list'
            ? 'bg-card text-foreground shadow-sm ring-1 ring-border/60 hover:bg-card'
            : 'text-muted-foreground hover:bg-transparent hover:text-foreground',
        )}
        aria-pressed={value === 'list'}
        aria-label={intl.formatMessage({ id: 'dashboard.jobs.view.list' })}
        onClick={() => onValueChange('list')}
      >
        <LayoutList className="size-4 shrink-0" aria-hidden />
        <span>
          <FormattedMessage id="dashboard.jobs.view.list" />
        </span>
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className={cn(
          'h-9 justify-center gap-2 rounded-md px-3 sm:min-h-8 sm:min-w-[7.5rem]',
          value === 'calendar'
            ? 'bg-card text-foreground shadow-sm ring-1 ring-border/60 hover:bg-card'
            : 'text-muted-foreground hover:bg-transparent hover:text-foreground',
        )}
        aria-pressed={value === 'calendar'}
        aria-label={intl.formatMessage({ id: 'dashboard.jobs.view.calendar' })}
        onClick={() => onValueChange('calendar')}
      >
        <CalendarDays className="size-4 shrink-0" aria-hidden />
        <span>
          <FormattedMessage id="dashboard.jobs.view.calendar" />
        </span>
      </Button>
    </div>
  )
}
