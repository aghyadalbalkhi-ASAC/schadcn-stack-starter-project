import type * as React from 'react'

import { cn } from '@/shared/lib/utils'

type SliderProps = Omit<React.ComponentProps<'input'>, 'type' | 'value' | 'onChange'> & {
  value: number[]
  onValueChange: (value: number[]) => void
}

function Slider({ value, onValueChange, className, ...props }: SliderProps) {
  const current = value[0] ?? 0

  return (
    <input
      type="range"
      value={current}
      onChange={(event) => onValueChange([Number(event.target.value)])}
      className={cn('accent-primary h-2 w-full cursor-pointer', className)}
      {...props}
    />
  )
}

export { Slider }
