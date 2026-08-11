import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('Please enter your email and password.')
      return
    }

    setLoading(true)

    try {
      const success = await login(email.trim(), password)

      if (!success) {
        setError('Incorrect email or password.')
        return
      }

      navigate('/dashboard')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthPage>
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.14em] text-zinc-600">
          Welcome back
        </p>

        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white">
          Log in to CampusOne
        </h1>

        <p className="mt-2 text-sm text-zinc-600">
          Continue to your campus dashboard.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Field
          label="Email"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="you@example.com"
        />

        <Field
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          placeholder="Enter your password"
        />

        {error && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/[0.06] px-4 py-3 text-xs text-red-400">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-semibold text-black hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Logging in...' : 'Log in'}
          {!loading && <ArrowRight size={16} />}
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-zinc-600">
        Don't have an account?{' '}
        <Link to="/signup" className="text-zinc-300 hover:text-white">
          Create one
        </Link>
      </p>
    </AuthPage>
  )
}

function AuthPage({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#09090b] px-5 py-10">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="mb-10 inline-flex items-center gap-2 text-xs text-zinc-600 hover:text-zinc-300"
        >
          <ArrowLeft size={14} />
          CampusOne
        </Link>

        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 md:p-8">
          {children}
        </div>

        <p className="mt-6 text-center text-[10px] text-zinc-700">
          A Campus Lab One product
        </p>
      </div>
    </div>
  )
}

function Field({
  label,
  type,
  value,
  onChange,
  placeholder,
}: {
  label: string
  type: string
  value: string
  onChange: (value: string) => void
  placeholder: string
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium text-zinc-400">
        {label}
      </span>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required
        className="h-11 w-full rounded-xl border border-white/[0.08] bg-black/20 px-3.5 text-sm text-zinc-200 outline-none placeholder:text-zinc-700 focus:border-white/[0.18]"
      />
    </label>
  )
}
