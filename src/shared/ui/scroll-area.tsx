import type { ComponentProps } from 'react'

import { cn } from '@/shared/lib/utils'

function ScrollArea({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('overflow-auto', className)} {...props} />
}

function ScrollBar({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('bg-muted rounded-full', className)} {...props} />
}

export { ScrollArea, ScrollBar }
