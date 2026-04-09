import { X } from 'lucide-react'
import { createContext, useContext, type ComponentProps, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

import { cn } from '@/shared/lib/utils'

type DialogContextValue = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const DialogContext = createContext<DialogContextValue | null>(null)

type DialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
}

function Dialog({ open, onOpenChange, children }: DialogProps) {
  return <DialogContext.Provider value={{ open, onOpenChange }}>{children}</DialogContext.Provider>
}

function DialogTrigger({ ...props }: ComponentProps<'button'>) {
  const ctx = useContext(DialogContext)
  return <button type="button" onClick={() => ctx?.onOpenChange(true)} {...props} />
}

function DialogPortal({ children }: { children: ReactNode }) {
  if (typeof document === 'undefined') return null
  return createPortal(children, document.body)
}

function DialogContent({ className, children, ...props }: ComponentProps<'div'>) {
  const ctx = useContext(DialogContext)
  if (!ctx?.open) return null

  return (
    <DialogPortal>
      <div className="fixed inset-0 z-60">
        <button
          type="button"
          className="absolute inset-0 bg-foreground/40 backdrop-blur-[1px]"
          aria-label="Close dialog"
          onClick={() => ctx.onOpenChange(false)}
        />
        <div className="fixed inset-0 z-10 flex items-center justify-center p-4">
          <div
            className={cn(
              'bg-card text-card-foreground w-full max-w-lg rounded-xl border border-border p-4 shadow-lg',
              className,
            )}
            {...props}
          >
            {children}
          </div>
        </div>
      </div>
    </DialogPortal>
  )
}

function DialogHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('space-y-1.5', className)} {...props} />
}

function DialogTitle({ className, ...props }: ComponentProps<'h3'>) {
  return <h3 className={cn('text-lg font-semibold', className)} {...props} />
}

function DialogDescription({ className, ...props }: ComponentProps<'p'>) {
  return <p className={cn('text-muted-foreground text-sm', className)} {...props} />
}

function DialogFooter({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('mt-4 flex justify-end gap-2', className)} {...props} />
}

function DialogClose({ className, ...props }: ComponentProps<'button'>) {
  const ctx = useContext(DialogContext)
  return (
    <button
      type="button"
      className={cn(
        'text-muted-foreground hover:text-foreground inline-flex size-8 items-center justify-center rounded-md',
        className,
      )}
      onClick={() => ctx?.onOpenChange(false)}
      {...props}
    >
      <X className="size-4" />
    </button>
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
}
