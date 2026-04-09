import {
  Building2,
  LayoutDashboard,
  type LucideIcon,
  Settings,
  SlidersHorizontal,
  Users,
} from 'lucide-react'

export type AdminNavItem = {
  path: string
  labelKey: string
  icon: LucideIcon
}

export type AdminNavSection = {
  id: string
  labelKey: string
  items: AdminNavItem[]
}

export const adminNavSections: AdminNavSection[] = [
  {
    id: 'overview',
    labelKey: 'nav.section.overview',
    items: [
      {
        path: '/dashboard',
        labelKey: 'nav.dashboard',
        icon: LayoutDashboard,
      },
    ],
  },
  {
    id: 'management',
    labelKey: 'nav.section.management',
    items: [
      { path: '/employees', labelKey: 'nav.users', icon: Users },
      { path: '/businesses', labelKey: 'nav.businesses', icon: Building2 },
    ],
  },
  {
    id: 'system',
    labelKey: 'nav.section.system',
    items: [
      { path: '/app-config', labelKey: 'nav.appConfig', icon: SlidersHorizontal },
      { path: '/settings', labelKey: 'nav.settings', icon: Settings },
    ],
  },
]
