import type { Business } from './types'

export const MOCK_BUSINESSES: Business[] = [
  {
    id: 'biz-001',
    name: 'Riyadh Tech Hub',
    avatarUrl: 'https://api.dicebear.com/9.x/shapes/svg?seed=RiyadhTechHub&backgroundColor=ecfeff',
    branchCount: 5,
    mobile: '+966 50 123 4567',
    jobsCount: 18,
    balanceSar: 124500.75,
  },
  {
    id: 'biz-002',
    name: 'Jeddah Logistics Co.',
    avatarUrl:
      'https://api.dicebear.com/9.x/shapes/svg?seed=JeddahLogistics&backgroundColor=f5f3ff',
    branchCount: 3,
    mobile: '+966 54 222 9988',
    jobsCount: 11,
    balanceSar: 87220,
  },
  {
    id: 'biz-003',
    name: 'Dammam Retail Group',
    avatarUrl: 'https://api.dicebear.com/9.x/shapes/svg?seed=DammamRetail&backgroundColor=ecfccb',
    branchCount: 7,
    mobile: '+966 55 987 1200',
    jobsCount: 26,
    balanceSar: 215980.5,
  },
  {
    id: 'biz-004',
    name: 'Madinah Services',
    avatarUrl:
      'https://api.dicebear.com/9.x/shapes/svg?seed=MadinahServices&backgroundColor=fee2e2',
    branchCount: 2,
    mobile: '+966 56 432 7788',
    jobsCount: 6,
    balanceSar: 45300,
  },
]
