import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useMemo, useState } from 'react'

import { Button } from '@/shared/ui/button'
import { cn } from '@/shared/lib/utils'

type CalendarProps = {
  selected?: Date
  onSelect?: (date: Date) => void
  className?: string
}

function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

function daysInMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
}

export function Calendar({ selected, onSelect, className }: CalendarProps) {
  const [monthDate, setMonthDate] = useState(() => startOfMonth(selected ?? new Date()))
  const today = new Date()

  const days = useMemo(() => {
    const total = daysInMonth(monthDate)
    return Array.from(
      { length: total },
      (_, i) => new Date(monthDate.getFullYear(), monthDate.getMonth(), i + 1),
    )
  }, [monthDate])

  return (
    <div className={cn('rounded-lg border border-border p-3', className)}>
      <div className="mb-3 flex items-center justify-between">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={() =>
            setMonthDate(new Date(monthDate.getFullYear(), monthDate.getMonth() - 1, 1))
          }
        >
          <ChevronLeft className="size-4" />
        </Button>
        <p className="text-sm font-medium">
          {monthDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </p>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={() =>
            setMonthDate(new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 1))
          }
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map((date) => {
          const isSelected =
            selected &&
            selected.getFullYear() === date.getFullYear() &&
            selected.getMonth() === date.getMonth() &&
            selected.getDate() === date.getDate()
          const isToday =
            today.getFullYear() === date.getFullYear() &&
            today.getMonth() === date.getMonth() &&
            today.getDate() === date.getDate()
          return (
            <button
              key={date.toISOString()}
              type="button"
              className={cn(
                'hover:bg-muted rounded-md p-2 text-center text-xs transition-colors',
                isSelected ? 'bg-primary text-primary-foreground hover:bg-primary/90' : '',
                isToday && !isSelected ? 'ring-1 ring-ring' : '',
              )}
              onClick={() => onSelect?.(date)}
            >
              {date.getDate()}
            </button>
          )
        })}
      </div>
    </div>
  )
}
