import type { ComponentProps } from 'react'

import { cn } from '@/shared/lib/utils'

function Command({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div className={cn('bg-popover rounded-xl border border-border p-2', className)} {...props} />
  )
}

function CommandInput({ className, ...props }: ComponentProps<'input'>) {
  return (
    <input
      className={cn('border-input mb-2 w-full rounded-md border px-2 py-1 text-sm', className)}
      {...props}
    />
  )
}

function CommandList({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('space-y-1', className)} {...props} />
}

function CommandGroup({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('space-y-1', className)} {...props} />
}

function CommandItem({ className, ...props }: ComponentProps<'button'>) {
  return (
    <button
      type="button"
      className={cn('hover:bg-muted w-full rounded-md px-2 py-1.5 text-left text-sm', className)}
      {...props}
    />
  )
}

function CommandEmpty({ className, ...props }: ComponentProps<'p'>) {
  return <p className={cn('text-muted-foreground p-2 text-sm', className)} {...props} />
}

export { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList }
