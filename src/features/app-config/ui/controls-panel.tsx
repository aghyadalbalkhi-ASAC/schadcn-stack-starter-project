import type { ReactNode } from 'react'

import { Card, CardContent } from '@/shared/ui/card'

type ControlsPanelProps = {
  children: ReactNode
}

export function ControlsPanel({ children }: ControlsPanelProps) {
  return (
    <Card className="py-0">
      <CardContent className="flex flex-wrap items-center gap-3 py-3">{children}</CardContent>
    </Card>
  )
}
