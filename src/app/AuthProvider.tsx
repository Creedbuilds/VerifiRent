import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { authService } from '../services/authService'
import type { AuthCredentials, AuthUser } from '../types/auth'

interface AuthContextValue {
  user: AuthUser | null
  status: 'loading' | 'idle'
  error: string | null
  signIn: (credentials: AuthCredentials) => Promise<{ user: AuthUser | null; error?: string }>
  signUp: (credentials: AuthCredentials) => Promise<{ user: AuthUser | null; error?: string }>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const mapUser = (user: { id: string; email: string | null } | null) =>
  user ? { id: user.id, email: user.email } : null

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [status, setStatus] = useState<'loading' | 'idle'>('loading')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true

    const initializeSession = async () => {
      const { data, error: sessionError } = await authService.getSession()
      if (!mounted) return

      const typedSessionError = sessionError as { message?: string } | null | undefined

      if (typedSessionError?.message) {
        setError(typedSessionError.message)
      } else {
        setUser(mapUser(data.session?.user ?? null))
      }

      setStatus('idle')
    }

    initializeSession()

    const { data: subscription } = authService.onAuthStateChange((_, session) => {
      if (!mounted) return
      setUser(mapUser(session?.user ?? null))
    })

    return () => {
      mounted = false
      subscription?.unsubscribe()
    }
  }, [])

  const signIn = async ({ email, password }: AuthCredentials) => {
    setStatus('loading')
    setError(null)
    const { data, error: authError } = await authService.signInWithEmail(email, password)
    const mappedUser = mapUser(data?.user ?? null)

    if (authError) {
      setError(authError.message)
    } else {
      setUser(mappedUser)
    }

    setStatus('idle')
    return { user: mappedUser, error: authError?.message }
  }

  const signUp = async ({ email, password }: AuthCredentials) => {
    setStatus('loading')
    setError(null)
    const { data, error: authError } = await authService.signUpWithEmail(email, password)
    const mappedUser = mapUser(data?.user ?? null)

    if (authError) {
      setError(authError.message)
    } else {
      setUser(mappedUser)
    }

    setStatus('idle')
    return { user: mappedUser, error: authError?.message }
  }

  const signOut = async () => {
    setStatus('loading')
    await authService.signOut()
    setUser(null)
    setStatus('idle')
  }

  const value = useMemo(
    () => ({ user, status, error, signIn, signUp, signOut }),
    [user, status, error],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
