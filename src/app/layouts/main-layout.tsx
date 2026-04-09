import { Outlet } from 'react-router-dom'

import { AdminHeader, AdminShellProvider, AdminSidebar } from '@/widgets/admin-shell'

export function MainLayout() {
  return (
    <AdminShellProvider>
      <div className="bg-background text-foreground flex h-dvh min-h-0 flex-col overflow-hidden">
        <AdminHeader />
        <div className="flex min-h-0 flex-1">
          <AdminSidebar />
          <main
            id="admin-main"
            className="bg-background min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-y-contain p-4 md:p-6"
          >
            <Outlet />
          </main>
        </div>
      </div>
    </AdminShellProvider>
  )
}
