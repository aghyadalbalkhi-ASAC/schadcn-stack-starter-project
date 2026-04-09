import { FormattedMessage, useIntl } from 'react-intl'

import { Button } from '@/shared/ui/button'
import { Card, CardContent } from '@/shared/ui/card'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select'
import { cn } from '@/shared/lib/utils'

import type { JobStatusFilter } from '../hooks/use-job-list-filters'

type JobsCalendarFiltersProps = {
  client: string | 'all'
  onClientChange: (value: string | 'all') => void
  clientOptions: string[]
  status: JobStatusFilter
  onStatusChange: (value: JobStatusFilter) => void
  dateFrom: string
  onDateFromChange: (value: string) => void
  dateTo: string
  onDateToChange: (value: string) => void
  onReset: () => void
  className?: string
}

export function JobsCalendarFilters({
  client,
  onClientChange,
  clientOptions,
  status,
  onStatusChange,
  dateFrom,
  onDateFromChange,
  dateTo,
  onDateToChange,
  onReset,
  className,
}: JobsCalendarFiltersProps) {
  const intl = useIntl()

  return (
    <Card
      className={cn('flex flex-col gap-0 md:flex-row md:flex-wrap md:items-stretch', className)}
    >
      <CardContent className="flex flex-1 flex-col gap-4 md:flex-row md:flex-wrap md:items-end">
        <div className="grid min-w-0 flex-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex min-w-0 flex-col gap-2">
            <Label htmlFor="jobs-calendar-filter-client">
              <FormattedMessage id="dashboard.jobs.calendar.filter.client" />
            </Label>
            <Select
              value={client}
              onValueChange={(v) => onClientChange(!v || v === 'all' ? 'all' : v)}
            >
              <SelectTrigger
                id="jobs-calendar-filter-client"
                className="w-full min-w-0"
                aria-label={intl.formatMessage({
                  id: 'dashboard.jobs.calendar.filter.client',
                })}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  {intl.formatMessage({ id: 'dashboard.jobs.calendar.filter.clientAll' })}
                </SelectItem>
                {clientOptions.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <Label htmlFor="jobs-calendar-filter-status">
              <FormattedMessage id="dashboard.jobs.filter.status" />
            </Label>
            <Select
              value={status}
              onValueChange={(v) => onStatusChange((v ?? 'all') as JobStatusFilter)}
            >
              <SelectTrigger
                id="jobs-calendar-filter-status"
                className="w-full min-w-0"
                aria-label={intl.formatMessage({
                  id: 'dashboard.jobs.filter.status',
                })}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  {intl.formatMessage({ id: 'dashboard.jobs.status.all' })}
                </SelectItem>
                <SelectItem value="queued">
                  {intl.formatMessage({ id: 'dashboard.jobs.status.queued' })}
                </SelectItem>
                <SelectItem value="running">
                  {intl.formatMessage({ id: 'dashboard.jobs.status.running' })}
                </SelectItem>
                <SelectItem value="completed">
                  {intl.formatMessage({
                    id: 'dashboard.jobs.status.completed',
                  })}
                </SelectItem>
                <SelectItem value="failed">
                  {intl.formatMessage({ id: 'dashboard.jobs.status.failed' })}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <Label htmlFor="jobs-calendar-filter-from">
              <FormattedMessage id="dashboard.jobs.calendar.filter.dateFrom" />
            </Label>
            <Input
              id="jobs-calendar-filter-from"
              type="date"
              value={dateFrom}
              onChange={(e) => onDateFromChange(e.target.value)}
              className="w-full min-w-0"
            />
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <Label htmlFor="jobs-calendar-filter-to">
              <FormattedMessage id="dashboard.jobs.calendar.filter.dateTo" />
            </Label>
            <Input
              id="jobs-calendar-filter-to"
              type="date"
              value={dateTo}
              onChange={(e) => onDateToChange(e.target.value)}
              className="w-full min-w-0"
            />
          </div>
        </div>
        <Button type="button" variant="secondary" onClick={onReset}>
          <FormattedMessage id="dashboard.jobs.calendar.filter.reset" />
        </Button>
      </CardContent>
    </Card>
  )
}
