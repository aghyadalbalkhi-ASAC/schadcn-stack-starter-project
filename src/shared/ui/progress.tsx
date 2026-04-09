import { cn } from '@/shared/lib/utils'

type ProgressProps = {
  value?: number
  className?: string
}

function Progress({ value = 0, className }: ProgressProps) {
  const width = Math.max(0, Math.min(100, value))

  return (
    <div
      className={cn('bg-muted h-2 w-full overflow-hidden rounded-full', className)}
      role="progressbar"
    >
      <div className="bg-primary h-full transition-all" style={{ width: `${width}%` }} />
    </div>
  )
}

export { Progress }
