import { X } from 'lucide-react'
import { createContext, type ReactNode, useContext, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

import { cn } from '@/shared/lib/utils'

type SheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
}

type SheetContentProps = {
  side?: 'right' | 'left'
  className?: string
  children: ReactNode
  'aria-label'?: string
}

const SheetContext = createContext<{
  visible: boolean
  onOpenChange: (open: boolean) => void
} | null>(null)

function Sheet({ open, onOpenChange, children }: SheetProps) {
  const [visible, setVisible] = useState(open)

  useEffect(() => {
    setVisible(open)
  }, [open])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onOpenChange(false)
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onOpenChange])

  return createPortal(
    <SheetContext.Provider value={{ visible, onOpenChange }}>
      <div
        className={cn('fixed inset-0 z-70', visible ? 'visible' : 'invisible pointer-events-none')}
      >
        {children}
        <button
          type="button"
          className={cn(
            'absolute inset-0 bg-foreground/30 backdrop-blur-[1px] transition-opacity duration-300 ease-out',
            visible ? 'opacity-100' : 'opacity-0',
          )}
          aria-label="Close sheet"
          onClick={() => onOpenChange(false)}
        />
      </div>
    </SheetContext.Provider>,
    document.body,
  )
}

function SheetContent({ side = 'right', className, children, ...props }: SheetContentProps) {
  const context = useContext(SheetContext)
  const visible = context?.visible ?? true

  return (
    <aside
      className={cn(
        'absolute inset-y-0 z-10 w-full max-w-2xl overflow-y-auto border-l border-border bg-white shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform',
        side === 'right' ? 'right-0 rounded-l-lg' : 'left-0 rounded-r-lg',
        side === 'right'
          ? visible
            ? 'translate-x-0'
            : 'translate-x-full'
          : visible
            ? 'translate-x-0'
            : '-translate-x-full',
        className,
      )}
      {...props}
    >
      <button
        className="sr-only"
        type="button"
        aria-label="Close sheet"
        onClick={() => context?.onOpenChange(false)}
      />
      {children}
    </aside>
  )
}

function SheetHeader({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        'border-border/60 bg-background/95 sticky top-0 border-b px-4 py-3 backdrop-blur sm:px-5',
        className,
      )}
    >
      {children}
    </div>
  )
}

function SheetTitle({ className, children }: { className?: string; children: ReactNode }) {
  return <h2 className={cn('text-base font-semibold tracking-tight', className)}>{children}</h2>
}

function SheetDescription({ className, children }: { className?: string; children: ReactNode }) {
  return <p className={cn('text-muted-foreground text-xs', className)}>{children}</p>
}

function SheetClose({
  onOpenChange,
  className,
}: {
  onOpenChange?: (open: boolean) => void
  className?: string
}) {
  const context = useContext(SheetContext)
  const close = onOpenChange ?? context?.onOpenChange ?? (() => {})

  return (
    <button
      type="button"
      className={cn(
        'text-muted-foreground hover:text-foreground inline-flex size-7 items-center justify-center rounded-md transition-colors',
        className,
      )}
      onClick={() => close(false)}
      aria-label="Close sheet"
    >
      <X className="size-4" aria-hidden />
    </button>
  )
}

function SheetBody({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('p-4 sm:p-5', className)}>{children}</div>
}

export { Sheet, SheetBody, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle }
