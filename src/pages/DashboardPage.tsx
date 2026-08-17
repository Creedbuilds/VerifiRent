import { useMemo } from 'react'
import { useAuth } from '../app/AuthProvider'
import { Button } from '../shared/components/atoms/Button'

export const DashboardPage = () => {
  const { user, signOut, status } = useAuth()

  const welcomeText = useMemo(() => {
    if (!user?.email) return 'Welcome back to VerifiRent.'
    return `Welcome back, ${user.email}`
  }, [user?.email])

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <div className="container-default mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-[28px] border border-white/10 bg-[var(--bg-surface)] p-8 shadow-[0_28px_70px_rgba(0,0,0,0.25)]">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[var(--accent-secondary)]">Renter dashboard</p>
              <h1 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">{welcomeText}</h1>
              <p className="mt-3 max-w-2xl text-[var(--text-secondary)]">
                Manage your saved neighborhoods, review safety and walkability data, and keep every rental decision aligned with your goals.
              </p>
            </div>
            <Button variant="secondary" size="lg" onClick={signOut} disabled={status === 'loading'}>
              {status === 'loading' ? 'Signing out…' : 'Sign out'}
            </Button>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <article className="rounded-3xl border border-white/10 bg-[var(--bg-card)] p-6 shadow-[0_12px_40px_rgba(0,0,0,0.22)]">
              <h2 className="text-xl font-semibold text-white">Verified neighborhoods</h2>
              <p className="mt-3 text-[var(--text-secondary)]">Save your favorite areas, compare commute metrics, and watch trusted insights grow with every search.</p>
            </article>
            <article className="rounded-3xl border border-white/10 bg-[var(--bg-card)] p-6 shadow-[0_12px_40px_rgba(0,0,0,0.22)]">
              <h2 className="text-xl font-semibold text-white">Rental confidence</h2>
              <p className="mt-3 text-[var(--text-secondary)]">Access your rental scorecards, lease safety checks, and neighborhood trust ratings in one secure workspace.</p>
            </article>
          </div>
        </div>
      </div>
    </main>
  )
}
