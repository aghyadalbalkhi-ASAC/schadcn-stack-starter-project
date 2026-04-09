import { createContext, useContext, useState, type ComponentProps, type ReactNode } from 'react'

import { cn } from '@/shared/lib/utils'

function TooltipProvider({ children }: { children: ReactNode }) {
  return <>{children}</>
}

type TooltipContextValue = {
  open: boolean
  setOpen: (open: boolean) => void
}

const TooltipContext = createContext<TooltipContextValue | null>(null)

function Tooltip({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return <TooltipContext.Provider value={{ open, setOpen }}>{children}</TooltipContext.Provider>
}

function TooltipTrigger({ ...props }: ComponentProps<'button'>) {
  const ctx = useContext(TooltipContext)
  return (
    <button
      type="button"
      onMouseEnter={() => ctx?.setOpen(true)}
      onMouseLeave={() => ctx?.setOpen(false)}
      {...props}
    />
  )
}

function TooltipContent({ className, ...props }: ComponentProps<'div'>) {
  const ctx = useContext(TooltipContext)
  if (!ctx?.open) return null
  return (
    <div
      className={cn('bg-foreground text-background mt-2 rounded-xl px-2 py-1 text-xs', className)}
      {...props}
    />
  )
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger }
