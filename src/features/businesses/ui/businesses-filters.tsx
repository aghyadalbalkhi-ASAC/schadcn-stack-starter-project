import { Search } from 'lucide-react'
import { FormattedMessage, useIntl } from 'react-intl'

import { Button } from '@/shared/ui/button'
import { Card, CardContent } from '@/shared/ui/card'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { SegmentedControl, type SegmentOption } from '@/shared/ui/segmented-control'

import type { BranchesFilter, JobsFilter } from '../types'

type BusinessesFiltersProps = {
  search: string
  onSearchChange: (value: string) => void
  branches: BranchesFilter
  onBranchesChange: (value: BranchesFilter) => void
  jobs: JobsFilter
  onJobsChange: (value: JobsFilter) => void
  onReset: () => void
}

export function BusinessesFilters({
  search,
  onSearchChange,
  branches,
  onBranchesChange,
  jobs,
  onJobsChange,
  onReset,
}: BusinessesFiltersProps) {
  const intl = useIntl()

  const branchOptions: SegmentOption<BranchesFilter>[] = [
    { value: 'all', label: intl.formatMessage({ id: 'businesses.filter.all' }) },
    { value: 'small', label: intl.formatMessage({ id: 'businesses.filter.branch.small' }) },
    { value: 'medium', label: intl.formatMessage({ id: 'businesses.filter.branch.medium' }) },
    { value: 'large', label: intl.formatMessage({ id: 'businesses.filter.branch.large' }) },
  ]

  const jobsOptions: SegmentOption<JobsFilter>[] = [
    { value: 'all', label: intl.formatMessage({ id: 'businesses.filter.all' }) },
    { value: 'low', label: intl.formatMessage({ id: 'businesses.filter.jobs.low' }) },
    { value: 'medium', label: intl.formatMessage({ id: 'businesses.filter.jobs.medium' }) },
    { value: 'high', label: intl.formatMessage({ id: 'businesses.filter.jobs.high' }) },
  ]

  return (
    <Card size="sm" className="gap-0 py-0">
      <CardContent className="space-y-3 p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/40 pb-2">
          <span className="text-sm font-semibold">
            <FormattedMessage id="businesses.filter.panelTitle" />
          </span>
          <Button
            type="button"
            variant="ghost"
            size="xs"
            className="h-7 shrink-0"
            onClick={onReset}
          >
            <FormattedMessage id="businesses.filter.reset" />
          </Button>
        </div>

        <div className="grid min-w-0 gap-3 sm:grid-cols-2 xl:grid-cols-12 xl:items-end">
          <div className="flex min-w-0 flex-col gap-1 sm:col-span-2 xl:col-span-4">
            <Label
              htmlFor="businesses-filter-search"
              className="text-muted-foreground text-xs font-medium"
            >
              <FormattedMessage id="businesses.filter.search" />
            </Label>
            <div className="relative">
              <Search
                className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2"
                aria-hidden
              />
              <Input
                id="businesses-filter-search"
                type="search"
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder={intl.formatMessage({ id: 'businesses.filter.searchPlaceholder' })}
                autoComplete="off"
                className="border-[color-mix(in_oklab,var(--outline-variant)_20%,transparent)] bg-surface-container-low/40 h-8 w-full pl-8 text-sm dark:bg-input/25"
                aria-controls="businesses-grid"
              />
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-1 sm:col-span-1 xl:col-span-4">
            <span className="text-muted-foreground text-xs font-medium leading-tight">
              <FormattedMessage id="businesses.filter.branches" />
            </span>
            <SegmentedControl
              value={branches}
              onChange={onBranchesChange}
              options={branchOptions}
              aria-label={intl.formatMessage({ id: 'businesses.filter.branches' })}
            />
          </div>

          <div className="flex min-w-0 flex-col gap-1 sm:col-span-1 xl:col-span-4">
            <span className="text-muted-foreground text-xs font-medium leading-tight">
              <FormattedMessage id="businesses.filter.jobs" />
            </span>
            <SegmentedControl
              value={jobs}
              onChange={onJobsChange}
              options={jobsOptions}
              aria-label={intl.formatMessage({ id: 'businesses.filter.jobs' })}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
