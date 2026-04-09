import { ChevronDown, Search } from 'lucide-react'
import { FormattedMessage, useIntl } from 'react-intl'
import { useEffect, useMemo, useRef, useState } from 'react'

import { Button } from '@/shared/ui/button'
import { Card, CardContent } from '@/shared/ui/card'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { SegmentedControl, type SegmentOption } from '@/shared/ui/segmented-control'
import { cn } from '@/shared/lib/utils'

import type { GenderFilter, TriState } from '../types'

type CityFilterProps = {
  value: 'all' | string
  onChange: (v: 'all' | string) => void
  cities: readonly string[]
  inputId: string
}

type EmployeesFiltersProps = {
  search: string
  onSearchChange: (value: string) => void
  city: 'all' | string
  onCityChange: (value: 'all' | string) => void
  healthCert: TriState
  onHealthCertChange: (value: TriState) => void
  gender: GenderFilter
  onGenderChange: (value: GenderFilter) => void
  marn: TriState
  onMarnChange: (value: TriState) => void
  onReset: () => void
  cityOptions: readonly string[]
}

function CityFilter({ value, onChange, cities, inputId }: CityFilterProps) {
  const intl = useIntl()
  const containerRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  const placeholder = intl.formatMessage({ id: 'users.filter.cityPlaceholder' })

  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [open])

  const filteredCities = useMemo(
    () => cities.filter((city) => city.toLowerCase().includes(query.trim().toLowerCase())),
    [cities, query],
  )

  const displayValue = open ? query : value === 'all' ? '' : value

  return (
    <div ref={containerRef} className="relative flex flex-col gap-2">
      <div
        className={cn(
          'border-[color-mix(in_oklab,var(--outline-variant)_20%,transparent)] bg-surface-container-low/40 dark:bg-input/25',
          'flex h-8 min-h-8 w-full min-w-0 items-stretch rounded-md border pr-0.5 pl-2.5 text-sm transition-colors',
          'focus-within:border-primary/40 focus-within:ring-2 focus-within:ring-primary/25',
        )}
      >
        <Input
          id={inputId}
          type="text"
          value={displayValue}
          placeholder={placeholder}
          autoComplete="off"
          aria-expanded={open}
          aria-controls="employees-city-listbox"
          aria-haspopup="listbox"
          role="combobox"
          className="border-0 bg-transparent shadow-none focus-visible:ring-0 dark:bg-transparent"
          onChange={(e) => {
            const nextValue = e.target.value
            setQuery(nextValue)
            setOpen(true)
            if (nextValue.trim() === '') onChange('all')
          }}
          onFocus={() => {
            setOpen(true)
            setQuery(value === 'all' ? '' : value)
          }}
        />
        <button
          type="button"
          tabIndex={-1}
          className="text-muted-foreground hover:text-foreground inline-flex shrink-0 items-center justify-center rounded-md px-2 outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          aria-label={intl.formatMessage({ id: 'users.filter.city' })}
          onClick={() => {
            setOpen((isOpen) => !isOpen)
            if (!open) setQuery(value === 'all' ? '' : value)
          }}
        >
          <ChevronDown className="size-4" aria-hidden />
        </button>
      </div>

      {open ? (
        <ul
          id="employees-city-listbox"
          role="listbox"
          className="border-border bg-popover text-popover-foreground absolute top-full right-0 left-0 z-50 mt-1 max-h-52 overflow-auto rounded-xl border py-1 shadow-md ring-1 ring-foreground/10"
        >
          <li role="presentation">
            <button
              type="button"
              role="option"
              aria-selected={value === 'all'}
              className="hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground flex w-full px-3 py-2.5 text-left text-sm outline-none"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                onChange('all')
                setQuery('')
                setOpen(false)
              }}
            >
              <FormattedMessage id="users.filter.allCities" />
            </button>
          </li>
          {filteredCities.map((city) => (
            <li key={city} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={value === city}
                className="hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground flex w-full px-3 py-2.5 text-left text-sm outline-none"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  onChange(city)
                  setQuery('')
                  setOpen(false)
                }}
              >
                {city}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export function EmployeesFilters({
  search,
  onSearchChange,
  city,
  onCityChange,
  healthCert,
  onHealthCertChange,
  gender,
  onGenderChange,
  marn,
  onMarnChange,
  onReset,
  cityOptions,
}: EmployeesFiltersProps) {
  const intl = useIntl()

  const triOptions: SegmentOption<TriState>[] = [
    { value: 'all', label: intl.formatMessage({ id: 'users.filter.all' }) },
    { value: 'yes', label: intl.formatMessage({ id: 'users.filter.yes' }) },
    { value: 'no', label: intl.formatMessage({ id: 'users.filter.no' }) },
  ]

  const genderOptions: SegmentOption<GenderFilter>[] = [
    { value: 'all', label: intl.formatMessage({ id: 'users.filter.all' }) },
    { value: 'male', label: intl.formatMessage({ id: 'users.filter.male' }) },
    { value: 'female', label: intl.formatMessage({ id: 'users.filter.female' }) },
  ]

  return (
    <Card size="sm" className="gap-0 py-0">
      <CardContent className="space-y-3 p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/40 pb-2">
          <span className="text-sm font-semibold">
            <FormattedMessage id="users.filter.panelTitle" />
          </span>
          <Button
            type="button"
            variant="ghost"
            size="xs"
            className="h-7 shrink-0"
            onClick={onReset}
          >
            <FormattedMessage id="users.filter.reset" />
          </Button>
        </div>

        <div className="grid min-w-0 gap-3 sm:grid-cols-2 xl:grid-cols-12 xl:items-end">
          <div className="flex min-w-0 flex-col gap-1 sm:col-span-1 xl:col-span-3">
            <Label
              htmlFor="employees-filter-search"
              className="text-muted-foreground text-xs font-medium"
            >
              <FormattedMessage id="users.filter.search" />
            </Label>
            <div className="relative">
              <Search
                className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2"
                aria-hidden
              />
              <Input
                id="employees-filter-search"
                type="search"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={intl.formatMessage({ id: 'users.filter.searchPlaceholder' })}
                autoComplete="off"
                className="border-[color-mix(in_oklab,var(--outline-variant)_20%,transparent)] bg-surface-container-low/40 h-8 w-full pl-8 text-sm dark:bg-input/25"
                aria-controls="employees-grid"
              />
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-1 sm:col-span-1 xl:col-span-3">
            <Label
              htmlFor="employees-filter-city"
              className="text-muted-foreground text-xs font-medium"
            >
              <FormattedMessage id="users.filter.city" />
            </Label>
            <CityFilter
              inputId="employees-filter-city"
              value={city}
              onChange={onCityChange}
              cities={cityOptions}
            />
          </div>

          <div className="flex min-w-0 flex-col gap-1 sm:col-span-1 xl:col-span-2">
            <span className="text-muted-foreground text-xs font-medium leading-tight">
              <FormattedMessage id="users.filter.healthCert" />
            </span>
            <SegmentedControl
              className="sm:flex-nowrap"
              value={healthCert}
              onChange={onHealthCertChange}
              options={triOptions}
              aria-label={intl.formatMessage({ id: 'users.filter.healthCert' })}
            />
          </div>

          <div className="flex min-w-0 flex-col gap-1 sm:col-span-1 xl:col-span-2">
            <span className="text-muted-foreground text-xs font-medium leading-tight">
              <FormattedMessage id="users.filter.gender" />
            </span>
            <SegmentedControl
              className="sm:flex-nowrap"
              value={gender}
              onChange={onGenderChange}
              options={genderOptions}
              aria-label={intl.formatMessage({ id: 'users.filter.gender' })}
            />
          </div>

          <div className="flex min-w-0 flex-col gap-1 sm:col-span-2 xl:col-span-2">
            <span className="text-muted-foreground text-xs font-medium leading-tight">
              <FormattedMessage id="users.filter.marn" />
            </span>
            <SegmentedControl
              className="sm:flex-nowrap"
              value={marn}
              onChange={onMarnChange}
              options={triOptions}
              aria-label={intl.formatMessage({ id: 'users.filter.marn' })}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
