import { useMemo, useState } from 'react'

import { createBusiness, getAllBusinesses } from '../businesses-store'
import type { Business } from '../types'

export function useBusinesses(initialBusinesses: Business[]) {
  const [businesses, setBusinesses] = useState<Business[]>(() =>
    getAllBusinesses(initialBusinesses),
  )

  const addBusiness = (payload: Omit<Business, 'id'>) => {
    const newBusiness = createBusiness(initialBusinesses, payload)
    setBusinesses((prev) => [newBusiness, ...prev])
    return newBusiness
  }

  const sortedBusinesses = useMemo(() => businesses, [businesses])

  return {
    businesses: sortedBusinesses,
    addBusiness,
  }
}
