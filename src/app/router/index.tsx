import { createBrowserRouter, Navigate } from 'react-router-dom'

import { MainLayout } from '@/app/layouts/main-layout'
import { AppConfigPage } from '@/pages/app-config/page'
import { NewBusinessPage } from '@/pages/businesses/new-page'
import { BusinessesPage } from '@/pages/businesses/page'
import { BusinessProfilePage } from '@/pages/businesses/profile-page'
import { DashboardPage } from '@/pages/dashboard/page'
import { NotFoundPage } from '@/pages/not-found/page'
import { SettingsPage } from '@/pages/settings/page'
import { EmployeesPage } from '@/pages/users/page'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'employees', element: <EmployeesPage /> },
      { path: 'businesses', element: <BusinessesPage /> },
      { path: 'businesses/new', element: <NewBusinessPage /> },
      { path: 'businesses/:businessId', element: <BusinessProfilePage /> },
      { path: 'app-config', element: <AppConfigPage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
