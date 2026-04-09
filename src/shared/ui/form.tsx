import type { ComponentProps, ReactNode } from 'react'

import { cn } from '@/shared/lib/utils'

function Form({ className, ...props }: ComponentProps<'form'>) {
  return <form className={cn('space-y-4', className)} {...props} />
}

function FormItem({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('space-y-1.5', className)} {...props} />
}

function FormLabel({ className, ...props }: ComponentProps<'label'>) {
  return <label className={cn('text-sm font-medium', className)} {...props} />
}

function FormControl({ children }: { children: ReactNode }) {
  return <div>{children}</div>
}

function FormDescription({ className, ...props }: ComponentProps<'p'>) {
  return <p className={cn('text-muted-foreground text-xs', className)} {...props} />
}

function FormMessage({ className, ...props }: ComponentProps<'p'>) {
  return <p className={cn('text-destructive text-xs', className)} {...props} />
}

export { Form, FormControl, FormDescription, FormItem, FormLabel, FormMessage }
