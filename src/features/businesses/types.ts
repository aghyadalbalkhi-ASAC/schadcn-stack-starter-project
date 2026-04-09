export type Business = {
  id: string
  name: string
  avatarUrl: string
  branchCount: number
  mobile: string
  jobsCount: number
  balanceSar: number
  nameAr?: string
  nameEn?: string
  displayNameAr?: string
  displayNameEn?: string
  descriptionAr?: string
  descriptionEn?: string
  entityCode?: string
  category?: string
  logoFileName?: string
  registrationDocumentName?: string
}

export type BranchesFilter = 'all' | 'small' | 'medium' | 'large'
export type JobsFilter = 'all' | 'low' | 'medium' | 'high'
