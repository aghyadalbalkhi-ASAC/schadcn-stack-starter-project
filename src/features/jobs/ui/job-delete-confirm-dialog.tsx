import { FormattedMessage } from 'react-intl'

import {
  AlertDialogBackdrop,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogPopup,
  AlertDialogPortal,
  AlertDialogRoot,
  AlertDialogTitle,
  AlertDialogViewport,
} from '@/shared/ui/alert-dialog'
import { Button } from '@/shared/ui/button'

import type { Job } from '../types'

type JobDeleteConfirmDialogProps = {
  job: Job | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
  isPending?: boolean
}

export function JobDeleteConfirmDialog({
  job,
  open,
  onOpenChange,
  onConfirm,
  isPending,
}: JobDeleteConfirmDialogProps) {
  if (!job) {
    return null
  }

  return (
    <AlertDialogRoot open={open} onOpenChange={onOpenChange}>
      <AlertDialogPortal>
        <AlertDialogBackdrop />
        <AlertDialogViewport>
          <AlertDialogPopup>
            <AlertDialogTitle>
              <FormattedMessage id="dashboard.jobs.delete.title" />
            </AlertDialogTitle>
            <AlertDialogDescription>
              <FormattedMessage
                id="dashboard.jobs.delete.description"
                values={{ title: job.title, id: job.id }}
              />
            </AlertDialogDescription>
            <AlertDialogFooter>
              <Button
                type="button"
                variant="outline"
                disabled={isPending}
                onClick={() => onOpenChange(false)}
              >
                <FormattedMessage id="dashboard.jobs.delete.cancel" />
              </Button>
              <Button type="button" variant="destructive" disabled={isPending} onClick={onConfirm}>
                <FormattedMessage id="dashboard.jobs.delete.confirm" />
              </Button>
            </AlertDialogFooter>
          </AlertDialogPopup>
        </AlertDialogViewport>
      </AlertDialogPortal>
    </AlertDialogRoot>
  )
}
