import type { ReactNode } from 'react'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'

type DemoFrameProps = {
  title: string
  description?: string
  controls?: ReactNode
  children: ReactNode
}

export function DemoFrame({ title, description, controls, children }: DemoFrameProps) {
  return (
    <Card className="py-0">
      <CardHeader className="border-b py-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle className="text-base">{title}</CardTitle>
            {description ? <CardDescription>{description}</CardDescription> : null}
          </div>
          {controls ? <div className="flex flex-wrap items-center gap-2">{controls}</div> : null}
        </div>
      </CardHeader>
      <CardContent className="py-4">{children}</CardContent>
    </Card>
  )
}
