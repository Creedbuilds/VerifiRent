import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { Button } from '../../../shared/components/atoms/Button'
import { ROUTES } from '../../../lib/routes'

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Neighborhoods', href: '#neighborhoods' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
  { label: 'Blog', href: '#' },
  { label: 'Help', href: '#' },
]

interface NavbarProps {
  onReplayIntro?: () => void
}

export const Navbar: React.FC<NavbarProps> = ({ onReplayIntro }) => {
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('verifirent-theme') as 'dark' | 'light' | null
    if (savedTheme) {
      setTheme(savedTheme)
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark')
    } else {
      setTheme('light')
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')
    window.localStorage.setItem('verifirent-theme', theme)
  }, [theme])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) {
      return
    }

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileOpen])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const closeMobile = () => setMobileOpen(false)

  return (
    <>
      <header
        className="sticky top-4 z-40 w-full px-4 transition-all duration-300"
        role="banner">
        <nav className={[
            'mx-auto flex items-center justify-between gap-6 rounded-full border border-white/10 px-5 shadow-[0_24px_80px_rgba(0,0,0,0.16)] backdrop-blur-xl',
            scrolled ? 'bg-[var(--bg-primary)]/95' : 'bg-[var(--bg-primary)]/85',
          ].join(' ')}
          style={{ height: '72px', maxWidth: 'min(1240px, calc(100% - 1.5rem))' }}
          aria-label="Main navigation" >
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 shrink-0 group"
            aria-label="VerifiRent — Home">
            <div className="relative w-8 h-8">
              <svg viewBox="0 0 40 40" fill="none" className="w-full h-full" aria-hidden="true">
                <path d="M20 4C12.8 4 7 9.8 7 17C7 28 20 36 20 36C20 36 33 28 33 17C33 9.8 27.2 4 20 4Z"
                  stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                  fill="rgba(16,185,129,0.08)" />
                <path d="M14 18L18.5 22.5L26 14" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M5 15L20 3L35 15" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-[var(--text-primary)] font-mono leading-none">
                Verifi<span className="text-emerald-400">Rent</span>
              </span>
              <div className="text-[9px] text-slate-400 uppercase tracking-widest font-mono leading-none mt-0.5">
                Neighborhood Intelligence
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-1 list-none m-0 p-0" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium text-gray-400 hover:text-white rounded-lg transition-colors hover:bg-white/5" >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {/* {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200 transition hover:bg-emerald-500/20"
              >
                Replay intro
              </button>
            )} */}
            <button type="button"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label="Toggle theme"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 transition hover:bg-white/10">
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              {theme === 'dark' ? 'Light mode' : 'Dark mode'}
            </button>
            <Button
              variant="primary"
              size="lg"
              className="min-w-[180px]"
              type="button"
              onClick={() => navigate(ROUTES.createAccount)}
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="lg:hidden p-2 text-gray-400 hover:text-white transition-colors cursor-pointer rounded-lg hover:bg-white/6"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}  >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </header>

      {/* Mobile Full-Screen Overlay Menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 bg-transparent backdrop-blur-3xl flex flex-col"
>
          {/* Mobile Header */}
          <div className="flex items-center justify-between px-4 h-[72px] border-b border-white/8">
            <span className="text-lg font-extrabold text-white font-mono">
              Verifi<span className="text-emerald-400">Rent</span>
            </span>
            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label="Toggle theme"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 transition hover:bg-white/10" >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              {theme === 'dark' ? 'Light mode' : 'Dark mode'}
            </button>
            <button
              type="button"
              onClick={closeMobile}
              aria-label="Close menu"
              className="p-2 text-gray-400 hover:text-white cursor-pointer rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Links */}
          <nav className="flex-1 flex flex-col px-4 pt-6 gap-1 overflow-y-auto" aria-label="Mobile navigation links">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMobile}
                className="flex items-center gap-3 px-4 py-3.5 text-base font-semibold text-gray-200 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
             >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile Actions */}
          <div className="px-4 pb-8 pt-4 flex flex-col gap-3 border-t border-white/8">
            {onReplayIntro && (
              <button
                type="button"
                onClick={() => {
                  closeMobile()
                  onReplayIntro()
                }}
                className="inline-flex items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-2.5 text-sm font-medium text-emerald-200 transition hover:bg-emerald-500/20"
              >
                Replay intro
              </button>
            )}
            <Button
              variant="primary"
              size="lg"
              fullWidth
              type="button"
              onClick={() => {
                closeMobile()
                navigate(ROUTES.createAccount)
              }}
            >
              Get Started
            </Button>
          </div>
        </div>
      )}
    </>
  )
}
