import { useMemo, useState } from 'react'

import type { Employee, GenderFilter, TriState } from '../types'

function digitsOnly(value: string) {
  return value.replace(/\D/g, '')
}

function employeeMatchesQuery(employee: Employee, query: string) {
  const q = query.trim().toLowerCase()
  if (!q) return true
  if (employee.name.toLowerCase().includes(q)) return true
  if (employee.email.toLowerCase().includes(q)) return true
  if (employee.mobile.toLowerCase().includes(q)) return true
  const mobileDigits = digitsOnly(employee.mobile)
  const queryDigits = digitsOnly(query)
  return queryDigits.length > 0 && mobileDigits.includes(queryDigits)
}

function matchesTriState(value: boolean, filter: TriState) {
  if (filter === 'all') return true
  if (filter === 'yes') return value === true
  return value === false
}

export function useEmployeeFilters(employees: Employee[]) {
  const [search, setSearch] = useState('')
  const [city, setCity] = useState<'all' | string>('all')
  const [healthCert, setHealthCert] = useState<TriState>('all')
  const [gender, setGender] = useState<GenderFilter>('all')
  const [marn, setMarn] = useState<TriState>('all')

  const filtered = useMemo(() => {
    return employees.filter((employee) => {
      if (!employeeMatchesQuery(employee, search)) return false
      if (city !== 'all' && employee.city !== city) return false
      if (!matchesTriState(employee.hasHealthCertificate, healthCert)) return false
      if (gender !== 'all' && employee.gender !== gender) return false
      if (!matchesTriState(employee.isMarn, marn)) return false
      return true
    })
  }, [employees, search, city, healthCert, gender, marn])

  const reset = () => {
    setSearch('')
    setCity('all')
    setHealthCert('all')
    setGender('all')
    setMarn('all')
  }

  return {
    search,
    setSearch,
    city,
    setCity,
    healthCert,
    setHealthCert,
    gender,
    setGender,
    marn,
    setMarn,
    filtered,
    reset,
  }
}
