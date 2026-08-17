import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/components/atoms/Button'
import { useScrollVisibility } from '../../../shared/hooks/useScrollVisibility'
import { ROUTES } from '../../../lib/routes'

const APPLE = [0.16, 1, 0.3, 1] as const

export const FinalCTA: React.FC = () => {
  const [ref, inView] = useScrollVisibility<HTMLDivElement>()
  const navigate = useNavigate()

  return (
    <section
      id="cta"
      aria-labelledby="cta-heading"
      className="relative py-24 overflow-hidden bg-[var(--bg-surface)]"
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(16,185,129,0.16) 0%, transparent 70%)' }}
      />
      {/* Grid */}
      <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" />

      <div className="container-default relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: APPLE }}
          className="text-center max-w-2xl mx-auto"
        >
          {/* Decorative accent line */}
          <div className="w-16 h-1 rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] mx-auto mb-8" aria-hidden="true" />

          <h2
            id="cta-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[var(--text-primary)] tracking-tight leading-tight mb-5"
          >
            Rent Smarter.<br />
            <span className="text-[var(--accent-primary)]">Live Better.</span>
          </h2>

          <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-10 max-w-lg mx-auto">
            Join Nigerians making confident rental decisions with verified neighborhood data before they sign a lease.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="primary"
              size="lg"
              leftIcon={<Search className="w-5 h-5" />}
              type="button"
              onClick={() => navigate(ROUTES.signIn)}
            >
              Search a Neighborhood
            </Button>
            <Button
              variant="secondary"
              size="lg"
              rightIcon={<ArrowRight className="w-5 h-5" />}
              type="button"
              onClick={() => navigate(ROUTES.createAccount)}
            >
              Create Free Account
            </Button>
          </div>

          <p className="text-xs text-[var(--text-secondary)] mt-6">
            Free to start · No credit card required · Available in leading Nigerian metros
          </p>
        </motion.div>
      </div>
    </section>
  )
}
