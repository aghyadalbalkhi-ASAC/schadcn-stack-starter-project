import { BriefcaseBusiness, Building2, Pencil, Phone, Wallet } from 'lucide-react'
import { FormattedMessage } from 'react-intl'

import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar'
import { Button } from '@/shared/ui/button'
import { Card, CardContent, CardTitle } from '@/shared/ui/card'

import type { Business } from '../types'

type BusinessesGridProps = {
  businesses: Business[]
  onViewProfile?: (businessId: string) => void
  onRequestUpdate?: (business: Business) => void
}

const saudiRiyalFormatter = new Intl.NumberFormat('en-SA', {
  style: 'currency',
  currency: 'SAR',
  currencyDisplay: 'code',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

function getInitials(name: string) {
  return name
    .split(' ')
    .map((segment) => segment[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function BusinessesGrid({
  businesses,
  onViewProfile,
  onRequestUpdate,
}: BusinessesGridProps) {
  return (
    <section
      id="businesses-grid"
      className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
      aria-label="Businesses list"
    >
      {businesses.length === 0 ? (
        <p className="text-muted-foreground col-span-full text-center text-sm sm:text-left">
          <FormattedMessage id="businesses.empty" />
        </p>
      ) : null}
      {businesses.map((business) => (
        <Card key={business.id} className="relative py-0 shadow-sm">
          <CardContent className="relative px-5 pb-6 pt-12">
            <Button
              variant="ghost"
              size="icon-sm"
              className="text-muted-foreground hover:text-foreground absolute top-3 right-3"
              aria-label={`Edit ${business.name}`}
              title={`Edit ${business.name}`}
              onClick={() => onRequestUpdate?.(business)}
            >
              <Pencil className="size-4" aria-hidden />
            </Button>

            <div className="flex flex-col items-center text-center">
              <div className="ring-primary/45 mx-auto mb-3 w-fit max-w-full rounded-full p-1 ring-2">
                <Avatar className="size-32 border-0 shadow-none after:hidden">
                  <AvatarImage src={business.avatarUrl} alt={business.name} />
                  <AvatarFallback className="text-3xl sm:text-4xl">
                    {getInitials(business.name)}
                  </AvatarFallback>
                </Avatar>
              </div>

              <CardTitle className="text-foreground text-base font-semibold tracking-tight">
                {business.name}
              </CardTitle>
              <p className="text-primary mt-1 text-xs font-semibold tracking-wide uppercase">
                <FormattedMessage id="businesses.title" />
              </p>

              <div className="mt-5 flex w-full flex-col gap-2">
                <div className="bg-muted/80 text-muted-foreground flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm">
                  <div className="flex items-center gap-2">
                    <Phone className="text-primary size-4 shrink-0" aria-hidden />
                    <span>
                      <FormattedMessage id="businesses.mobile" />
                    </span>
                  </div>
                  <span className="text-foreground">{business.mobile}</span>
                </div>

                <div className="bg-muted/80 text-muted-foreground flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm">
                  <div className="flex items-center gap-2">
                    <Building2 className="text-primary size-4 shrink-0" aria-hidden />
                    <span>
                      <FormattedMessage id="businesses.branches" />
                    </span>
                  </div>
                  <span className="text-foreground font-semibold">{business.branchCount}</span>
                </div>

                <div className="bg-muted/80 text-muted-foreground flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm">
                  <div className="flex items-center gap-2">
                    <BriefcaseBusiness className="text-primary size-4 shrink-0" aria-hidden />
                    <span>
                      <FormattedMessage id="businesses.jobs" />
                    </span>
                  </div>
                  <span className="text-foreground font-semibold">{business.jobsCount}</span>
                </div>

                <div className="bg-muted/80 text-muted-foreground flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm">
                  <div className="flex items-center gap-2">
                    <Wallet className="text-primary size-4 shrink-0" aria-hidden />
                    <span>
                      <FormattedMessage id="businesses.balance" />
                    </span>
                  </div>
                  <span className="text-foreground font-semibold">
                    {saudiRiyalFormatter.format(business.balanceSar)}
                  </span>
                </div>
              </div>

              <div className="mt-3 w-full">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={() => onViewProfile?.(business.id)}
                >
                  <FormattedMessage id="businesses.profile.cta" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </section>
  )
}
