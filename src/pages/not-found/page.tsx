import { FormattedMessage } from 'react-intl'
import { Link } from 'react-router-dom'

import { Button } from '@/shared/ui/button'

export function NotFoundPage() {
  return (
    <div className="space-y-4">
      <p className="text-muted-foreground">
        <FormattedMessage id="notFound.body" />
      </p>
      <Button render={<Link to="/" />} nativeButton={false}>
        <FormattedMessage id="home.title" />
      </Button>
    </div>
  )
}
