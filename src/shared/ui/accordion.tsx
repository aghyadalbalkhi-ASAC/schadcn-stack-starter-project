import { ChevronDown } from 'lucide-react'
import { createContext, useContext, useState, type ComponentProps, type ReactNode } from 'react'

import { cn } from '@/shared/lib/utils'

type AccordionContextValue = {
  value: string | null
  setValue: (next: string | null) => void
}

const AccordionContext = createContext<AccordionContextValue | null>(null)

type AccordionProps = {
  type?: 'single'
  collapsible?: boolean
  defaultValue?: string
  children: ReactNode
  className?: string
}

function Accordion({ defaultValue, children, className }: AccordionProps) {
  const [value, setValue] = useState<string | null>(defaultValue ?? null)

  return (
    <AccordionContext.Provider value={{ value, setValue }}>
      <div className={cn('w-full', className)}>{children}</div>
    </AccordionContext.Provider>
  )
}

type AccordionItemProps = {
  value: string
  className?: string
  children: ReactNode
}

const AccordionItemContext = createContext<{ value: string } | null>(null)

function AccordionItem({ value, className, children }: AccordionItemProps) {
  return (
    <AccordionItemContext.Provider value={{ value }}>
      <div className={cn('border-b border-border', className)}>{children}</div>
    </AccordionItemContext.Provider>
  )
}

function AccordionTrigger({ className, children, ...props }: ComponentProps<'button'>) {
  const ctx = useContext(AccordionContext)
  const itemCtx = useContext(AccordionItemContext)
  const isOpen = ctx?.value === itemCtx?.value

  return (
    <button
      type="button"
      className={cn(
        'flex w-full items-center justify-between py-3 text-left text-sm font-medium',
        className,
      )}
      onClick={() => ctx?.setValue(isOpen ? null : (itemCtx?.value ?? null))}
      {...props}
    >
      {children}
      <ChevronDown className={cn('size-4 transition-transform', isOpen ? 'rotate-180' : '')} />
    </button>
  )
}

function AccordionContent({ className, ...props }: ComponentProps<'div'>) {
  const ctx = useContext(AccordionContext)
  const itemCtx = useContext(AccordionItemContext)
  const isOpen = ctx?.value === itemCtx?.value
  if (!isOpen) return null
  return <div className={cn('pb-3 text-sm', className)} {...props} />
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger }
