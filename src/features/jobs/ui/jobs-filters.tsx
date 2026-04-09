import { FormattedMessage, useIntl } from 'react-intl'

import { Button } from '@/shared/ui/button'
import { Card, CardContent } from '@/shared/ui/card'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select'
import { cn } from '@/shared/lib/utils'

import type { JobStatusFilter } from '../hooks/use-job-list-filters'
import type { Job } from '../types'

type JobsFiltersProps = {
  search: string
  onSearchChange: (value: string) => void
  status: JobStatusFilter
  onStatusChange: (value: JobStatusFilter) => void
  priority: 'all' | Job['priority']
  onPriorityChange: (value: 'all' | Job['priority']) => void
  onReset: () => void
  className?: string
}

export function JobsFilters({
  search,
  onSearchChange,
  status,
  onStatusChange,
  priority,
  onPriorityChange,
  onReset,
  className,
}: JobsFiltersProps) {
  const intl = useIntl()

  return (
    <Card
      className={cn('flex flex-col gap-0 md:flex-row md:flex-wrap md:items-stretch', className)}
    >
      <CardContent className="flex flex-1 flex-col gap-4 md:flex-row md:flex-wrap md:items-end">
        <div className="grid min-w-0 flex-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex min-w-0 flex-col gap-2">
            <Label htmlFor="jobs-filter-search">
              <FormattedMessage id="dashboard.jobs.filter.search" />
            </Label>
            <Input
              id="jobs-filter-search"
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={intl.formatMessage({
                id: 'dashboard.jobs.filter.searchPlaceholder',
              })}
              autoComplete="off"
              className="w-full"
            />
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <Label htmlFor="jobs-filter-status">
              <FormattedMessage id="dashboard.jobs.filter.status" />
            </Label>
            <Select
              value={status}
              onValueChange={(v) => onStatusChange((v ?? 'all') as JobStatusFilter)}
            >
              <SelectTrigger
                id="jobs-filter-status"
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
            <Label htmlFor="jobs-filter-priority">
              <FormattedMessage id="dashboard.jobs.filter.priority" />
            </Label>
            <Select
              value={priority}
              onValueChange={(v) => onPriorityChange((v ?? 'all') as 'all' | Job['priority'])}
            >
              <SelectTrigger
                id="jobs-filter-priority"
                className="w-full min-w-0"
                aria-label={intl.formatMessage({
                  id: 'dashboard.jobs.filter.priority',
                })}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  {intl.formatMessage({ id: 'dashboard.jobs.priority.all' })}
                </SelectItem>
                <SelectItem value="low">
                  {intl.formatMessage({ id: 'dashboard.jobs.priority.low' })}
                </SelectItem>
                <SelectItem value="normal">
                  {intl.formatMessage({ id: 'dashboard.jobs.priority.normal' })}
                </SelectItem>
                <SelectItem value="high">
                  {intl.formatMessage({ id: 'dashboard.jobs.priority.high' })}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button type="button" variant="secondary" onClick={onReset}>
          <FormattedMessage id="dashboard.jobs.filter.reset" />
        </Button>
      </CardContent>
    </Card>
  )
}
