import { useState, type FormEvent } from 'react'
import { FormattedMessage, useIntl } from 'react-intl'

import {
  AlertDialogBackdrop,
  AlertDialogFooter,
  AlertDialogPopup,
  AlertDialogPortal,
  AlertDialogRoot,
  AlertDialogTitle,
  AlertDialogViewport,
} from '@/shared/ui/alert-dialog'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select'

import type { Job } from '../types'

type EditableJobValues = Pick<Job, 'title' | 'client' | 'status' | 'priority'>

type JobEditDialogProps = {
  job: Job | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (values: EditableJobValues) => void
  isPending?: boolean
}

function JobEditDialogForm({
  job,
  onSubmit,
  isPending,
  onOpenChange,
}: {
  job: Job
  onSubmit: (values: EditableJobValues) => void
  isPending?: boolean
  onOpenChange: (open: boolean) => void
}) {
  const intl = useIntl()
  const [title, setTitle] = useState(job.title)
  const [client, setClient] = useState(job.client)
  const [status, setStatus] = useState<Job['status']>(job.status)
  const [priority, setPriority] = useState<Job['priority']>(job.priority)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!title.trim() || !client.trim()) return
    onSubmit({
      title: title.trim(),
      client: client.trim(),
      status,
      priority,
    })
  }

  return (
    <>
      <AlertDialogTitle>
        <FormattedMessage id="dashboard.jobs.edit.title" />
      </AlertDialogTitle>
      <p className="text-muted-foreground mt-2 text-sm">
        <FormattedMessage id="dashboard.jobs.edit.description" values={{ id: job.id }} />
      </p>

      <form className="mt-4 grid gap-3 sm:grid-cols-2" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-1 sm:col-span-2">
          <Label htmlFor="job-edit-title">
            <FormattedMessage id="dashboard.jobs.col.title" />
          </Label>
          <Input
            id="job-edit-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            disabled={isPending}
            required
          />
        </div>

        <div className="flex flex-col gap-1 sm:col-span-2">
          <Label htmlFor="job-edit-client">
            <FormattedMessage id="dashboard.jobs.col.client" />
          </Label>
          <Input
            id="job-edit-client"
            value={client}
            onChange={(event) => setClient(event.target.value)}
            disabled={isPending}
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <Label htmlFor="job-edit-status">
            <FormattedMessage id="dashboard.jobs.col.status" />
          </Label>
          <Select
            value={status}
            onValueChange={(value) => setStatus((value ?? 'queued') as Job['status'])}
            disabled={isPending}
          >
            <SelectTrigger id="job-edit-status" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="queued">
                {intl.formatMessage({ id: 'dashboard.jobs.status.queued' })}
              </SelectItem>
              <SelectItem value="running">
                {intl.formatMessage({ id: 'dashboard.jobs.status.running' })}
              </SelectItem>
              <SelectItem value="completed">
                {intl.formatMessage({ id: 'dashboard.jobs.status.completed' })}
              </SelectItem>
              <SelectItem value="failed">
                {intl.formatMessage({ id: 'dashboard.jobs.status.failed' })}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1">
          <Label htmlFor="job-edit-priority">
            <FormattedMessage id="dashboard.jobs.col.priority" />
          </Label>
          <Select
            value={priority}
            onValueChange={(value) => setPriority((value ?? 'normal') as Job['priority'])}
            disabled={isPending}
          >
            <SelectTrigger id="job-edit-priority" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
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

        <AlertDialogFooter className="sm:col-span-2">
          <Button
            type="button"
            variant="outline"
            disabled={isPending}
            onClick={() => onOpenChange(false)}
          >
            <FormattedMessage id="dashboard.jobs.edit.cancel" />
          </Button>
          <Button type="submit" disabled={isPending}>
            {isPending ? (
              <FormattedMessage id="dashboard.jobs.edit.saving" />
            ) : (
              <FormattedMessage id="dashboard.jobs.edit.save" />
            )}
          </Button>
        </AlertDialogFooter>
      </form>
    </>
  )
}

export function JobEditDialog({
  job,
  open,
  onOpenChange,
  onSubmit,
  isPending,
}: JobEditDialogProps) {
  if (!job) {
    return null
  }

  return (
    <AlertDialogRoot open={open} onOpenChange={onOpenChange}>
      <AlertDialogPortal>
        <AlertDialogBackdrop />
        <AlertDialogViewport>
          <AlertDialogPopup className="max-w-xl">
            <JobEditDialogForm
              key={`${job.id}-${open}`}
              job={job}
              onSubmit={onSubmit}
              isPending={isPending}
              onOpenChange={onOpenChange}
            />
          </AlertDialogPopup>
        </AlertDialogViewport>
      </AlertDialogPortal>
    </AlertDialogRoot>
  )
}
