import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { toast } from 'sonner'

import type { Job } from '@/features/jobs/types'
import { useJobCalendarFilters } from '@/features/jobs/hooks/use-job-calendar-filters'
import { useJobListFilters } from '@/features/jobs/hooks/use-job-list-filters'
import { useJobs } from '@/features/jobs/hooks/use-jobs'
import {
  DashboardViewSwitch,
  type DashboardJobsView,
} from '@/features/jobs/ui/dashboard-view-switch'
import { JobDeleteConfirmDialog } from '@/features/jobs/ui/job-delete-confirm-dialog'
import { JobEditDialog } from '@/features/jobs/ui/job-edit-dialog'
import { JobDetailsDrawer } from '@/features/jobs/ui/job-details-drawer'
import { JobsCalendar } from '@/features/jobs/ui/jobs-calendar'
import { JobsCalendarFilters } from '@/features/jobs/ui/jobs-calendar-filters'
import { JobsFilters } from '@/features/jobs/ui/jobs-filters'
import { JobsPagination } from '@/features/jobs/ui/jobs-pagination'
import { JobsTable } from '@/features/jobs/ui/jobs-table'

export function DashboardPage() {
  const PAGE_SIZE_OPTIONS = [6, 9, 12]
  const queryClient = useQueryClient()
  const { data: jobs = [], isLoading } = useJobs()
  const listFilters = useJobListFilters(jobs)
  const calendarFilters = useJobCalendarFilters(jobs)
  const [jobsView, setJobsView] = useState<DashboardJobsView>('list')
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0])
  const [detailsJob, setDetailsJob] = useState<Job | null>(null)
  const [editTarget, setEditTarget] = useState<Job | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Job | null>(null)

  const deleteJobMutation = useMutation({
    mutationFn: async (jobId: string) => {
      await new Promise((r) => setTimeout(r, 400))
      return jobId
    },
    onSuccess: (jobId) => {
      queryClient.setQueryData<Job[]>(['jobs'], (prev) => prev?.filter((j) => j.id !== jobId) ?? [])
      toast.success('Job deleted successfully')
      setDeleteTarget(null)
      setDetailsJob((j) => (j?.id === jobId ? null : j))
    },
  })

  const updateJobMutation = useMutation({
    mutationFn: async (payload: {
      id: string
      values: Pick<Job, 'title' | 'client' | 'status' | 'priority'>
    }) => {
      await new Promise((r) => setTimeout(r, 600))
      return payload
    },
    onSuccess: ({ id, values }) => {
      queryClient.setQueryData<Job[]>(
        ['jobs'],
        (prev) => prev?.map((job) => (job.id === id ? { ...job, ...values } : job)) ?? [],
      )
      setDetailsJob((job) => (job?.id === id ? { ...job, ...values } : job))
      setEditTarget(null)
      toast.success('Job updated successfully')
    },
  })

  const clientOptions = useMemo(
    () => Array.from(new Set(jobs.map((j) => j.client))).sort((a, b) => a.localeCompare(b)),
    [jobs],
  )
  const totalPages = Math.max(1, Math.ceil(listFilters.filtered.length / pageSize))
  const currentPageSafe = Math.min(currentPage, totalPages)
  const paginatedJobs = useMemo(() => {
    const start = (currentPageSafe - 1) * pageSize
    return listFilters.filtered.slice(start, start + pageSize)
  }, [currentPageSafe, listFilters.filtered, pageSize])

  return (
    <div className="space-y-5 md:space-y-6">
      <div className="flex flex-col gap-4">
        <div className="flex justify-end">
          <DashboardViewSwitch
            value={jobsView}
            onValueChange={setJobsView}
            className="w-full sm:w-auto"
          />
        </div>
        {jobsView === 'list' ? (
          <JobsFilters
            search={listFilters.search}
            onSearchChange={(value) => {
              listFilters.setSearch(value)
              setCurrentPage(1)
            }}
            status={listFilters.status}
            onStatusChange={(value) => {
              listFilters.setStatus(value)
              setCurrentPage(1)
            }}
            priority={listFilters.priority}
            onPriorityChange={(value) => {
              listFilters.setPriority(value)
              setCurrentPage(1)
            }}
            onReset={() => {
              listFilters.reset()
              setCurrentPage(1)
            }}
          />
        ) : (
          <JobsCalendarFilters
            client={calendarFilters.client}
            onClientChange={calendarFilters.setClient}
            clientOptions={clientOptions}
            status={calendarFilters.status}
            onStatusChange={calendarFilters.setStatus}
            dateFrom={calendarFilters.dateFrom}
            onDateFromChange={calendarFilters.setDateFrom}
            dateTo={calendarFilters.dateTo}
            onDateToChange={calendarFilters.setDateTo}
            onReset={calendarFilters.reset}
          />
        )}
      </div>

      {jobsView === 'list' ? (
        <div className="space-y-4">
          <JobsTable
            jobs={paginatedJobs}
            isLoading={isLoading}
            onViewDetails={setDetailsJob}
            onRequestUpdate={setEditTarget}
            onRequestDelete={setDeleteTarget}
          />
          <JobsPagination
            currentPage={currentPageSafe}
            totalPages={totalPages}
            pageSize={pageSize}
            pageSizeOptions={PAGE_SIZE_OPTIONS}
            onPageChange={(page) => setCurrentPage(Math.max(1, Math.min(page, totalPages)))}
            onPageSizeChange={(size) => {
              setPageSize(size)
              setCurrentPage(1)
            }}
          />
        </div>
      ) : (
        <JobsCalendar
          jobs={calendarFilters.filtered}
          isLoading={isLoading}
          onSelectJob={setDetailsJob}
        />
      )}

      {detailsJob ? (
        <JobDetailsDrawer job={detailsJob} onClose={() => setDetailsJob(null)} />
      ) : null}

      <JobEditDialog
        job={editTarget}
        open={editTarget !== null}
        onOpenChange={(open) => !open && setEditTarget(null)}
        onSubmit={(values) => {
          if (!editTarget) return
          updateJobMutation.mutate({ id: editTarget.id, values })
        }}
        isPending={updateJobMutation.isPending}
      />

      <JobDeleteConfirmDialog
        job={deleteTarget}
        open={deleteTarget !== null}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteJobMutation.mutate(deleteTarget.id)}
        isPending={deleteJobMutation.isPending}
      />
    </div>
  )
}
