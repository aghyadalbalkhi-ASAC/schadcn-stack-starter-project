import type { ComponentProps } from 'react'

import { cn } from '@/shared/lib/utils'

function ButtonGroup({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="button-group"
      className={cn('inline-flex items-center gap-1', className)}
      {...props}
    />
  )
}

export { ButtonGroup }
