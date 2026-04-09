import type * as React from 'react'

import { cn } from '@/shared/lib/utils'

type RadioGroupProps = React.ComponentProps<'div'> & {
  value: string
  onValueChange: (value: string) => void
}

function RadioGroup({ value, onValueChange, className, ...props }: RadioGroupProps) {
  void onValueChange
  return (
    <div
      className={cn('grid gap-2', className)}
      {...props}
      data-value={value}
      data-slot="radio-group"
    />
  )
}

type RadioGroupItemProps = Omit<React.ComponentProps<'input'>, 'type'> & {
  value: string
  checked?: boolean
  onCheckedChange?: (next: boolean) => void
}

function RadioGroupItem({
  className,
  checked,
  value,
  onCheckedChange,
  ...props
}: RadioGroupItemProps) {
  return (
    <input
      type="radio"
      value={value}
      checked={checked}
      onChange={(event) => onCheckedChange?.(event.target.checked)}
      className={cn('text-primary accent-primary size-4', className)}
      {...props}
    />
  )
}

export { RadioGroup, RadioGroupItem }
