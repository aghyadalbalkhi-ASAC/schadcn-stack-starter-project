import { endOfDay, parseISO, startOfDay } from 'date-fns'
import { useMemo, useState } from 'react'

import type { Job } from '../types'

import type { JobStatusFilter } from './use-job-list-filters'

export function useJobCalendarFilters(jobs: Job[]) {
  const [client, setClient] = useState<string | 'all'>('all')
  const [status, setStatus] = useState<JobStatusFilter>('all')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')

  const filtered = useMemo(() => {
    return jobs.filter((job) => {
      if (status !== 'all' && job.status !== status) return false
      if (client !== 'all' && job.client !== client) return false

      const jobDate = new Date(job.createdAt)
      if (dateFrom) {
        const from = startOfDay(parseISO(dateFrom))
        if (jobDate < from) return false
      }
      if (dateTo) {
        const to = endOfDay(parseISO(dateTo))
        if (jobDate > to) return false
      }
      return true
    })
  }, [jobs, status, client, dateFrom, dateTo])

  const reset = () => {
    setClient('all')
    setStatus('all')
    setDateFrom('')
    setDateTo('')
  }

  return {
    client,
    setClient,
    status,
    setStatus,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    filtered,
    reset,
  }
}
