import type { ChangeEvent, FormEvent } from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../shared/components/atoms/Button'
import { Input } from '../shared/components/atoms/Input'
import { useAuth } from '../app/AuthProvider'
import { ROUTES } from '../lib/routes'
import type { AuthCredentials } from '../types/auth'
import { AuthPageLayout } from '../features/auth/components/AuthPageLayout'

export const CreateAccountPage = () => {
  const [formValues, setFormValues] = useState<AuthCredentials>({ email: '', password: '' })
  const [formError, setFormError] = useState<string | null>(null)
  const { signUp, status, error } = useAuth()
  const navigate = useNavigate()

  const handleChange = (field: keyof AuthCredentials) => (event: ChangeEvent<HTMLInputElement>) => {
    setFormValues((current) => ({ ...current, [field]: event.target.value }))
    setFormError(null)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormError(null)

    if (!formValues.email || !formValues.password) {
      setFormError('Please enter your email and password.')
      return
    }

    const { error: signUpError } = await signUp(formValues)
    if (signUpError) {
      setFormError(signUpError)
      return
    }

    navigate(ROUTES.dashboard)
  }

  return (
    <AuthPageLayout
      title="Create your VerifiRent account"
      subtitle="Build renter confidence with secure access to verified neighborhood insights."
      footnote={
        <p className="text-sm text-[var(--text-secondary)]">
          Already registered?{' '}
          <Link to={ROUTES.signIn} className="font-semibold text-[var(--accent-primary)] hover:text-[var(--brand-secondary)]">
            Sign in
          </Link>
        </p>
      }
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <Input
          label="Work email"
          type="email"
          value={formValues.email}
          onChange={handleChange('email')}
          placeholder="hello@verifirent.com"
          autoComplete="email"
        />
        <Input
          label="Create password"
          type="password"
          value={formValues.password}
          onChange={handleChange('password')}
          placeholder="Choose a strong password"
          autoComplete="new-password"
        />

        {formError || error ? (
          <div className="rounded-2xl border border-[#F87171] bg-[#6B1D1D]/20 px-4 py-3 text-sm text-[#FCA5A5]">
            {formError || error}
          </div>
        ) : null}

        <Button type="submit" size="lg" className="w-full" disabled={status === 'loading'}>
          {status === 'loading' ? 'Creating account...' : 'Create account'}
        </Button>
      </form>
    </AuthPageLayout>
  )
}
