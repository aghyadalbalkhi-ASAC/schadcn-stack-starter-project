export type Employee = {
  id: string
  name: string
  title: string
  email: string
  mobile: string
  imageUrl: string
  city: string
  hasHealthCertificate: boolean
  gender: 'male' | 'female'
  isMarn: boolean
}

export type TriState = 'all' | 'yes' | 'no'
export type GenderFilter = 'all' | 'male' | 'female'
