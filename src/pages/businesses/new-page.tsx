import { useNavigate } from 'react-router-dom'
import { FormattedMessage } from 'react-intl'
import { toast } from 'sonner'

import { AddBusinessForm, MOCK_BUSINESSES, useBusinesses } from '@/features/businesses'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'

export function NewBusinessPage() {
  const navigate = useNavigate()
  const { addBusiness } = useBusinesses(MOCK_BUSINESSES)

  return (
    <div className="space-y-5">
      <Card className="py-0">
        <CardHeader className="border-b py-4">
          <CardTitle>
            <FormattedMessage id="businesses.add.title" />
          </CardTitle>
          <CardDescription>
            <FormattedMessage id="businesses.add.hint" />
          </CardDescription>
        </CardHeader>
        <CardContent className="py-4">
          <AddBusinessForm
            onCancel={() => navigate('/businesses')}
            onSubmit={(business) => {
              const created = addBusiness(business)
              toast.success('Business added successfully')
              navigate(`/businesses/${created.id}`)
            }}
          />
        </CardContent>
      </Card>
    </div>
  )
}
