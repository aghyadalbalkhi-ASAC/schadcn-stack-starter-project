import { cn } from '@/shared/lib/utils'

export type SegmentedControlAccent =
  | 'default'
  | 'primary'
  | 'teal'
  | 'orange'
  | 'purple'
  | 'green'
  | 'sky'
  | 'lavender'
  | 'blue'

export type SegmentOption<T extends string> = {
  value: T
  label: string
}

const ACCENT_SELECTED: Record<SegmentedControlAccent, string> = {
  default:
    'bg-background text-foreground shadow-sm ring-1 ring-[color-mix(in_oklab,var(--outline-variant)_35%,transparent)]',
  primary:
    'bg-primary/12 font-semibold text-foreground shadow-sm ring-1 ring-primary/35 dark:bg-primary/18 dark:ring-primary/45',
  teal: 'bg-marn-support-teal/14 font-semibold text-foreground shadow-sm ring-1 ring-marn-support-teal/40 dark:bg-marn-support-teal/22 dark:ring-marn-support-teal/55',
  orange:
    'bg-marn-support-orange/14 font-semibold text-foreground shadow-sm ring-1 ring-marn-support-orange/40 dark:bg-marn-support-orange/22 dark:ring-marn-support-orange/55',
  purple:
    'bg-marn-support-purple/12 font-semibold text-foreground shadow-sm ring-1 ring-marn-support-purple/35 dark:bg-marn-support-purple/18 dark:ring-marn-support-purple/50',
  green:
    'bg-marn-support-green/14 font-semibold text-foreground shadow-sm ring-1 ring-marn-support-green/40 dark:bg-marn-support-green/22 dark:ring-marn-support-green/55',
  sky: 'bg-marn-support-sky-light/30 font-semibold text-foreground shadow-sm ring-1 ring-marn-support-sky-light/50 dark:bg-marn-support-sky-light/20 dark:ring-marn-support-sky-light/45',
  lavender:
    'bg-marn-support-lavender/45 font-semibold text-foreground shadow-sm ring-1 ring-marn-support-lavender/70 dark:bg-marn-support-lavender/25 dark:ring-marn-support-lavender/55',
  blue: 'bg-[#1178BD] font-semibold text-white shadow-sm ring-1 ring-[color-mix(in_oklab,#1178BD_55%,transparent)]',
}

type SegmentedControlProps<T extends string> = {
  value: T
  onChange: (value: T) => void
  options: SegmentOption<T>[]
  'aria-label'?: string
  /** Selected segment surface + ring; default is blue (#1178BD) with white label. */
  accent?: SegmentedControlAccent
  className?: string
}

export function SegmentedControl<T extends string>({
  value,
  onChange,
  options,
  'aria-label': ariaLabel,
  accent = 'blue',
  className,
}: SegmentedControlProps<T>) {
  const selectedClasses = ACCENT_SELECTED[accent]

  return (
    <div
      className={cn('bg-muted/60 flex w-full flex-wrap gap-0.5 rounded-lg p-0.5', className)}
      role="group"
      aria-label={ariaLabel}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={cn(
            'text-muted-foreground hover:text-foreground focus-visible:ring-primary/35 min-h-7 min-w-0 flex-1 rounded-md px-1.5 py-1 text-center text-xs font-medium transition-[color,box-shadow,background] outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-offset-background',
            value === option.value ? selectedClasses : 'hover:bg-background/70',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
