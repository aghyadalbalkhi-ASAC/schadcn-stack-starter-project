export type JobStatus = 'queued' | 'running' | 'completed' | 'failed'

export type Job = {
  id: string
  title: string
  client: string
  status: JobStatus
  createdAt: string
  priority: 'low' | 'normal' | 'high'
}
