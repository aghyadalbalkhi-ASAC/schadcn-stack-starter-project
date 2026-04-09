import { mockJobs } from '../mock-jobs'
import type { Job } from '../types'

export async function fetchJobs(): Promise<Job[]> {
  await new Promise((r) => setTimeout(r, 280))
  return [...mockJobs]
}
