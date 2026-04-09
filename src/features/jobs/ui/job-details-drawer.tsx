import { FormattedMessage, useIntl } from 'react-intl'

import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/shared/ui/sheet'

import type { Job, JobStatus } from '../types'

type JobDetailsDrawerProps = {
  job: Job
  onClose: () => void
}

function statusLabelKey(s: JobStatus) {
  switch (s) {
    case 'queued':
      return 'dashboard.jobs.status.queued'
    case 'running':
      return 'dashboard.jobs.status.running'
    case 'completed':
      return 'dashboard.jobs.status.completed'
    case 'failed':
      return 'dashboard.jobs.status.failed'
    default:
      return 'dashboard.jobs.status.queued'
  }
}

function priorityLabelKey(p: Job['priority']) {
  switch (p) {
    case 'low':
      return 'dashboard.jobs.priority.low'
    case 'normal':
      return 'dashboard.jobs.priority.normal'
    case 'high':
      return 'dashboard.jobs.priority.high'
    default:
      return 'dashboard.jobs.priority.normal'
  }
}

export function JobDetailsDrawer({ job, onClose }: JobDetailsDrawerProps) {
  const intl = useIntl()

  return (
    <Sheet open onOpenChange={(next) => !next && onClose()}>
      <SheetContent
        side="right"
        className="bg-card border-border text-card-foreground max-w-lg border-l"
        aria-label={intl.formatMessage({ id: 'dashboard.jobs.details.drawerAria' })}
      >
        <SheetHeader className="flex flex-row items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <SheetTitle className="text-lg">{job.title}</SheetTitle>
            <p className="text-muted-foreground font-mono text-xs">{job.id}</p>
          </div>
          <SheetClose />
        </SheetHeader>
        <SheetBody>
          <dl className="grid grid-cols-[minmax(0,7.5rem)_1fr] gap-x-4 gap-y-3 text-sm">
            <dt className="text-muted-foreground font-medium">
              <FormattedMessage id="dashboard.jobs.col.client" />
            </dt>
            <dd className="min-w-0">{job.client}</dd>
            <dt className="text-muted-foreground font-medium">
              <FormattedMessage id="dashboard.jobs.col.status" />
            </dt>
            <dd className="min-w-0">{intl.formatMessage({ id: statusLabelKey(job.status) })}</dd>
            <dt className="text-muted-foreground font-medium">
              <FormattedMessage id="dashboard.jobs.col.priority" />
            </dt>
            <dd className="min-w-0">
              {intl.formatMessage({ id: priorityLabelKey(job.priority) })}
            </dd>
            <dt className="text-muted-foreground font-medium">
              <FormattedMessage id="dashboard.jobs.col.created" />
            </dt>
            <dd className="text-muted-foreground min-w-0 tabular-nums">
              {intl.formatDate(new Date(job.createdAt), {
                dateStyle: 'full',
                timeStyle: 'short',
              })}
            </dd>
          </dl>
        </SheetBody>
      </SheetContent>
    </Sheet>
  )
}
