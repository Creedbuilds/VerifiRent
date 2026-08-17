import React from 'react'
import { motion } from 'framer-motion'
import { X, CheckCircle2 } from 'lucide-react'
import { useScrollVisibility } from '../../../shared/hooks/useScrollVisibility'

const COMPARISONS = [
  { label: 'Neighborhood Context',  traditional: 'None',                    verifi: 'Full verified data profile' },
  { label: 'Data Perspective',      traditional: 'Agent / Seller bias',     verifi: 'Renter-first, objective view' },
  { label: 'Infrastructure Data',   traditional: 'Not provided',            verifi: 'Power, flood, safety, internet' },
  { label: 'Resident Feedback',     traditional: 'Agent testimonials only', verifi: 'Authenticated renter reviews' },
  { label: 'Market Rent Accuracy',  traditional: 'Asking price only',       verifi: 'True market valuation index' },
]

const APPLE = [0.16, 1, 0.3, 1] as const

export const WhyVerifiRent: React.FC = () => {
  const [ref, inView] = useScrollVisibility<HTMLDivElement>()

  return (
    <section id="why" aria-labelledby="why-heading" className="section-padding bg-[var(--bg-primary)]">
      <div className="container-default">
        <div className="text-center max-w-2xl mx-auto mb-14" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, ease: APPLE }}
          >
            <span className="text-xs uppercase tracking-widest font-semibold font-mono text-[var(--accent-primary)]">
              The Difference
            </span>
            <h2 id="why-heading" className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight mt-3 mb-3">
              Why VerifiRent?
            </h2>
            <p className="text-[var(--text-secondary)] text-lg">
              Traditional property listings show houses. VerifiRent explains neighborhoods.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.5, ease: APPLE }}
          className="max-w-3xl mx-auto overflow-hidden rounded-2xl border border-[var(--border-muted)] bg-[var(--bg-card)]"
        >
          {/* Table Header */}
          <div className="grid grid-cols-3 bg-[var(--bg-surface)] border-b border-[var(--border-muted)]">
            <div className="p-4 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide">Criteria</div>
            <div className="p-4 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide text-center border-l border-[var(--border-muted)]">
              Traditional Listings
            </div>
            <div className="p-4 text-xs font-bold text-[var(--accent-primary)] uppercase tracking-wide text-center border-l border-[var(--border-muted)] bg-[var(--bg-primary)]">
              VerifiRent ✓
            </div>
          </div>

          {COMPARISONS.map((row, i) => (
            <div
              key={row.label}
              className={`grid grid-cols-3 border-b border-[var(--border-muted)] last:border-b-0 ${
                i % 2 === 0 ? 'bg-[var(--bg-card)]' : 'bg-[var(--bg-surface)]'
              }`}
            >
              <div className="p-4 text-sm font-medium text-[var(--text-primary)]">{row.label}</div>
              <div className="p-4 border-l border-[var(--border-muted)] flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                <X className="w-4 h-4 shrink-0 text-red-500/70" aria-hidden="true" />
                {row.traditional}
              </div>
              <div className="p-4 border-l border-[var(--border-muted)] bg-[var(--bg-surface)] flex items-center gap-2 text-sm text-[var(--text-primary)]">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                {row.verifi}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
