import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './AuthProvider'
import { ROUTES } from '../lib/routes'

interface ProtectedRouteProps {
  children: ReactNode
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { user, status } = useAuth()
  const location = useLocation()

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <span className="text-sm text-[var(--text-secondary)]">Loading secure access...</span>
      </div>
    )
  }

  if (!user) {
    return <Navigate to={ROUTES.signIn} state={{ from: location }} replace />
  }

  return children
}
