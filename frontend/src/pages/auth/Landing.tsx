import type { ReactNode } from 'react'
import { ArrowRight, Building2, Search, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <header className="border-b border-white/[0.07]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-sm font-bold text-black">
              C
            </div>

            <div>
              <div className="text-sm font-semibold">CampusOne</div>
              <div className="text-[10px] text-zinc-600">Campus Lab One</div>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="rounded-xl px-4 py-2 text-xs font-medium text-zinc-400 hover:bg-white/[0.05] hover:text-white"
            >
              Log in
            </Link>

            <Link
              to="/signup"
              className="rounded-xl bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-zinc-200"
            >
              Get started
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-5 pb-24 pt-24 text-center md:pt-32">
          <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-zinc-500">
            <Sparkles size={12} />
            The campus platform
          </div>

          <h1 className="text-5xl font-semibold tracking-[-0.04em] text-white md:text-7xl">
            One campus.
            <br />
            Everything you need.
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-zinc-500 md:text-base">
            Discover your campus, stay informed, find opportunities, manage
            everyday college tasks, connect with students, and access useful
            campus services from one place.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/signup"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black"
            >
              Create your account
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/login"
              className="rounded-xl border border-white/[0.08] px-5 py-3 text-sm font-medium text-zinc-300 hover:bg-white/[0.04]"
            >
              Log in
            </Link>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-4 px-5 pb-24 md:grid-cols-3 md:px-8">
          <Feature
            icon={<Building2 size={18} />}
            title="Your campus"
            description="Select your college and campus to receive relevant information and services."
          />

          <Feature
            icon={<Search size={18} />}
            title="Everything connected"
            description="Events, opportunities, resources, marketplace, queues and more in one place."
          />

          <Feature
            icon={<ShieldCheck size={18} />}
            title="Trust matters"
            description="Official campus information is clearly separated from student community content."
          />
        </section>
      </main>

      <footer className="border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-8 text-[11px] text-zinc-600 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <span className="text-zinc-400">CampusOne</span> · A Campus Lab One
            product
          </div>

          <a
            href="mailto:campusone.platform@gmail.com"
            className="hover:text-zinc-300"
          >
            campusone.platform@gmail.com
          </a>
        </div>
      </footer>
    </div>
  )
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: ReactNode
  title: string
  description: string
}) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
      <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.05] text-zinc-400">
        {icon}
      </div>

      <h2 className="text-sm font-semibold text-zinc-200">{title}</h2>

      <p className="mt-2 text-xs leading-6 text-zinc-600">{description}</p>
    </div>
  )
}
