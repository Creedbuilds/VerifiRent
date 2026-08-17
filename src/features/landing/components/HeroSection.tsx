import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/components/atoms/Button'
import { Badge } from '../../../shared/components/atoms/Badge'
import { SearchBar } from '../../../shared/components/molecules/SearchBar'
import { ROUTES } from '../../../lib/routes'
// local easing token for animations
const APPLE = [0.16, 1, 0.3, 1] as const

export function HeroSection() {
  const navigate = useNavigate()

  return (
    <section className="relative overflow-hidden bg-[var(--bg-primary)] pt-16 pb-20 lg:pt-24 lg:pb-28">
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid opacity-100 pointer-events-none" />
      <div className="absolute inset-0 glow-hero pointer-events-none" />
         
      <div className="container-default relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
        
          {/* LEFT: Copy */}
          <div className="flex-1 max-w-2xl text-center lg:text-left">

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: APPLE }}
            >
              <Badge variant="emerald" dot className="mb-6 inline-flex">
                For A better Home
              </Badge>
            </motion.div>

            <motion.h1
              id="hero-headline"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5, ease: APPLE }}
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.05] mb-6">
              Know Before<br />
              <span className="text-[var(--accent-primary)]">You Rent</span>
              <span className="text-[var(--accent-primary)]">.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5, ease: APPLE }}
              className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0"
            >
              VerifiRent gives you verified electricity uptime, flood risk, safety data, and livability scores for any neighborhood — before you sign a lease.
            </motion.p>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5, ease: APPLE }}
              className="mb-5"
            >
              <SearchBar size="lg" placeholder="Search Yaba, Victoria Island, Maitama, Lekki..." />
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.45, ease: APPLE }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <Button
              variant="secondary"
              size="md"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              type="button"
              onClick={() => navigate(ROUTES.createAccount)}
            >
                Sign Up for Free
              </Button>
              <span className="text-xs text-[var(--text-muted)]">No credit card required</span>
            </motion.div>
          </div>

          {/* RIGHT: Hero Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.65, ease: APPLE }}
            className="flex-1 max-w-lg w-full"
            aria-hidden="true"
          >
            <HeroIllustration />
          </motion.div>
        </div>

        {/* Trust Panel: replace raw numeric stats with evidence-focused message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5, ease: APPLE }}
          className="mt-16"
        >
          <div className="glass border-[var(--border-muted)] rounded-2xl p-6 max-w-4xl mx-auto text-center">
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">Why renters trust VerifiRent</h3>
            <p className="text-sm text-[var(--text-secondary)] mt-2 max-w-2xl mx-auto">Transparent, evidence-backed livability scores and verified neighborhood data — see the sources behind every recommendation.</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


function HeroIllustration() {
  return (
    <div className="relative w-full aspect-square max-w-md mx-auto">
      {/* Outer glow ring */}
      <div className="absolute inset-0 rounded-full bg-[var(--bg-primary)]/10 blur-3xl scale-110 pointer-events-none" />

      {/* Card: Main Dashboard Panel */}
      <div className="absolute inset-4 glass border-[var(--border-muted)] rounded-3xl overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-60" />

        {/* Map Grid Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 400 400">
          {[60, 130, 200, 270, 340].map((v) => (
            <React.Fragment key={v}>
              <line x1={v} y1="0" x2={v} y2="400" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
              <line x1="0" y1={v} x2="400" y2={v} stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
            </React.Fragment>
          ))}
          {/* Connection paths */}
          <path d="M 100 140 L 200 90 L 310 160 L 260 280 L 140 240 Z" stroke="rgba(16,185,129,0.25)" strokeWidth="1.5" fill="rgba(16,185,129,0.04)" strokeDasharray="6 4" />
        </svg>

        {/* Pulsing Location Markers */}
        {[
          { cx: '25%', cy: '35%', score: 88, label: 'Yaba', color: '#10B981' },
          { cx: '65%', cy: '40%', score: 94, label: 'VI', color: '#10B981' },
          { cx: '48%', cy: '65%', score: 86, label: 'Lekki', color: '#F59E0B' },
        ].map((m) => (
          <div
            key={m.label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: m.cx, top: m.cy }}
          >
            {/* Pulse ring */}
            <div
              className="absolute inset-0 rounded-full animate-ping opacity-40"
              style={{ width: 32, height: 32, margin: -10, backgroundColor: m.color }}
            />
            <div
              className="w-3 h-3 rounded-full border-2 border-white shadow-lg relative z-10"
              style={{ backgroundColor: m.color }}
            />
            {/* Floating Card */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 ml-2 glass border border-white/15 rounded-xl px-3 py-2 w-28 pointer-events-none">
              <div className="text-[10px] text-gray-400 font-medium mb-0.5">{m.label}</div>
              <div className="text-base font-extrabold font-mono" style={{ color: m.color }}>
                {m.score}<span className="text-gray-500 text-[9px] font-normal">/100</span>
              </div>
            </div>
          </div>
        ))}

        {/* Bottom score strip */}
        <div className="absolute bottom-4 left-4 right-4 glass border-[var(--border-muted)] rounded-xl px-4 py-3 flex items-center justify-between">
          <div className="text-xs text-[var(--text-muted)]">Avg. Livability · Lagos</div>
          <div className="text-[var(--accent-primary)] font-bold font-mono text-sm">89<span className="text-[var(--text-muted)] text-[10px] font-normal">/100</span></div>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] animate-pulse" />
            <span className="text-[10px] text-[var(--text-muted)]">Live</span>
          </div>
        </div>
      </div>
    </div>
  )
}
