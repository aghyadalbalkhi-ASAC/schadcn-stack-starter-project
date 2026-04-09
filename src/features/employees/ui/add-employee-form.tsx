import { type FormEvent, useState } from 'react'
import { FormattedMessage, useIntl } from 'react-intl'

import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select'

import type { Employee } from '../types'

type AddEmployeeFormProps = {
  cityOptions: readonly string[]
  onCancel: () => void
  onSubmit: (employee: Omit<Employee, 'id'>) => void
}

export function AddEmployeeForm({ cityOptions, onCancel, onSubmit }: AddEmployeeFormProps) {
  const intl = useIntl()
  const [name, setName] = useState('')
  const [title, setTitle] = useState('')
  const [email, setEmail] = useState('')
  const [mobile, setMobile] = useState('')
  const [city, setCity] = useState(cityOptions[0] ?? '')
  const [gender, setGender] = useState<'male' | 'female'>('male')
  const [hasHealthCertificate, setHasHealthCertificate] = useState(false)
  const [isMarn, setIsMarn] = useState(false)
  const [imageUrl, setImageUrl] = useState('https://i.pravatar.cc/320?img=14')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!name.trim() || !title.trim() || !email.trim() || !mobile.trim() || !city.trim()) return
    onSubmit({
      name: name.trim(),
      title: title.trim(),
      email: email.trim(),
      mobile: mobile.trim(),
      city: city.trim(),
      gender,
      hasHealthCertificate,
      isMarn,
      imageUrl: imageUrl.trim() || 'https://i.pravatar.cc/320?img=14',
    })
  }

  return (
    <form className="grid gap-3 sm:grid-cols-2" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-1">
        <Label htmlFor="employee-name">
          <FormattedMessage id="users.form.name" />
        </Label>
        <Input id="employee-name" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div className="flex flex-col gap-1">
        <Label htmlFor="employee-title">
          <FormattedMessage id="users.form.title" />
        </Label>
        <Input
          id="employee-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div className="flex flex-col gap-1">
        <Label htmlFor="employee-email">
          <FormattedMessage id="users.form.email" />
        </Label>
        <Input
          id="employee-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <div className="flex flex-col gap-1">
        <Label htmlFor="employee-mobile">
          <FormattedMessage id="users.form.mobile" />
        </Label>
        <Input
          id="employee-mobile"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          required
        />
      </div>
      <div className="flex flex-col gap-1">
        <Label htmlFor="employee-city">
          <FormattedMessage id="users.form.city" />
        </Label>
        <Input id="employee-city" value={city} onChange={(e) => setCity(e.target.value)} required />
      </div>
      <div className="flex flex-col gap-1">
        <Label htmlFor="employee-gender">
          <FormattedMessage id="users.form.gender" />
        </Label>
        <Select
          value={gender}
          onValueChange={(value) => setGender((value ?? 'male') as 'male' | 'female')}
        >
          <SelectTrigger id="employee-gender" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="male">{intl.formatMessage({ id: 'users.filter.male' })}</SelectItem>
            <SelectItem value="female">
              {intl.formatMessage({ id: 'users.filter.female' })}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex flex-col gap-1 sm:col-span-2">
        <Label htmlFor="employee-image">
          <FormattedMessage id="users.form.imageUrl" />
        </Label>
        <Input id="employee-image" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={hasHealthCertificate}
          onChange={(e) => setHasHealthCertificate(e.target.checked)}
        />
        <FormattedMessage id="users.form.healthCert" />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={isMarn} onChange={(e) => setIsMarn(e.target.checked)} />
        <FormattedMessage id="users.form.marn" />
      </label>
      <div className="sm:col-span-2 flex items-center justify-end gap-2 border-t border-border/40 pt-3">
        <Button type="button" variant="ghost" onClick={onCancel}>
          <FormattedMessage id="users.form.cancel" />
        </Button>
        <Button type="submit">
          <FormattedMessage id="users.form.submit" />
        </Button>
      </div>
    </form>
  )
}
