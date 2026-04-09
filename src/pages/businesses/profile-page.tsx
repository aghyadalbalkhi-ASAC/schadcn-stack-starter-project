import { Building2, FileText, Phone, Shapes, Wallet } from 'lucide-react'
import { FormattedMessage } from 'react-intl'
import { Link, useParams } from 'react-router-dom'

import { MOCK_BUSINESSES } from '@/features/businesses'
import { getAllBusinesses } from '@/features/businesses/businesses-store'
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar'
import { Button } from '@/shared/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'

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

export function BusinessProfilePage() {
  const { businessId } = useParams<{ businessId: string }>()
  const business = getAllBusinesses(MOCK_BUSINESSES).find((item) => item.id === businessId)

  if (!business) {
    return (
      <div className="space-y-4">
        <p className="text-muted-foreground">
          <FormattedMessage id="businesses.profile.notFound" />
        </p>
        <Button render={<Link to="/businesses" />} nativeButton={false} variant="outline">
          <FormattedMessage id="businesses.profile.back" />
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <Button render={<Link to="/businesses" />} nativeButton={false} variant="outline" size="sm">
        <FormattedMessage id="businesses.profile.back" />
      </Button>

      <Card className="py-0">
        <CardHeader className="flex-row items-center gap-4 border-b py-4">
          <Avatar className="size-16">
            <AvatarImage src={business.avatarUrl} alt={business.name} />
            <AvatarFallback className="font-semibold">{getInitials(business.name)}</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle>{business.name}</CardTitle>
            <p className="text-muted-foreground text-sm">
              <FormattedMessage id="businesses.profile.subtitle" />
            </p>
          </div>
        </CardHeader>
        <CardContent className="grid gap-3 py-4 sm:grid-cols-3">
          <div className="bg-muted/60 rounded-lg px-3 py-2">
            <p className="text-muted-foreground flex items-center gap-2 text-sm">
              <Building2 className="size-4" aria-hidden />
              <FormattedMessage id="businesses.branches" />
            </p>
            <p className="text-foreground mt-1 text-base font-semibold">{business.branchCount}</p>
          </div>
          <div className="bg-muted/60 rounded-lg px-3 py-2">
            <p className="text-muted-foreground flex items-center gap-2 text-sm">
              <Phone className="size-4" aria-hidden />
              <FormattedMessage id="businesses.mobile" />
            </p>
            <p className="text-foreground mt-1 text-base font-semibold">{business.mobile}</p>
          </div>
          <div className="bg-muted/60 rounded-lg px-3 py-2">
            <p className="text-muted-foreground flex items-center gap-2 text-sm">
              <Wallet className="size-4" aria-hidden />
              <FormattedMessage id="businesses.balance" />
            </p>
            <p className="text-foreground mt-1 text-base font-semibold">
              {saudiRiyalFormatter.format(business.balanceSar)}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="py-0">
        <CardHeader className="border-b py-4">
          <CardTitle>
            <FormattedMessage id="businesses.profile.detailsTitle" />
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 py-4 sm:grid-cols-2">
          <div className="bg-muted/60 rounded-lg px-3 py-2">
            <p className="text-muted-foreground text-xs">
              <FormattedMessage id="businesses.form.nameAr" />
            </p>
            <p className="text-foreground mt-1 text-sm font-semibold">{business.nameAr ?? '-'}</p>
          </div>
          <div className="bg-muted/60 rounded-lg px-3 py-2">
            <p className="text-muted-foreground text-xs">
              <FormattedMessage id="businesses.form.nameEn" />
            </p>
            <p className="text-foreground mt-1 text-sm font-semibold">{business.nameEn ?? '-'}</p>
          </div>
          <div className="bg-muted/60 rounded-lg px-3 py-2">
            <p className="text-muted-foreground text-xs">
              <FormattedMessage id="businesses.form.displayNameAr" />
            </p>
            <p className="text-foreground mt-1 text-sm font-semibold">
              {business.displayNameAr ?? '-'}
            </p>
          </div>
          <div className="bg-muted/60 rounded-lg px-3 py-2">
            <p className="text-muted-foreground text-xs">
              <FormattedMessage id="businesses.form.displayNameEn" />
            </p>
            <p className="text-foreground mt-1 text-sm font-semibold">
              {business.displayNameEn ?? business.name}
            </p>
          </div>
          <div className="bg-muted/60 rounded-lg px-3 py-2">
            <p className="text-muted-foreground text-xs">
              <FormattedMessage id="businesses.form.descriptionAr" />
            </p>
            <p className="text-foreground mt-1 text-sm">{business.descriptionAr ?? '-'}</p>
          </div>
          <div className="bg-muted/60 rounded-lg px-3 py-2">
            <p className="text-muted-foreground text-xs">
              <FormattedMessage id="businesses.form.descriptionEn" />
            </p>
            <p className="text-foreground mt-1 text-sm">{business.descriptionEn ?? '-'}</p>
          </div>
          <div className="bg-muted/60 rounded-lg px-3 py-2">
            <p className="text-muted-foreground text-xs">
              <FormattedMessage id="businesses.form.entityCode" />
            </p>
            <p className="text-foreground mt-1 text-sm font-semibold">
              {business.entityCode ?? '-'}
            </p>
          </div>
          <div className="bg-muted/60 rounded-lg px-3 py-2">
            <p className="text-muted-foreground flex items-center gap-1 text-xs">
              <Shapes className="size-3.5" aria-hidden />
              <FormattedMessage id="businesses.form.category" />
            </p>
            <p className="text-foreground mt-1 text-sm font-semibold">{business.category ?? '-'}</p>
          </div>
          <div className="bg-muted/60 rounded-lg px-3 py-2">
            <p className="text-muted-foreground flex items-center gap-1 text-xs">
              <FileText className="size-3.5" aria-hidden />
              <FormattedMessage id="businesses.form.logo" />
            </p>
            <p className="text-foreground mt-1 text-sm">{business.logoFileName ?? '-'}</p>
          </div>
          <div className="bg-muted/60 rounded-lg px-3 py-2">
            <p className="text-muted-foreground flex items-center gap-1 text-xs">
              <FileText className="size-3.5" aria-hidden />
              <FormattedMessage id="businesses.form.registrationDocument" />
            </p>
            <p className="text-foreground mt-1 text-sm">
              {business.registrationDocumentName ?? '-'}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
