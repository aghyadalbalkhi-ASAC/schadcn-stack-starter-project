import * as React from 'react'
import { AlertDialog } from '@base-ui/react/alert-dialog'

import { cn } from '@/shared/lib/utils'

function AlertDialogRoot({ ...props }: React.ComponentProps<typeof AlertDialog.Root>) {
  return <AlertDialog.Root data-slot="alert-dialog" {...props} />
}

function AlertDialogPortal({ ...props }: React.ComponentProps<typeof AlertDialog.Portal>) {
  return <AlertDialog.Portal {...props} />
}

function AlertDialogBackdrop({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialog.Backdrop>) {
  return (
    <AlertDialog.Backdrop
      className={cn(
        'data-open:animate-in data-open:fade-in-0 fixed inset-0 z-50 bg-foreground/40 backdrop-blur-[1px] transition-opacity data-closed:animate-out data-closed:fade-out-0',
        className,
      )}
      {...props}
    />
  )
}

function AlertDialogViewport({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialog.Viewport>) {
  return (
    <AlertDialog.Viewport
      className={cn('fixed inset-0 z-50 flex items-center justify-center p-4', className)}
      {...props}
    />
  )
}

function AlertDialogPopup({ className, ...props }: React.ComponentProps<typeof AlertDialog.Popup>) {
  return (
    <AlertDialog.Popup
      className={cn(
        'bg-card text-card-foreground w-full max-w-md rounded-xl border border-border p-6 shadow-lg outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
        className,
      )}
      {...props}
    />
  )
}

function AlertDialogTitle({ className, ...props }: React.ComponentProps<typeof AlertDialog.Title>) {
  return (
    <AlertDialog.Title
      className={cn('text-foreground text-lg leading-none font-semibold tracking-tight', className)}
      {...props}
    />
  )
}

function AlertDialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialog.Description>) {
  return (
    <AlertDialog.Description
      className={cn('text-muted-foreground mt-2 text-sm leading-relaxed', className)}
      {...props}
    />
  )
}

function AlertDialogFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn('mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className)}
      {...props}
    />
  )
}

function AlertDialogClose({ ...props }: React.ComponentProps<typeof AlertDialog.Close>) {
  return <AlertDialog.Close data-slot="alert-dialog-close" {...props} />
}

export {
  AlertDialogRoot,
  AlertDialogPortal,
  AlertDialogBackdrop,
  AlertDialogViewport,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogClose,
}
