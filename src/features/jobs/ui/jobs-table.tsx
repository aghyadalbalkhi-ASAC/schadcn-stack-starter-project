import { Eye, MoreVertical, Pencil, Trash2 } from 'lucide-react'
import { FormattedMessage, useIntl } from 'react-intl'

import { Card, CardContent } from '@/shared/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/ui/table'
import { cn } from '@/shared/lib/utils'

import type { Job, JobStatus } from '../types'

type JobsTableProps = {
  jobs: Job[]
  isLoading: boolean
  className?: string
  onViewDetails?: (job: Job) => void
  onRequestUpdate?: (job: Job) => void
  onRequestDelete?: (job: Job) => void
}

function statusPillClass(status: JobStatus) {
  switch (status) {
    case 'queued':
      return 'bg-surface-container-high text-muted-foreground'
    case 'running':
      return 'bg-primary/12 text-primary'
    case 'completed':
      return 'bg-[color:var(--tertiary-container)] text-[color:var(--on-tertiary-container)]'
    case 'failed':
      return 'bg-[color:var(--secondary-container)] text-[color:var(--on-secondary-container)]'
    default:
      return 'bg-surface-container-high text-muted-foreground'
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

export function JobsTable({
  jobs,
  isLoading,
  className,
  onViewDetails,
  onRequestUpdate,
  onRequestDelete,
}: JobsTableProps) {
  const intl = useIntl()

  return (
    <Card className={cn('overflow-hidden', className)}>
      <CardContent className="p-0">
        <Table className="min-w-[720px]">
          <TableCaption className="sr-only">
            <FormattedMessage id="dashboard.jobs.table.caption" />
          </TableCaption>
          <TableHeader>
            <TableRow className="bg-surface-container-low/80 hover:bg-surface-container-low/80">
              <TableHead className="text-muted-foreground px-4 py-3">
                <FormattedMessage id="dashboard.jobs.col.id" />
              </TableHead>
              <TableHead className="text-muted-foreground px-4 py-3">
                <FormattedMessage id="dashboard.jobs.col.title" />
              </TableHead>
              <TableHead className="text-muted-foreground px-4 py-3">
                <FormattedMessage id="dashboard.jobs.col.client" />
              </TableHead>
              <TableHead className="text-muted-foreground px-4 py-3">
                <FormattedMessage id="dashboard.jobs.col.status" />
              </TableHead>
              <TableHead className="text-muted-foreground px-4 py-3">
                <FormattedMessage id="dashboard.jobs.col.priority" />
              </TableHead>
              <TableHead className="text-muted-foreground px-4 py-3">
                <FormattedMessage id="dashboard.jobs.col.created" />
              </TableHead>
              <TableHead className="text-muted-foreground w-24 px-4 py-3 text-right">
                <FormattedMessage id="dashboard.jobs.col.actions" />
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={7} className="text-muted-foreground px-4 py-10">
                  <FormattedMessage id="dashboard.jobs.loading" />
                </TableCell>
              </TableRow>
            ) : jobs.length === 0 ? (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={7} className="text-muted-foreground px-4 py-10">
                  <FormattedMessage id="dashboard.jobs.empty" />
                </TableCell>
              </TableRow>
            ) : (
              jobs.map((job) => (
                <TableRow key={job.id}>
                  <TableCell className="text-muted-foreground px-4 py-3 font-mono text-xs">
                    {job.id}
                  </TableCell>
                  <TableCell className="px-4 py-3 font-medium">{job.title}</TableCell>
                  <TableCell className="text-muted-foreground px-4 py-3">{job.client}</TableCell>
                  <TableCell className="px-4 py-3">
                    <span
                      className={cn(
                        'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium',
                        statusPillClass(job.status),
                      )}
                    >
                      {intl.formatMessage({ id: statusLabelKey(job.status) })}
                    </span>
                  </TableCell>
                  <TableCell className="text-muted-foreground px-4 py-3">
                    {intl.formatMessage({ id: priorityLabelKey(job.priority) })}
                  </TableCell>
                  <TableCell className="text-muted-foreground px-4 py-3 tabular-nums">
                    {intl.formatDate(new Date(job.createdAt), {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </TableCell>
                  <TableCell className="px-2 py-1 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        className="text-muted-foreground hover:text-foreground inline-flex size-8 items-center justify-center rounded-md transition-colors hover:bg-muted"
                        aria-label={intl.formatMessage(
                          { id: 'dashboard.jobs.actions.menuAria' },
                          { title: job.title },
                        )}
                      >
                        <MoreVertical className="size-4" aria-hidden />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="min-w-40">
                        <DropdownMenuItem onClick={() => onViewDetails?.(job)} className="gap-2">
                          <Eye className="size-4" aria-hidden />
                          <FormattedMessage id="dashboard.jobs.actions.viewDetails" />
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onRequestUpdate?.(job)} className="gap-2">
                          <Pencil className="size-4" aria-hidden />
                          <FormattedMessage id="dashboard.jobs.actions.edit" />
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          variant="destructive"
                          onClick={() => onRequestDelete?.(job)}
                          className="gap-2"
                        >
                          <Trash2 className="size-4" aria-hidden />
                          <FormattedMessage id="dashboard.jobs.actions.delete" />
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
