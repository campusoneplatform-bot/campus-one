import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#09090b] to-[#0c0c0f] text-white">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-20 text-center">
          <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-6xl">
            Welcome to CampusOne
          </h1>
          <p className="mb-8 text-xl text-zinc-400">
            Your all-in-one campus management platform
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-black hover:bg-zinc-200 transition"
            >
              Login
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 font-semibold hover:bg-white/10 transition"
            >
              Sign Up
            </Link>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-lg border border-white/10 bg-white/5 p-6">
            <h3 className="mb-2 font-semibold text-lg">Campus Hub</h3>
            <p className="text-sm text-zinc-400">
              Access campus resources, announcements, and opportunities in one place.
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-6">
            <h3 className="mb-2 font-semibold text-lg">Student Network</h3>
            <p className="text-sm text-zinc-400">
              Connect with fellow students, join clubs, and explore skill exchanges.
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-6">
            <h3 className="mb-2 font-semibold text-lg">Career Support</h3>
            <p className="text-sm text-zinc-400">
              Access placement resources, internships, and career development tools.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
