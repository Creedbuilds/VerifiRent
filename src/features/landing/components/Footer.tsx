import React, { useState } from 'react'
import { AtSign, Globe, Mail, Share2, ArrowRight } from 'lucide-react'

const FOOTER_LINKS = {
  Product: [
    { label: 'Search Neighborhoods', href: '#' },
    { label: 'Livability Score', href: '#' },
    { label: 'Compare Areas', href: '#' },
    { label: 'Pricing', href: '#' },
    { label: "What's New", href: '#' },
  ],
  Company: [
    { label: 'About VerifiRent', href: '#' },
    { label: 'Mission', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
    { label: 'SoftwareBoxLtd', href: '#' },
  ],
  Resources: [
    { label: 'Documentation', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Help Center', href: '#' },
    { label: 'Community', href: '#' },
    { label: 'Data Sources', href: '#' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
    { label: 'Responsible Disclosure', href: '#' },
  ],
}

const SOCIAL = [
  { icon: Globe,   label: 'Website', href: '#' },
  { icon: Mail,    label: 'Email', href: 'mailto:hello@verifirent.com' },
  { icon: AtSign,  label: 'Contact', href: '#' },
  { icon: Share2,  label: 'Share', href: '#' },
]

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('')

  return (
    <footer className="bg-[var(--bg-primary)] border-t border-[var(--border-muted)]" aria-label="Site footer">
      <div className="container-default py-16">
        {/* Top Row: Brand + Newsletter */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 mb-12">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="relative w-7 h-7">
                <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
                  <path d="M20 4C12.8 4 7 9.8 7 17C7 28 20 36 20 36C20 36 33 28 33 17C33 9.8 27.2 4 20 4Z" stroke="#10B981" strokeWidth="2.5" fill="rgba(16,185,129,0.08)" />
                  <path d="M14 18L18.5 22.5L26 14" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M5 15L20 3L35 15" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-base font-extrabold text-[var(--text-primary)] font-mono">
                Verifi<span className="text-[var(--accent-primary)]">Rent</span>
              </span>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
              Africa's most trusted property intelligence platform. Know Before You Rent.
            </p>
            {/* Social Links */}
            <div className="flex gap-2">
              {SOCIAL.map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="w-8 h-8 rounded-lg glass border border-[var(--border-muted)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)]/25 transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Newsletter */}
          <div className="max-w-sm">
            <h3 className="text-sm font-bold text-[var(--text-primary)] mb-1">Stay Updated</h3>
            <p className="text-xs text-[var(--text-secondary)] mb-3">New cities, features, and neighborhood reports — delivered weekly.</p>
            <form
              onSubmit={(e) => { e.preventDefault(); setEmail('') }}
              className="flex gap-2"
              aria-label="Newsletter signup"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                aria-label="Email address for newsletter"
                className="flex-1 px-4 py-2.5 text-sm bg-[var(--bg-card)] border border-[var(--border-muted)] rounded-xl text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]/60 transition-colors"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="px-4 py-2.5 bg-[var(--accent-primary)] hover:bg-[var(--accent-secondary)] text-white font-semibold text-sm rounded-xl transition-all cursor-pointer shrink-0"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-widest mb-4 font-mono">
                {section}
              </h3>
              <ul className="space-y-2.5 list-none p-0 m-0" role="list">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-[var(--border-muted)]">
          <p className="text-xs text-[var(--text-secondary)] order-2 sm:order-1">
            © 2026 VerifiRent Technologies Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-3 order-1 sm:order-2">
            <span className="text-xs text-[var(--text-secondary)] px-3 py-1 rounded-full border border-[var(--border-muted)]">
              Designed by{' '}
              <span className="text-[var(--text-primary)] font-semibold">SoftwareBoxLtd</span>
            </span>
            <span className="text-xs text-[var(--accent-primary)] px-3 py-1 rounded-full bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/20">
              Powered by <span className="font-bold text-[var(--text-primary)]">VerifiRent</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
