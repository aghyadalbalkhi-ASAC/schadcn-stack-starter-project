import { useMemo, useState, type CSSProperties } from 'react'
import { Calendar, dateFnsLocalizer, type Messages } from 'react-big-calendar'
import { addHours } from 'date-fns'
import { format, getDay, startOfWeek } from 'date-fns'
import { arSA, enUS } from 'date-fns/locale'
import { FormattedMessage, useIntl } from 'react-intl'

import { useLocale } from '@/app/providers/locale-provider'
import { Card, CardContent } from '@/shared/ui/card'
import { cn } from '@/shared/lib/utils'

import type { Job, JobStatus } from '../types'

const localizer = dateFnsLocalizer({
  format,
  startOfWeek,
  getDay,
  locales: { 'en-US': enUS, 'ar-SA': arSA },
})

export type JobCalendarEvent = {
  title: string
  start: Date
  end: Date
  resource: Job
}

type JobsCalendarProps = {
  jobs: Job[]
  isLoading: boolean
  className?: string
  onSelectJob?: (job: Job) => void
}

function statusEventColors(status: JobStatus): CSSProperties {
  switch (status) {
    case 'queued':
      return {
        backgroundColor: 'color-mix(in oklab, var(--surface-container-high) 100%, transparent)',
        color: 'var(--muted-foreground)',
        borderColor: 'color-mix(in oklab, var(--outline-variant) 35%, transparent)',
      }
    case 'running':
      return {
        backgroundColor: 'color-mix(in oklab, var(--primary) 14%, transparent)',
        color: 'var(--primary)',
        borderColor: 'color-mix(in oklab, var(--primary) 35%, transparent)',
      }
    case 'completed':
      return {
        backgroundColor: 'var(--tertiary-container)',
        color: 'var(--on-tertiary-container)',
        borderColor: 'color-mix(in oklab, var(--tertiary-container) 70%, black)',
      }
    case 'failed':
      return {
        backgroundColor: 'var(--secondary-container)',
        color: 'var(--on-secondary-container)',
        borderColor: 'color-mix(in oklab, var(--secondary-container) 70%, black)',
      }
    default:
      return {
        backgroundColor: 'var(--muted)',
        color: 'var(--foreground)',
        borderColor: 'transparent',
      }
  }
}

type JobsCalendarGridProps = {
  anchorDate: Date
  events: JobCalendarEvent[]
  calendarCulture: string
  dateFnsLocale: typeof enUS
  messages: Messages
  onSelectJob?: (job: Job) => void
}

function JobsCalendarGrid({
  anchorDate,
  events,
  calendarCulture,
  dateFnsLocale,
  messages,
  onSelectJob,
}: JobsCalendarGridProps) {
  const [calendarDate, setCalendarDate] = useState(anchorDate)

  return (
    <Calendar<JobCalendarEvent>
      className="h-full"
      culture={calendarCulture}
      localizer={localizer}
      events={events}
      startAccessor="start"
      endAccessor="end"
      date={calendarDate}
      defaultView="month"
      views={['month', 'week', 'day', 'agenda']}
      onNavigate={(newDate) => setCalendarDate(newDate)}
      onSelectEvent={(event) => onSelectJob?.(event.resource)}
      popup
      messages={messages}
      eventPropGetter={(event) => {
        const base = statusEventColors(event.resource.status)
        return {
          className: 'jobs-calendar-event',
          style: {
            ...base,
            borderWidth: 1,
            borderStyle: 'solid',
          },
        }
      }}
      formats={{
        agendaDateFormat: 'ccc MMM d',
        agendaTimeFormat: 'p',
        agendaTimeRangeFormat: ({ start, end }) =>
          `${format(start, 'p', { locale: dateFnsLocale })} – ${format(end, 'p', { locale: dateFnsLocale })}`,
      }}
    />
  )
}

export function JobsCalendar({ jobs, isLoading, className, onSelectJob }: JobsCalendarProps) {
  const intl = useIntl()
  const { locale } = useLocale()
  const calendarCulture = locale === 'ar' ? 'ar-SA' : 'en-US'
  const dateFnsLocale = locale === 'ar' ? arSA : enUS

  const events = useMemo((): JobCalendarEvent[] => {
    return jobs.map((job) => {
      const start = new Date(job.createdAt)
      return {
        title: job.title,
        start,
        end: addHours(start, 1),
        resource: job,
      }
    })
  }, [jobs])

  const messages = useMemo(
    () => ({
      next: intl.formatMessage({ id: 'dashboard.jobs.calendar.toolbar.next' }),
      previous: intl.formatMessage({ id: 'dashboard.jobs.calendar.toolbar.previous' }),
      today: intl.formatMessage({ id: 'dashboard.jobs.calendar.toolbar.today' }),
      month: intl.formatMessage({ id: 'dashboard.jobs.calendar.toolbar.month' }),
      week: intl.formatMessage({ id: 'dashboard.jobs.calendar.toolbar.week' }),
      day: intl.formatMessage({ id: 'dashboard.jobs.calendar.toolbar.day' }),
      agenda: intl.formatMessage({ id: 'dashboard.jobs.calendar.toolbar.agenda' }),
      noEventsInRange: intl.formatMessage({ id: 'dashboard.jobs.calendar.noEventsInRange' }),
      showMore: (count: number) =>
        intl.formatMessage({ id: 'dashboard.jobs.calendar.showMore' }, { count }),
    }),
    [intl],
  )

  /** Earliest event anchors the visible month; avoids opening on “latest only” while still in-range. */
  const anchorDate = useMemo(() => {
    if (events.length === 0) return new Date()
    return events.reduce(
      (earliest, e) => (e.start < earliest ? e.start : earliest),
      events[0].start,
    )
  }, [events])

  const calendarResetKey =
    events.length === 0 ? 'empty' : `${events.length}-${anchorDate.getTime()}`

  if (isLoading) {
    return (
      <Card className={cn('overflow-hidden', className)}>
        <CardContent className="text-muted-foreground px-4 py-12 text-center text-sm">
          <FormattedMessage id="dashboard.jobs.loading" />
        </CardContent>
      </Card>
    )
  }

  if (jobs.length === 0) {
    return (
      <Card className={cn('overflow-hidden', className)}>
        <CardContent className="text-muted-foreground px-4 py-12 text-center text-sm">
          <FormattedMessage id="dashboard.jobs.empty" />
        </CardContent>
      </Card>
    )
  }

  const statusLegend: { status: JobStatus; labelId: string }[] = [
    { status: 'queued', labelId: 'dashboard.jobs.status.queued' },
    { status: 'running', labelId: 'dashboard.jobs.status.running' },
    { status: 'completed', labelId: 'dashboard.jobs.status.completed' },
    { status: 'failed', labelId: 'dashboard.jobs.status.failed' },
  ]

  return (
    <Card className={cn('jobs-calendar-host overflow-hidden', className)}>
      <CardContent className="p-0">
        <div
          className="flex flex-wrap items-center gap-x-3 gap-y-2 border-border border-b px-3 py-2.5 md:px-4"
          aria-label={intl.formatMessage({ id: 'dashboard.jobs.calendar.legend.aria' })}
        >
          <span className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
            <FormattedMessage id="dashboard.jobs.calendar.legendHeading" />
          </span>
          <ul className="flex flex-wrap gap-2">
            {statusLegend.map(({ status, labelId }) => (
              <li key={status}>
                <span
                  className="jobs-calendar-legend-swatch inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium"
                  style={statusEventColors(status)}
                >
                  {intl.formatMessage({ id: labelId })}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="jobs-calendar-scroll-area h-[min(70vh,720px)] min-h-[420px] p-3 md:p-4">
          <JobsCalendarGrid
            key={calendarResetKey}
            anchorDate={anchorDate}
            events={events}
            calendarCulture={calendarCulture}
            dateFnsLocale={dateFnsLocale}
            messages={messages}
            onSelectJob={onSelectJob}
          />
        </div>
      </CardContent>
    </Card>
  )
}
