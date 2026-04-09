import { createContext, useContext, type ComponentProps, type ReactNode } from 'react'

import { cn } from '@/shared/lib/utils'

type TabsContextValue = {
  value: string
  onValueChange: (value: string) => void
}

const TabsContext = createContext<TabsContextValue | null>(null)

type TabsProps = {
  value: string
  onValueChange: (value: string) => void
  children: ReactNode
  className?: string
}

function Tabs({ value, onValueChange, children, className }: TabsProps) {
  return (
    <TabsContext.Provider value={{ value, onValueChange }}>
      <div className={cn('w-full', className)}>{children}</div>
    </TabsContext.Provider>
  )
}

function TabsList({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn('bg-muted inline-flex rounded-lg p-1 text-muted-foreground', className)}
      role="tablist"
      {...props}
    />
  )
}

type TabsTriggerProps = ComponentProps<'button'> & { value: string }

function TabsTrigger({ value, className, children, ...props }: TabsTriggerProps) {
  const ctx = useContext(TabsContext)
  const isActive = ctx?.value === value
  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      className={cn(
        'rounded-md px-3 py-1.5 text-sm transition-colors',
        isActive ? 'bg-background text-foreground shadow-sm' : 'hover:text-foreground',
        className,
      )}
      onClick={() => ctx?.onValueChange(value)}
      {...props}
    >
      {children}
    </button>
  )
}

type TabsContentProps = ComponentProps<'div'> & { value: string }

function TabsContent({ value, className, ...props }: TabsContentProps) {
  const ctx = useContext(TabsContext)
  if (ctx?.value !== value) return null
  return <div className={cn('mt-2', className)} role="tabpanel" {...props} />
}

export { Tabs, TabsContent, TabsList, TabsTrigger }
