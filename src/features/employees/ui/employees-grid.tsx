import { Mail, Pencil, Phone } from 'lucide-react'
import { FormattedMessage } from 'react-intl'

import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar'
import { Button } from '@/shared/ui/button'
import { Card, CardContent } from '@/shared/ui/card'

import type { Employee } from '../types'

type EmployeesGridProps = {
  employees: Employee[]
  onRequestUpdate?: (employee: Employee) => void
}

function getInitials(name: string) {
  return name
    .split(' ')
    .map((segment) => segment[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function EmployeesGrid({ employees, onRequestUpdate }: EmployeesGridProps) {
  return (
    <section
      id="employees-grid"
      className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
      aria-label="Employee list"
    >
      {employees.length === 0 ? (
        <p className="text-muted-foreground col-span-full text-center text-sm sm:text-left">
          <FormattedMessage id="users.filter.empty" />
        </p>
      ) : null}
      {employees.map((employee) => (
        <Card key={employee.id} className="relative py-0 shadow-sm">
          <CardContent className="relative px-5 pb-6 pt-12">
            <Button
              variant="ghost"
              size="icon-sm"
              className="text-muted-foreground hover:text-foreground absolute top-3 right-3"
              aria-label={`Edit ${employee.name}`}
              title={`Edit ${employee.name}`}
              onClick={() => onRequestUpdate?.(employee)}
            >
              <Pencil className="size-4" aria-hidden />
            </Button>

            <div className="flex flex-col items-center text-center">
              <div className="ring-primary/45 mx-auto mb-3 w-fit max-w-full rounded-full p-1 ring-2">
                <Avatar className="size-32 border-0 shadow-none after:hidden sm:size-32 md:size-32">
                  <AvatarImage src={employee.imageUrl} alt={employee.name} />
                  <AvatarFallback className="text-3xl sm:text-4xl">
                    {getInitials(employee.name)}
                  </AvatarFallback>
                </Avatar>
              </div>

              <h2 className="text-foreground text-base font-semibold tracking-tight">
                {employee.name}
              </h2>
              <p className="text-primary mt-1 text-xs font-semibold tracking-wide uppercase">
                {employee.title}
              </p>

              <div className="mt-5 flex w-full flex-col gap-2">
                <div className="bg-muted/80 text-muted-foreground flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm">
                  <Mail className="text-primary size-4 shrink-0" aria-hidden />
                  <span className="text-foreground min-w-0 truncate">{employee.email}</span>
                </div>
                <div className="bg-muted/80 text-muted-foreground flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm">
                  <Phone className="text-primary size-4 shrink-0" aria-hidden />
                  <span className="text-foreground">{employee.mobile}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </section>
  )
}
