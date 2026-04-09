import {
  AddEmployeeDrawer,
  EmployeesFilters,
  EmployeesGrid,
  EmployeesPagination,
  MOCK_EMPLOYEES,
  useEmployeeFilters,
  useEmployees,
} from '@/features/employees'
import { toast } from 'sonner'
import { useMemo, useState } from 'react'
import { FormattedMessage } from 'react-intl'
import { Plus } from 'lucide-react'
import { Button } from '@/shared/ui/button'

export function EmployeesPage() {
  const PAGE_SIZE_OPTIONS = [6, 9, 12]
  const { employees, addEmployee } = useEmployees(MOCK_EMPLOYEES)
  const [showAddForm, setShowAddForm] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0])
  const filters = useEmployeeFilters(employees)
  const currentPageSafe = Math.min(
    currentPage,
    Math.max(1, Math.ceil(filters.filtered.length / pageSize)),
  )
  const paginatedEmployees = useMemo(() => {
    const start = (currentPageSafe - 1) * pageSize
    return filters.filtered.slice(start, start + pageSize)
  }, [currentPageSafe, filters.filtered, pageSize])
  const totalPages = Math.max(1, Math.ceil(filters.filtered.length / pageSize))
  const cityOptions = useMemo(
    () =>
      Array.from(new Set(employees.map((employee) => employee.city))).sort((a, b) =>
        a.localeCompare(b),
      ),
    [employees],
  )

  return (
    <div className="space-y-5 md:space-y-6">
      <div className="flex items-center justify-end">
        <Button type="button" className="h-8 gap-1.5" onClick={() => setShowAddForm(true)}>
          <Plus className="size-4" aria-hidden />
          <FormattedMessage id="users.add.cta" />
        </Button>
      </div>
      <EmployeesFilters
        search={filters.search}
        onSearchChange={(value) => {
          filters.setSearch(value)
          setCurrentPage(1)
        }}
        city={filters.city}
        onCityChange={(value) => {
          filters.setCity(value)
          setCurrentPage(1)
        }}
        healthCert={filters.healthCert}
        onHealthCertChange={(value) => {
          filters.setHealthCert(value)
          setCurrentPage(1)
        }}
        gender={filters.gender}
        onGenderChange={(value) => {
          filters.setGender(value)
          setCurrentPage(1)
        }}
        marn={filters.marn}
        onMarnChange={(value) => {
          filters.setMarn(value)
          setCurrentPage(1)
        }}
        onReset={() => {
          filters.reset()
          setCurrentPage(1)
        }}
        cityOptions={cityOptions}
      />
      <AddEmployeeDrawer
        open={showAddForm}
        cityOptions={cityOptions}
        onClose={() => setShowAddForm(false)}
        onSubmit={(employee) => {
          addEmployee(employee)
          toast.success('Employee added successfully')
          setCurrentPage(1)
          setShowAddForm(false)
        }}
      />
      <EmployeesGrid
        employees={paginatedEmployees}
        onRequestUpdate={() => {
          toast.success('Employee updated successfully')
        }}
      />
      <EmployeesPagination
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
