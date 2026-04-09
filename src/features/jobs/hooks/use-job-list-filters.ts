import { useMemo, useState } from 'react'

import type { Job, JobStatus } from '../types'

export type JobStatusFilter = JobStatus | 'all'

export function useJobListFilters(jobs: Job[]) {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<JobStatusFilter>('all')
  const [priority, setPriority] = useState<'all' | Job['priority']>('all')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return jobs.filter((job) => {
      if (status !== 'all' && job.status !== status) return false
      if (priority !== 'all' && job.priority !== priority) return false
      if (!q) return true
      const hay = `${job.id} ${job.title} ${job.client}`.toLowerCase()
      return hay.includes(q)
    })
  }, [jobs, search, status, priority])

  const reset = () => {
    setSearch('')
    setStatus('all')
    setPriority('all')
  }

  return {
    search,
    setSearch,
    status,
    setStatus,
    priority,
    setPriority,
    filtered,
    reset,
  }
}
