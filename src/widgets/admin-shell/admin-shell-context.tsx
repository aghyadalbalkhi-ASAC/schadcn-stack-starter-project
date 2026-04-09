import { createContext, type ReactNode, useCallback, useContext, useMemo, useState } from 'react'

type AdminShellContextValue = {
  sidebarCollapsed: boolean
  setSidebarCollapsed: (value: boolean) => void
  toggleSidebarCollapsed: () => void
  mobileNavOpen: boolean
  setMobileNavOpen: (value: boolean) => void
  toggleMobileNav: () => void
}

const AdminShellContext = createContext<AdminShellContextValue | null>(null)

export function AdminShellProvider({ children }: { children: ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const toggleSidebarCollapsed = useCallback(() => {
    setSidebarCollapsed((c) => !c)
  }, [])

  const toggleMobileNav = useCallback(() => {
    setMobileNavOpen((o) => !o)
  }, [])

  const value = useMemo(
    () => ({
      sidebarCollapsed,
      setSidebarCollapsed,
      toggleSidebarCollapsed,
      mobileNavOpen,
      setMobileNavOpen,
      toggleMobileNav,
    }),
    [sidebarCollapsed, mobileNavOpen, toggleSidebarCollapsed, toggleMobileNav],
  )

  return <AdminShellContext.Provider value={value}>{children}</AdminShellContext.Provider>
}

/* Context hook must live next to provider for discoverability. */
// eslint-disable-next-line react-refresh/only-export-components -- hook + provider pair
export function useAdminShell() {
  const ctx = useContext(AdminShellContext)
  if (!ctx) {
    throw new Error('useAdminShell must be used within AdminShellProvider')
  }
  return ctx
}
