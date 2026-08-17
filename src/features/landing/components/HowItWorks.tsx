import React from 'react'
import { motion } from 'framer-motion'
import { Search, FileText, CheckCircle2 } from 'lucide-react'
import { useScrollVisibility } from '../../../shared/hooks/useScrollVisibility'

const STEPS = [
  {
    number: '01',
    icon: Search,
    title: 'Search a Neighborhood',
    desc: 'Enter any area, estate, LGA, landmark, or city across Nigeria. Our database covers verified locations across the country.',
    color: 'text-[var(--accent-primary)]',
    bg: 'bg-[var(--bg-surface)] border border-[var(--border-muted)]',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Review Trusted Insights',
    desc: 'Access verified power grid uptime, flood risk mapping, safety indices, internet quality ratings, and resident reviews.',
    color: 'text-[var(--accent-primary)]',
    bg: 'bg-[var(--bg-surface)] border border-[var(--border-muted)]',
  },
  {
    number: '03',
    icon: CheckCircle2,
    title: 'Make a Confident Decision',
    desc: 'Compare neighborhoods side-by-side and choose where to live based on real data — not agent promises.',
    color: 'text-[var(--accent-primary)]',
    bg: 'bg-[var(--bg-surface)] border border-[var(--border-muted)]',
  },
]

const APPLE = [0.16, 1, 0.3, 1] as const

export const HowItWorks: React.FC = () => {
  const [ref, inView] = useScrollVisibility<HTMLDivElement>()

  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="section-padding bg-[var(--bg-primary)]">
      <div className="container-default">
        <div className="text-center max-w-2xl mx-auto mb-14" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, ease: APPLE }}
          >
            <span className="text-xs uppercase tracking-widest font-semibold font-mono text-[var(--accent-primary)]">
              Simple Process
            </span>
            <h2 id="how-heading" className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight mt-3 mb-3">
              How VerifiRent Works
            </h2>
            <p className="text-[var(--text-secondary)] text-lg">
              Three straightforward steps between you and a confident rental decision.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Connecting line (desktop only) */}
          <div
            className="hidden md:block absolute top-[52px] left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-px"
            style={{ background: 'linear-gradient(to right, rgba(59,130,246,0.3), rgba(96,165,250,0.3), rgba(59,130,246,0.3))' }}
            aria-hidden="true"
          />

          {STEPS.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.45, ease: APPLE }}
                className="flex flex-col items-center text-center"
              >
                {/* Icon Circle */}
                <div
                  className={`w-16 h-16 rounded-2xl border flex items-center justify-center mb-6 relative z-10 glass ${step.bg}`}
                  aria-hidden="true"
                >
                  <Icon className={`w-7 h-7 ${step.color}`} />
                  <span
                    className={`absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[var(--bg-primary)] border border-[var(--border-muted)] text-[var(--accent-primary)] text-[9px] font-bold font-mono flex items-center justify-center`}
                  >
                    {step.number}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-3">{step.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-xs">{step.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
