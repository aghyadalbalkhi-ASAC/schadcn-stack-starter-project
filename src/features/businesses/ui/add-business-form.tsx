import { type FormEvent, useState } from 'react'
import { FormattedMessage } from 'react-intl'
import { FileText, ImageUp } from 'lucide-react'

import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select'

import type { Business } from '../types'

type AddBusinessFormProps = {
  onCancel: () => void
  onSubmit: (business: Omit<Business, 'id'>) => void
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result ?? ''))
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsDataURL(file)
  })
}

export function AddBusinessForm({ onCancel, onSubmit }: AddBusinessFormProps) {
  const [nameAr, setNameAr] = useState('')
  const [nameEn, setNameEn] = useState('')
  const [displayNameAr, setDisplayNameAr] = useState('')
  const [displayNameEn, setDisplayNameEn] = useState('')
  const [descriptionAr, setDescriptionAr] = useState('')
  const [descriptionEn, setDescriptionEn] = useState('')
  const [entityCode, setEntityCode] = useState('')
  const [category, setCategory] = useState('human-resources')
  const [mobile, setMobile] = useState('')
  const [branchCount, setBranchCount] = useState('1')
  const [jobsCount, setJobsCount] = useState('0')
  const [balanceSar, setBalanceSar] = useState('0')
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [registrationDocumentFile, setRegistrationDocumentFile] = useState<File | null>(null)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (
      !nameAr.trim() ||
      !nameEn.trim() ||
      !displayNameAr.trim() ||
      !displayNameEn.trim() ||
      !descriptionAr.trim() ||
      !descriptionEn.trim() ||
      !entityCode.trim() ||
      !category.trim() ||
      !mobile.trim() ||
      !logoFile ||
      !registrationDocumentFile
    ) {
      return
    }

    const logoDataUrl = await readFileAsDataUrl(logoFile)

    onSubmit({
      name: displayNameEn.trim(),
      mobile: mobile.trim(),
      avatarUrl: logoDataUrl,
      branchCount: Math.max(0, Number(branchCount) || 0),
      jobsCount: Math.max(0, Number(jobsCount) || 0),
      balanceSar: Math.max(0, Number(balanceSar) || 0),
      nameAr: nameAr.trim(),
      nameEn: nameEn.trim(),
      displayNameAr: displayNameAr.trim(),
      displayNameEn: displayNameEn.trim(),
      descriptionAr: descriptionAr.trim(),
      descriptionEn: descriptionEn.trim(),
      entityCode: entityCode.trim(),
      category: category.trim(),
      logoFileName: logoFile.name,
      registrationDocumentName: registrationDocumentFile.name,
    })
  }

  return (
    <form className="grid gap-3 sm:grid-cols-2" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-1">
        <Label htmlFor="business-name-ar">
          <FormattedMessage id="businesses.form.nameAr" />
        </Label>
        <Input
          id="business-name-ar"
          value={nameAr}
          onChange={(e) => setNameAr(e.target.value)}
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="business-name-en">
          <FormattedMessage id="businesses.form.nameEn" />
        </Label>
        <Input
          id="business-name-en"
          value={nameEn}
          onChange={(e) => setNameEn(e.target.value)}
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="business-display-ar">
          <FormattedMessage id="businesses.form.displayNameAr" />
        </Label>
        <Input
          id="business-display-ar"
          value={displayNameAr}
          onChange={(e) => setDisplayNameAr(e.target.value)}
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="business-display-en">
          <FormattedMessage id="businesses.form.displayNameEn" />
        </Label>
        <Input
          id="business-display-en"
          value={displayNameEn}
          onChange={(e) => setDisplayNameEn(e.target.value)}
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="business-description-ar">
          <FormattedMessage id="businesses.form.descriptionAr" />
        </Label>
        <textarea
          id="business-description-ar"
          value={descriptionAr}
          onChange={(e) => setDescriptionAr(e.target.value)}
          className="border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring min-h-20 rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="business-description-en">
          <FormattedMessage id="businesses.form.descriptionEn" />
        </Label>
        <textarea
          id="business-description-en"
          value={descriptionEn}
          onChange={(e) => setDescriptionEn(e.target.value)}
          className="border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring min-h-20 rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          required
        />
      </div>

      <div className="flex flex-col gap-1 sm:col-span-2">
        <Label htmlFor="business-entity-code">
          <FormattedMessage id="businesses.form.entityCode" />
        </Label>
        <Input
          id="business-entity-code"
          value={entityCode}
          onChange={(e) => setEntityCode(e.target.value)}
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="business-category">
          <FormattedMessage id="businesses.form.category" />
        </Label>
        <Select
          value={category}
          onValueChange={(value) => {
            if (value) setCategory(value)
          }}
        >
          <SelectTrigger id="business-category" className="w-full" aria-required>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="human-resources">
              <FormattedMessage id="businesses.form.category.hr" />
            </SelectItem>
            <SelectItem value="logistics">
              <FormattedMessage id="businesses.form.category.logistics" />
            </SelectItem>
            <SelectItem value="retail">
              <FormattedMessage id="businesses.form.category.retail" />
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="business-logo">
          <FormattedMessage id="businesses.form.logo" />
        </Label>
        <label
          htmlFor="business-logo"
          className="border-primary/35 bg-muted/30 hover:bg-muted/50 hover:border-primary/55 flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-3 text-center transition-colors"
        >
          <ImageUp className="text-muted-foreground mb-2 size-5" aria-hidden />
          <p className="text-sm font-medium">
            <FormattedMessage id="businesses.form.logoUploadCta" />
          </p>
          <p className="text-muted-foreground text-xs">
            {logoFile ? logoFile.name : <FormattedMessage id="businesses.form.logoUploadHint" />}
          </p>
          <Input
            id="business-logo"
            type="file"
            accept="image/*"
            onChange={(e) => setLogoFile(e.target.files?.[0] ?? null)}
            className="sr-only"
            required
          />
        </label>
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="business-registration-doc">
          <FormattedMessage id="businesses.form.registrationDocument" />
        </Label>
        <label
          htmlFor="business-registration-doc"
          className="border-primary/35 bg-muted/30 hover:bg-muted/50 hover:border-primary/55 flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-3 text-center transition-colors"
        >
          <FileText className="text-muted-foreground mb-2 size-5" aria-hidden />
          <p className="text-sm font-medium">
            <FormattedMessage id="businesses.form.pdfUploadCta" />
          </p>
          <p className="text-muted-foreground text-xs">
            {registrationDocumentFile ? (
              registrationDocumentFile.name
            ) : (
              <FormattedMessage id="businesses.form.pdfUploadHint" />
            )}
          </p>
          <Input
            id="business-registration-doc"
            type="file"
            accept="application/pdf"
            onChange={(e) => setRegistrationDocumentFile(e.target.files?.[0] ?? null)}
            className="sr-only"
            required
          />
        </label>
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="business-mobile">
          <FormattedMessage id="businesses.form.mobile" />
        </Label>
        <Input
          id="business-mobile"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="business-branches">
          <FormattedMessage id="businesses.form.branches" />
        </Label>
        <Input
          id="business-branches"
          type="number"
          min={0}
          value={branchCount}
          onChange={(e) => setBranchCount(e.target.value)}
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="business-jobs">
          <FormattedMessage id="businesses.form.jobs" />
        </Label>
        <Input
          id="business-jobs"
          type="number"
          min={0}
          value={jobsCount}
          onChange={(e) => setJobsCount(e.target.value)}
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="business-balance">
          <FormattedMessage id="businesses.form.balance" />
        </Label>
        <Input
          id="business-balance"
          type="number"
          min={0}
          step="0.01"
          value={balanceSar}
          onChange={(e) => setBalanceSar(e.target.value)}
          required
        />
      </div>

      <div className="sm:col-span-2 flex items-center justify-end gap-2 border-t border-border/40 pt-3">
        <Button type="button" variant="ghost" onClick={onCancel}>
          <FormattedMessage id="businesses.form.cancel" />
        </Button>
        <Button type="submit">
          <FormattedMessage id="businesses.form.submit" />
        </Button>
      </div>
    </form>
  )
}
