import { createContext, useContext, useState, type ComponentProps, type ReactNode } from 'react'

import { cn } from '@/shared/lib/utils'

type HoverCardContextValue = {
  open: boolean
  setOpen: (open: boolean) => void
}

const HoverCardContext = createContext<HoverCardContextValue | null>(null)

function HoverCard({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return <HoverCardContext.Provider value={{ open, setOpen }}>{children}</HoverCardContext.Provider>
}

function HoverCardTrigger({ ...props }: ComponentProps<'div'>) {
  const ctx = useContext(HoverCardContext)
  return (
    <div
      onMouseEnter={() => ctx?.setOpen(true)}
      onMouseLeave={() => ctx?.setOpen(false)}
      {...props}
    />
  )
}

function HoverCardContent({ className, ...props }: ComponentProps<'div'>) {
  const ctx = useContext(HoverCardContext)
  if (!ctx?.open) return null
  return (
    <div
      className={cn(
        'bg-popover text-popover-foreground mt-2 rounded-xl border border-border p-3 shadow-md',
        className,
      )}
      {...props}
    />
  )
}

export { HoverCard, HoverCardContent, HoverCardTrigger }
