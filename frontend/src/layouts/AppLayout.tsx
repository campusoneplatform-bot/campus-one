import { NavLink, Outlet } from 'react-router-dom'
import {
  Bell,
  BookOpen,
  Building2,
  CalendarDays,
  ChevronDown,
  CircleHelp,
  Compass,
  LayoutDashboard,
  MapPin,
  Menu,
  Search,
  Settings,
  Shield,
  ShoppingBag,
  Sparkles,
  Ticket,
  UserRound,
  Users,
  X,
} from 'lucide-react'
import { useState } from 'react'

const primaryNavigation = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Campus', to: '/campus', icon: Building2 },
  { label: 'Announcements', to: '/announcements', icon: Bell },
  { label: 'Events', to: '/events', icon: CalendarDays },
  { label: 'Opportunities', to: '/opportunities', icon: Sparkles },
  { label: 'Lost & Found', to: '/lost-found', icon: Compass },
  { label: 'Skill Exchange', to: '/skills', icon: Users },
  { label: 'Queue', to: '/queue', icon: Ticket },
  { label: 'Safety', to: '/safety', icon: Shield },
  { label: 'Resources', to: '/resources', icon: BookOpen },
  { label: 'Marketplace', to: '/marketplace', icon: ShoppingBag },
  { label: 'Study Planner', to: '/study-planner', icon: BookOpen },
]

const secondaryNavigation = [
  { label: 'Search', to: '/search', icon: Search },
  { label: 'Notifications', to: '/notifications', icon: Bell },
  { label: 'Profile', to: '/profile', icon: UserRound },
  { label: 'Settings', to: '/settings', icon: Settings },
  { label: 'Help Desk', to: '/help-desk', icon: CircleHelp },
]

function Sidebar({ onClose }: { onClose?: () => void }) {
  return (
    <aside className="flex h-full w-[260px] shrink-0 flex-col border-r border-white/[0.07] bg-[#0c0c0f]">
      <div className="flex h-20 items-center justify-between border-b border-white/[0.07] px-5">
        <NavLink to="/dashboard" onClick={onClose} className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-sm font-bold text-black">
            C
          </div>
          <div>
            <div className="text-[15px] font-semibold tracking-tight text-white">
              CampusOne
            </div>
            <div className="text-[10px] text-zinc-500">Campus Lab One</div>
          </div>
        </NavLink>

        {onClose && (
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-zinc-500 hover:bg-white/[0.06] hover:text-white"
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-5">
        <div className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-600">
          Campus
        </div>

        <nav className="space-y-1">
          {primaryNavigation.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] transition ${
                  isActive
                    ? 'bg-white/[0.09] text-white'
                    : 'text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-200'
                }`
              }
            >
              <Icon size={17} strokeWidth={1.8} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mb-3 mt-8 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-600">
          Personal
        </div>

        <nav className="space-y-1">
          {secondaryNavigation.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] transition ${
                  isActive
                    ? 'bg-white/[0.09] text-white'
                    : 'text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-200'
                }`
              }
            >
              <Icon size={17} strokeWidth={1.8} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="border-t border-white/[0.07] p-4">
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-800 text-xs font-medium text-zinc-300">
              VK
            </div>
            <div className="min-w-0">
              <div className="truncate text-xs font-medium text-zinc-200">
                Student
              </div>
              <div className="truncate text-[10px] text-zinc-600">
                CampusOne account
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}

function Header({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="flex h-16 items-center gap-4 border-b border-white/[0.07] bg-[#09090b]/90 px-4 backdrop-blur-xl md:px-6">
      <button
        onClick={onMenu}
        className="rounded-lg p-2 text-zinc-500 hover:bg-white/[0.05] hover:text-white lg:hidden"
        aria-label="Open navigation"
      >
        <Menu size={20} />
      </button>

      <div className="relative max-w-xl flex-1">
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-600"
        />
        <input
          type="search"
          placeholder="Search your campus..."
          className="h-10 w-full rounded-xl border border-white/[0.07] bg-white/[0.025] pl-10 pr-4 text-sm text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-white/[0.14]"
        />
      </div>

      <button className="hidden items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2 text-xs text-zinc-400 hover:text-white sm:flex">
        <MapPin size={15} />
        <span>My Campus</span>
        <ChevronDown size={14} />
      </button>

      <button
        className="rounded-xl p-2.5 text-zinc-500 hover:bg-white/[0.05] hover:text-white"
        aria-label="Notifications"
      >
        <Bell size={18} />
      </button>

      <div className="hidden h-8 w-px bg-white/[0.07] sm:block" />

      <div className="hidden items-center gap-2 sm:flex">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800 text-[10px] font-semibold text-zinc-300">
          VK
        </div>
      </div>
    </header>
  )
}

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-[#09090b] text-zinc-100">
      <div className="hidden lg:flex">
        <Sidebar />
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            className="absolute inset-0 bg-black/70"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation overlay"
          />
          <div className="relative z-10">
            <Sidebar onClose={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <Header onMenu={() => setMobileOpen(true)} />

        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
