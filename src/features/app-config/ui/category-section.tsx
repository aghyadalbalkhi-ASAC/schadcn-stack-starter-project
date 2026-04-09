import type { ReactNode } from 'react'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'

import type { AppConfigCategory } from '../config/component-categories'

type CategorySectionProps = {
  category: AppConfigCategory
  children: ReactNode
}

export function CategorySection({ category, children }: CategorySectionProps) {
  return (
    <Card className="py-0">
      <CardHeader className="border-b py-4">
        <CardTitle>{category.title}</CardTitle>
        <CardDescription>{category.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 py-4">{children}</CardContent>
    </Card>
  )
}
