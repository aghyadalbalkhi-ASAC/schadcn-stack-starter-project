import type * as React from 'react'
import { Check } from 'lucide-react'

import { cn } from '@/shared/lib/utils'

type CheckboxProps = Omit<React.ComponentProps<'input'>, 'type'> & {
  checked?: boolean
}

function Checkbox({ className, checked, ...props }: CheckboxProps) {
  return (
    <label className="inline-flex items-center">
      <input type="checkbox" className="peer sr-only" checked={checked} {...props} />
      <span
        className={cn(
          'border-input bg-background ring-offset-background peer-focus-visible:ring-ring inline-flex size-4 items-center justify-center rounded-sm border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2',
          checked ? 'bg-primary border-primary text-primary-foreground' : '',
          className,
        )}
      >
        {checked ? <Check className="size-3" aria-hidden /> : null}
      </span>
    </label>
  )
}

export { Checkbox }
