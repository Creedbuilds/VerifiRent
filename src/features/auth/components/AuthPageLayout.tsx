import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../../../lib/routes'

interface AuthPageLayoutProps {
  title: string
  subtitle: string
  footnote: ReactNode
  children: ReactNode
}

export const AuthPageLayout = ({ title, subtitle, footnote, children }: AuthPageLayoutProps) => {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.22),_transparent_25%),_radial-gradient(circle_at_bottom_right,_rgba(124,255,107,0.16),_transparent_24%),_linear-gradient(180deg,_#03121F_0%,_#071B2D_45%,_#061523_100%)] text-[var(--text-primary)]">
      <div className="container-default grid min-h-screen place-items-center py-20">
        <div className="w-full max-w-md rounded-[32px] border border-white/10 bg-[rgba(8,18,33,0.88)] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          <div className="flex flex-col gap-2 text-center mb-8">
            <p className="text-sm uppercase tracking-[0.35em] text-[var(--accent-secondary)]">Secure access</p>
            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h1>
            <p className="text-sm leading-6 text-[var(--text-secondary)]">{subtitle}</p>
          </div>

          <div className="space-y-6">{children}</div>

          <div className="mt-8 text-center">{footnote}</div>

          <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-[var(--text-secondary)]">
            <p>
              Need help?{' '}
              <Link to={ROUTES.home} className="font-semibold text-[var(--accent-primary)] hover:text-[var(--brand-secondary)]">
                Back to VerifiRent
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
