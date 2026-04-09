import { useMemo, useState } from 'react'

import type { BranchesFilter, Business, JobsFilter } from '../types'

function digitsOnly(value: string) {
  return value.replace(/\D/g, '')
}

function businessMatchesQuery(business: Business, query: string) {
  const q = query.trim().toLowerCase()
  if (!q) return true
  if (business.name.toLowerCase().includes(q)) return true
  if (business.mobile.toLowerCase().includes(q)) return true
  const mobileDigits = digitsOnly(business.mobile)
  const queryDigits = digitsOnly(query)
  return queryDigits.length > 0 && mobileDigits.includes(queryDigits)
}

function matchesBranchesFilter(branchCount: number, filter: BranchesFilter) {
  if (filter === 'all') return true
  if (filter === 'small') return branchCount <= 2
  if (filter === 'medium') return branchCount >= 3 && branchCount <= 5
  return branchCount >= 6
}

function matchesJobsFilter(jobsCount: number, filter: JobsFilter) {
  if (filter === 'all') return true
  if (filter === 'low') return jobsCount <= 10
  if (filter === 'medium') return jobsCount >= 11 && jobsCount <= 20
  return jobsCount >= 21
}

export function useBusinessFilters(businesses: Business[]) {
  const [search, setSearch] = useState('')
  const [branches, setBranches] = useState<BranchesFilter>('all')
  const [jobs, setJobs] = useState<JobsFilter>('all')

  const filtered = useMemo(() => {
    return businesses.filter((business) => {
      if (!businessMatchesQuery(business, search)) return false
      if (!matchesBranchesFilter(business.branchCount, branches)) return false
      if (!matchesJobsFilter(business.jobsCount, jobs)) return false
      return true
    })
  }, [businesses, search, branches, jobs])

  const reset = () => {
    setSearch('')
    setBranches('all')
    setJobs('all')
  }

  return {
    search,
    setSearch,
    branches,
    setBranches,
    jobs,
    setJobs,
    filtered,
    reset,
  }
}
