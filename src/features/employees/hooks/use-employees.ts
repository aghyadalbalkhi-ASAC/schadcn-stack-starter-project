import { useState } from 'react'

import type { Employee } from '../types'

export function useEmployees(initialEmployees: Employee[]) {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees)

  const addEmployee = (payload: Omit<Employee, 'id'>) => {
    const newEmployee: Employee = {
      id: `emp-${Date.now()}`,
      ...payload,
    }
    setEmployees((prev) => [newEmployee, ...prev])
  }

  return {
    employees,
    addEmployee,
  }
}
