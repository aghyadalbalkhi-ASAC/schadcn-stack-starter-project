import { FormattedMessage, useIntl } from 'react-intl'
import { Bell, LogOut, Menu, PanelLeftClose, PanelLeftOpen, User } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useMemo } from 'react'

import { adminNavSections } from '@/app/config/admin-nav'
import { MOCK_BUSINESSES } from '@/features/businesses'
import { getAllBusinesses } from '@/features/businesses/businesses-store'
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar'
import { Badge } from '@/shared/ui/badge'
import { Breadcrumb } from '@/shared/ui/breadcrumb'
import { Button } from '@/shared/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu'
import { cn } from '@/shared/lib/utils'
import { LanguageSwitcher } from '@/shared/ui/language-switcher'
import { ThemeToggle } from '@/shared/ui/theme-toggle'

import { useAdminShell } from './admin-shell-context'

/** Demo user — replace with auth context when wired. */
const DEMO_USER = {
  nameKey: 'layout.user.name',
  emailKey: 'layout.user.email',
  avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=AlexMorgan&backgroundColor=c0aede',
} as const

const NOTIFICATION_COUNT = 3

export function AdminHeader() {
  const intl = useIntl()
  const location = useLocation()
  const { sidebarCollapsed, toggleSidebarCollapsed, mobileNavOpen, toggleMobileNav } =
    useAdminShell()

  const userName = intl.formatMessage({ id: DEMO_USER.nameKey })
  const userEmail = intl.formatMessage({ id: DEMO_USER.emailKey })
  const currentNavItem = useMemo(() => {
    const allItems = adminNavSections.flatMap((section) => section.items)
    const exact = allItems.find((item) => item.path === location.pathname)
    if (exact) return exact
    return allItems.find(
      (item) => item.path !== '/dashboard' && location.pathname.startsWith(`${item.path}/`),
    )
  }, [location.pathname])
  const breadcrumbItems = useMemo(() => {
    const base = [{ label: intl.formatMessage({ id: 'layout.appName' }), to: '/dashboard' }]

    if (location.pathname === '/businesses/new') {
      return [
        ...base,
        { label: intl.formatMessage({ id: 'nav.businesses' }), to: '/businesses' },
        { label: intl.formatMessage({ id: 'businesses.add.title' }) },
      ]
    }

    const profileMatch = location.pathname.match(/^\/businesses\/([^/]+)$/)
    if (profileMatch) {
      const businessId = profileMatch[1]
      const business = getAllBusinesses(MOCK_BUSINESSES).find((item) => item.id === businessId)
      return [
        ...base,
        { label: intl.formatMessage({ id: 'nav.businesses' }), to: '/businesses' },
        {
          label:
            business?.displayNameEn ??
            business?.name ??
            intl.formatMessage({ id: 'businesses.profile.title' }),
        },
      ]
    }

    return [
      ...base,
      {
        label: intl.formatMessage({ id: currentNavItem?.labelKey ?? 'layout.tagline' }),
      },
    ]
  }, [currentNavItem?.labelKey, intl, location.pathname])

  return (
    <header
      className={cn(
        'relative z-50 flex h-14 shrink-0 items-center gap-2 px-3 backdrop-blur-[20px] md:px-4',
        'bg-surface-container-lowest/80 text-card-foreground',
      )}
    >
      <div className="flex items-center gap-1">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={toggleMobileNav}
          aria-expanded={mobileNavOpen}
          aria-controls="admin-sidebar"
          aria-label={intl.formatMessage({ id: 'layout.toggleNav' })}
        >
          <Menu className="size-5" aria-hidden />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="hidden md:inline-flex"
          onClick={toggleSidebarCollapsed}
          aria-expanded={!sidebarCollapsed}
          aria-controls="admin-sidebar"
          aria-label={intl.formatMessage({ id: 'layout.toggleSidebar' })}
        >
          {sidebarCollapsed ? (
            <PanelLeftOpen className="size-5" aria-hidden />
          ) : (
            <PanelLeftClose className="size-5" aria-hidden />
          )}
        </Button>
      </div>
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <h1 className="truncate text-base font-semibold tracking-tight">
          <FormattedMessage id="layout.appName" />
        </h1>
        <Breadcrumb className="hidden sm:block" items={breadcrumbItems} />
      </div>
      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        <LanguageSwitcher variant="compact" />
        <ThemeToggle />
        <div className="relative">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="relative"
            aria-label={intl.formatMessage(
              { id: 'layout.notifications.aria' },
              { count: NOTIFICATION_COUNT },
            )}
          >
            <Bell className="size-5" aria-hidden />
          </Button>
          {NOTIFICATION_COUNT > 0 ? (
            <Badge
              variant="secondary"
              className={cn(
                'pointer-events-none absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full border-transparent px-1 py-0 text-[10px] leading-none tabular-nums',
                'bg-(--paradise-pink) text-white',
              )}
            >
              {NOTIFICATION_COUNT > 9 ? '9+' : NOTIFICATION_COUNT}
            </Badge>
          ) : null}
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger
            className={cn(
              'flex max-w-[min(100%,14rem)] items-center gap-2 rounded-lg p-1.5',
              'outline-none select-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring',
            )}
            aria-label={intl.formatMessage({ id: 'layout.user.menuAria' })}
          >
            <Avatar>
              <AvatarImage src={DEMO_USER.avatarUrl} alt="" />
              <AvatarFallback className="text-xs font-medium">
                {intl.formatMessage({ id: 'layout.user.initials' })}
              </AvatarFallback>
            </Avatar>
            <div className="hidden min-w-0 flex-1 text-left sm:block">
              <p className="truncate text-sm leading-tight font-medium">{userName}</p>
              <p className="text-muted-foreground truncate text-xs leading-tight">{userEmail}</p>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col gap-0.5">
                  <span className="truncate text-sm font-medium">{userName}</span>
                  <span className="text-muted-foreground truncate text-xs">{userEmail}</span>
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="size-4" aria-hidden />
              <FormattedMessage id="layout.user.menuProfile" />
            </DropdownMenuItem>
            <DropdownMenuItem>
              <FormattedMessage id="layout.user.menuAccount" />
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <LogOut className="size-4" aria-hidden />
              <FormattedMessage id="layout.user.menuSignOut" />
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
