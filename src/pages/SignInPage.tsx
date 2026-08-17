import type { ChangeEvent, FormEvent } from 'react'
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Button } from '../shared/components/atoms/Button'
import { Input } from '../shared/components/atoms/Input'
import { useAuth } from '../app/AuthProvider'
import { ROUTES } from '../lib/routes'
import type { AuthCredentials } from '../types/auth'
import { AuthPageLayout } from '../features/auth/components/AuthPageLayout'

export const SignInPage = () => {
  const [formValues, setFormValues] = useState<AuthCredentials>({ email: '', password: '' })
  const [formError, setFormError] = useState<string | null>(null)
  const { signIn, status, error } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const fromPath = (location.state as { from?: Location })?.from?.pathname ?? ROUTES.dashboard

  const handleChange = (field: keyof AuthCredentials) => (event: ChangeEvent<HTMLInputElement>) => {
    setFormValues((current) => ({ ...current, [field]: event.target.value }))
    setFormError(null)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormError(null)

    if (!formValues.email || !formValues.password) {
      setFormError('Please enter both email and password.')
      return
    }

    const { error: authError } = await signIn(formValues)
    if (authError) {
      setFormError(authError)
      return
    }

    navigate(fromPath)
  }

  return (
    <AuthPageLayout
      title="Sign in to VerifiRent"
      subtitle="Access your neighborhood intelligence dashboard and stay in control of every rental move."
      footnote={
        <p className="text-sm text-[var(--text-secondary)]">
          New to VerifiRent?{' '}
          <Link to={ROUTES.createAccount} className="font-semibold text-[var(--accent-primary)] hover:text-[var(--brand-secondary)]">
            Create an account
          </Link>
        </p>
      }
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <Input
          label="Email"
          type="email"
          value={formValues.email}
          onChange={handleChange('email')}
          placeholder="you@example.com"
          autoComplete="email"
        />
        <Input
          label="Password"
          type="password"
          value={formValues.password}
          onChange={handleChange('password')}
          placeholder="Enter your secure password"
          autoComplete="current-password"
        />

        {formError || error ? (
          <div className="rounded-2xl border border-[#F87171] bg-[#6B1D1D]/20 px-4 py-3 text-sm text-[#FCA5A5]">
            {formError || error}
          </div>
        ) : null}

        <Button type="submit" size="lg" className="w-full" disabled={status === 'loading'}>
          {status === 'loading' ? 'Signing in...' : 'Sign in'}
        </Button>
      </form>
    </AuthPageLayout>
  )
}
