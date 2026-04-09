import { useQuery } from '@tanstack/react-query'

import { fetchJobs } from '../api/fetch-jobs'

export function useJobs() {
  return useQuery({
    queryKey: ['jobs'],
    queryFn: fetchJobs,
    staleTime: 60_000,
  })
}
