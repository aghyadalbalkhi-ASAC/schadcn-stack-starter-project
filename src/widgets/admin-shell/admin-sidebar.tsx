import { useIntl } from 'react-intl'
import { NavLink, useLocation } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'

import { adminNavSections } from '@/app/config/admin-nav'
import { cn } from '@/shared/lib/utils'

import { useAdminShell } from './admin-shell-context'

function defaultOpenSections() {
  return Object.fromEntries(adminNavSections.map((s) => [s.id, true] as const)) as Record<
    string,
    boolean
  >
}

export function AdminSidebar() {
  const intl = useIntl()
  const location = useLocation()
  const { sidebarCollapsed, mobileNavOpen, setMobileNavOpen } = useAdminShell()
  const [openSections, setOpenSections] = useState(defaultOpenSections)

  useEffect(() => {
    setMobileNavOpen(false)
  }, [location.pathname, setMobileNavOpen])

  const toggleSection = useCallback((id: string) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }))
  }, [])

  const desktopWidth = useMemo(
    () => (sidebarCollapsed ? 'md:w-[4.5rem]' : 'md:w-60'),
    [sidebarCollapsed],
  )

  return (
    <>
      {mobileNavOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-foreground/20 md:hidden"
          aria-label={intl.formatMessage({ id: 'layout.closeNav' })}
          onClick={() => setMobileNavOpen(false)}
        />
      ) : null}

      <aside
        id="admin-sidebar"
        className={cn(
          'fixed top-14 bottom-0 left-0 z-40 flex w-60 flex-col',
          'bg-sidebar text-sidebar-foreground transition-[transform,width] duration-200 ease-out',
          'md:static md:top-auto md:bottom-auto md:h-full md:min-h-0 md:translate-x-0',
          mobileNavOpen ? 'translate-x-0' : '-translate-x-full',
          desktopWidth,
        )}
      >
        <nav
          className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto p-3 pt-4"
          aria-label={intl.formatMessage({ id: 'layout.mainNav' })}
        >
          {adminNavSections.map((section, sectionIndex) => {
            const showSectionHeader = !sidebarCollapsed

            return (
              <div key={section.id} className="flex flex-col gap-0.5">
                {sectionIndex > 0 ? (
                  <div className={cn('my-6', sidebarCollapsed && 'mx-1')} aria-hidden />
                ) : null}
                {showSectionHeader ? (
                  <button
                    type="button"
                    onClick={() => toggleSection(section.id)}
                    className={cn(
                      'flex w-full items-center justify-between rounded-lg px-2 py-2 text-left text-xs font-semibold uppercase tracking-wide',
                      'text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                      'outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring',
                    )}
                    aria-expanded={openSections[section.id] !== false}
                  >
                    <span className="truncate">{intl.formatMessage({ id: section.labelKey })}</span>
                    <ChevronDown
                      className={cn(
                        'size-4 shrink-0 transition-transform',
                        openSections[section.id] === false && '-rotate-90',
                      )}
                      aria-hidden
                    />
                  </button>
                ) : null}
                <ul
                  className={cn(
                    'flex flex-col gap-0.5',
                    !sidebarCollapsed && openSections[section.id] === false && 'hidden',
                  )}
                >
                  {section.items.map((item) => {
                    const label = intl.formatMessage({ id: item.labelKey })
                    return (
                      <li key={item.path}>
                        <NavLink
                          to={item.path}
                          title={sidebarCollapsed ? label : undefined}
                          className={({ isActive }) =>
                            cn(
                              'flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium transition-colors',
                              'outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring/40',
                              isActive
                                ? 'bg-surface font-semibold text-primary'
                                : 'text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                              sidebarCollapsed && 'justify-center px-0',
                            )
                          }
                        >
                          <item.icon className="size-4.5 shrink-0" aria-hidden />
                          {!sidebarCollapsed ? <span className="truncate">{label}</span> : null}
                        </NavLink>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}
        </nav>
      </aside>
    </>
  )
}
