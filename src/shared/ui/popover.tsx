import { createContext, useContext, type ComponentProps, type ReactNode } from 'react'

import { cn } from '@/shared/lib/utils'

type PopoverContextValue = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const PopoverContext = createContext<PopoverContextValue | null>(null)

function Popover({
  open,
  onOpenChange,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
}) {
  return (
    <PopoverContext.Provider value={{ open, onOpenChange }}>{children}</PopoverContext.Provider>
  )
}

function PopoverTrigger({ ...props }: ComponentProps<'button'>) {
  const ctx = useContext(PopoverContext)
  return <button type="button" onClick={() => ctx?.onOpenChange(!ctx.open)} {...props} />
}

function PopoverContent({ className, ...props }: ComponentProps<'div'>) {
  const ctx = useContext(PopoverContext)
  if (!ctx?.open) return null
  return (
    <div
      className={cn(
        'bg-popover text-popover-foreground rounded-xl border border-border p-3 shadow-md',
        className,
      )}
      {...props}
    />
  )
}

export { Popover, PopoverContent, PopoverTrigger }
