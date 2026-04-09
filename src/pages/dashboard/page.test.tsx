import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { DashboardPage } from '@/pages/dashboard/page'
import { LocaleIntlProvider } from '@/test/locale-intl-provider'

function renderDashboard() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  return render(
    <QueryClientProvider client={queryClient}>
      <LocaleIntlProvider>
        <DashboardPage />
      </LocaleIntlProvider>
    </QueryClientProvider>,
  )
}

describe('DashboardPage', () => {
  it('renders filters section', () => {
    renderDashboard()
    expect(screen.getByLabelText(/^search$/i)).toBeInTheDocument()
  })

  it('lists jobs in the table after loading', async () => {
    renderDashboard()
    await waitFor(() => {
      expect(screen.getByText('job-1042')).toBeInTheDocument()
    })
    const table = screen.getByRole('table')
    expect(within(table).getByRole('columnheader', { name: /^title$/i })).toBeInTheDocument()
  })

  it('switches to calendar view and shows jobs on the calendar', async () => {
    const user = userEvent.setup()
    renderDashboard()
    await waitFor(() => {
      expect(screen.getByText('job-1042')).toBeInTheDocument()
    })
    await user.click(screen.getByRole('button', { name: /^calendar$/i }))
    await waitFor(() => {
      expect(screen.queryByRole('table', { name: /background jobs/i })).not.toBeInTheDocument()
    })
    expect(screen.getByRole('table', { name: /month view/i })).toBeInTheDocument()
    expect(screen.getByText('Monthly invoice export')).toBeInTheDocument()
  })
})
