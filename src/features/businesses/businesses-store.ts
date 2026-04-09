import type { Business } from './types'

const STORAGE_KEY = 'app.businesses.custom'

function canUseStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

function readCustomBusinesses(): Business[] {
  if (!canUseStorage()) return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? (parsed as Business[]) : []
  } catch {
    return []
  }
}

function writeCustomBusinesses(businesses: Business[]) {
  if (!canUseStorage()) return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(businesses))
}

export function getAllBusinesses(initialBusinesses: Business[]) {
  return [...readCustomBusinesses(), ...initialBusinesses]
}

export function createBusiness(initialBusinesses: Business[], payload: Omit<Business, 'id'>) {
  const newBusiness: Business = {
    id: `biz-${Date.now()}`,
    ...payload,
  }

  const existing = getAllBusinesses(initialBusinesses)
  const nextCustom = [
    newBusiness,
    ...existing.filter((item) => !initialBusinesses.some((seed) => seed.id === item.id)),
  ]
  writeCustomBusinesses(nextCustom)
  return newBusiness
}
