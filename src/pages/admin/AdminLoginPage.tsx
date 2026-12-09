import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { PageMeta } from '@/components/seo/PageMeta'
import { useAuth } from '@/context/AuthContext'

export function AdminLoginPage() {
  const { user, isLoading, login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  if (!isLoading && user) {
    return <Navigate to="/admin" replace />
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      await login(email.trim(), password)
      navigate('/admin', { replace: true })
    } catch {
      setError('Invalid email or password. Please check your credentials and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#f4f4f5] px-4 py-12 font-admin text-midnight">
      <PageMeta title="Admin Sign In" path="/admin/login" noIndex />
      <div className="w-full max-w-md rounded-3xl border border-midnight/10 bg-white p-8 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-midnight text-ivory">
            <Lock className="size-5" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-midnight/50">
              Ini Brown Studio
            </p>
            <h1 className="text-xl font-semibold text-midnight">Admin Sign In</h1>
          </div>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {error ? (
            <div
              className="rounded-2xl border border-crimson/25 bg-crimson/5 px-4 py-3 text-sm text-crimson"
              role="alert"
            >
              {error}
            </div>
          ) : null}

          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-midnight/80">Email</span>
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@inibrown.art"
              className="w-full rounded-xl border border-midnight/15 bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-sunset"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-midnight/80">Password</span>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-midnight/15 bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-sunset"
            />
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-midnight px-5 py-3 text-sm font-medium text-ivory transition-colors hover:bg-sunset disabled:opacity-60"
          >
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <div className="mt-6 border-t border-midnight/10 pt-5 text-center">
          <Link
            to="/"
            className="text-xs font-medium text-midnight/60 no-underline hover:text-midnight"
          >
            ← Back to public website
          </Link>
        </div>
      </div>
    </div>
  )
}
