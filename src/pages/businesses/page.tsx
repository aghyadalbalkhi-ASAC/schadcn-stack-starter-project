import {
  BusinessesFilters,
  BusinessesGrid,
  BusinessesPagination,
  MOCK_BUSINESSES,
  useBusinessFilters,
  useBusinesses,
} from '@/features/businesses'
import { useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { FormattedMessage } from 'react-intl'
import { useMemo, useState } from 'react'
import { toast } from 'sonner'

import { Button } from '@/shared/ui/button'

export function BusinessesPage() {
  const PAGE_SIZE_OPTIONS = [6, 9, 12]
  const navigate = useNavigate()
  const { businesses } = useBusinesses(MOCK_BUSINESSES)
  const filters = useBusinessFilters(businesses)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0])

  const totalPages = Math.max(1, Math.ceil(filters.filtered.length / pageSize))
  const currentPageSafe = Math.min(currentPage, totalPages)
  const paginatedBusinesses = useMemo(() => {
    const start = (currentPageSafe - 1) * pageSize
    return filters.filtered.slice(start, start + pageSize)
  }, [currentPageSafe, filters.filtered, pageSize])

  return (
    <div className="space-y-5 md:space-y-6">
      <div className="flex items-center justify-end">
        <Button type="button" className="h-8 gap-1.5" onClick={() => navigate('/businesses/new')}>
          <Plus className="size-4" aria-hidden />
          <FormattedMessage id="businesses.add.cta" />
        </Button>
      </div>
      <BusinessesFilters
        search={filters.search}
        onSearchChange={(value) => {
          filters.setSearch(value)
          setCurrentPage(1)
        }}
        branches={filters.branches}
        onBranchesChange={(value) => {
          filters.setBranches(value)
          setCurrentPage(1)
        }}
        jobs={filters.jobs}
        onJobsChange={(value) => {
          filters.setJobs(value)
          setCurrentPage(1)
        }}
        onReset={() => {
          filters.reset()
          setCurrentPage(1)
        }}
      />
      <BusinessesGrid
        businesses={paginatedBusinesses}
        onViewProfile={(businessId) => navigate(`/businesses/${businessId}`)}
        onRequestUpdate={() => {
          toast.success('Business updated successfully')
        }}
      />
      <BusinessesPagination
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
  )
}
