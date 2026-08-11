import type { ReactNode } from 'react'

import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  Megaphone,
  Sparkles,
} from 'lucide-react'

const announcements = [
  {
    title: 'Semester examination registration',
    department: 'Examination Cell',
    time: '2 hours ago',
  },
  {
    title: 'Placement preparation workshop',
    department: 'Career Development',
    time: 'Yesterday',
  },
  {
    title: 'Library timings extended',
    department: 'Central Library',
    time: 'Yesterday',
  },
]

const events = [
  {
    title: 'Full Stack Development Workshop',
    date: 'Aug 14',
    time: '11:00 AM',
    venue: 'Seminar Hall A',
  },
  {
    title: 'Inter-college Hackathon',
    date: 'Aug 17',
    time: '9:00 AM',
    venue: 'Innovation Centre',
  },
  {
    title: 'Coding Club Meetup',
    date: 'Aug 19',
    time: '4:30 PM',
    venue: 'Lab 204',
  },
]

export default function Dashboard() {
  return (
    <div className="mx-auto w-full max-w-[1500px] px-5 py-7 md:px-8 lg:px-10">
      <div className="mb-8">
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-zinc-600">
          Monday, August 11
        </p>

        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
              Good morning, Student.
            </h1>
            <p className="mt-2 text-sm text-zinc-500">
              Here is what is happening around your campus.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <MapPin size={14} />
            <span>CampusOne Demo Campus</span>
          </div>
        </div>
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          icon={<Megaphone size={18} />}
          label="Announcements"
          value="8"
          detail="3 new today"
        />
        <MetricCard
          icon={<CalendarDays size={18} />}
          label="Upcoming events"
          value="5"
          detail="Next: tomorrow"
        />
        <MetricCard
          icon={<Sparkles size={18} />}
          label="Opportunities"
          value="12"
          detail="4 closing this week"
        />
        <MetricCard
          icon={<Clock3 size={18} />}
          label="Queue"
          value="#57"
          detail="32 min estimated"
        />
      </section>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <section className="rounded-2xl border border-white/[0.07] bg-white/[0.02]">
          <SectionHeader
            title="Announcements"
            action="View all"
            href="/announcements"
          />

          <div className="divide-y divide-white/[0.05]">
            {announcements.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between gap-4 px-5 py-4"
              >
                <div className="min-w-0">
                  <div className="mb-1 flex items-center gap-2">
                    <span className="rounded-md bg-white/[0.07] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-zinc-400">
                      Official
                    </span>
                    <span className="text-[11px] text-zinc-600">
                      {item.department}
                    </span>
                  </div>
                  <p className="truncate text-sm font-medium text-zinc-200">
                    {item.title}
                  </p>
                </div>

                <span className="shrink-0 text-[11px] text-zinc-600">
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-white/[0.07] bg-white/[0.02]">
          <SectionHeader title="Upcoming events" action="View all" href="/events" />

          <div className="divide-y divide-white/[0.05]">
            {events.map((event) => (
              <div key={event.title} className="flex gap-4 px-5 py-4">
                <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl bg-white/[0.05]">
                  <span className="text-[9px] uppercase text-zinc-600">
                    Aug
                  </span>
                  <span className="text-sm font-semibold text-zinc-300">
                    {event.date.split(' ')[1]}
                  </span>
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-zinc-200">
                    {event.title}
                  </p>
                  <p className="mt-1 text-xs text-zinc-600">
                    {event.time} · {event.venue}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="mt-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-zinc-200">
              Explore your campus
            </p>
            <p className="mt-1 text-xs text-zinc-600">
              Find services, resources, opportunities and student activities.
            </p>
          </div>

          <a
            href="/campus"
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white"
          >
            Open campus
            <ArrowUpRight size={14} />
          </a>
        </div>
      </section>
    </div>
  )
}

function MetricCard({
  icon,
  label,
  value,
  detail,
}: {
  icon: ReactNode
  label: string
  value: string
  detail: string
}) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
      <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.05] text-zinc-400">
        {icon}
      </div>

      <p className="text-xs text-zinc-600">{label}</p>
      <div className="mt-1 flex items-end justify-between gap-3">
        <p className="text-2xl font-semibold tracking-tight text-white">
          {value}
        </p>
        <p className="text-[10px] text-zinc-600">{detail}</p>
      </div>
    </div>
  )
}

function SectionHeader({
  title,
  action,
  href,
}: {
  title: string
  action: string
  href: string
}) {
  return (
    <div className="flex items-center justify-between border-b border-white/[0.05] px-5 py-4">
      <h2 className="text-sm font-semibold text-zinc-200">{title}</h2>
      <a href={href} className="text-[11px] text-zinc-600 hover:text-zinc-300">
        {action}
      </a>
    </div>
  )
}
