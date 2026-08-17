import React from 'react'
import { motion } from 'framer-motion'
import { Activity, ShieldCheck, Zap, CloudRain, MessageSquare, BarChart3 } from 'lucide-react'
import { APPLE_EASE } from './animations/introVariants'

interface FeaturePillar {
  title: string
  icon: React.ElementType
  description: string
  accentColor: string
}

const PILLARS: FeaturePillar[] = [
  {
    title: 'Livability Score',
    icon: Activity,
    description: 'Algorithmic composite rating based on infrastructure & amenities',
    accentColor: 'text-[var(--accent-primary)] border-[var(--border-muted)]'
  },
  {
    title: 'Safety Insights',
    icon: ShieldCheck,
    description: 'Verified neighborhood incident reports & security index',
    accentColor: 'text-[var(--accent-primary)] border-[var(--border-muted)]'
  },
  {
    title: 'Electricity Reliability',
    icon: Zap,
    description: 'Average daily power availability & transformer stability data',
    accentColor: 'text-[var(--accent-primary)] border-[var(--border-muted)]'
  },
  {
    title: 'Flood Risk',
    icon: CloudRain,
    description: 'Drainage network analysis & seasonal rainfall elevation maps',
    accentColor: 'text-[var(--accent-primary)] border-[var(--border-muted)]'
  },
  {
    title: 'Community Reviews',
    icon: MessageSquare,
    description: 'Authenticated feedback from current and past tenants',
    accentColor: 'text-[var(--accent-primary)] border-[var(--border-muted)]'
  },
  {
    title: 'Smart Comparison',
    icon: BarChart3,
    description: 'Side-by-side rent valuation against true market averages',
    accentColor: 'text-[var(--accent-primary)] border-[var(--border-muted)]'
  }
]

export const IntroFeatures: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, ease: APPLE_EASE }}
      className="flex flex-col items-start justify-center px-4 w-full max-w-4xl mx-auto z-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: APPLE_EASE }}
        className="w-full text-left mb-8"
      >
          <span className="text-xs uppercase tracking-widest text-[var(--accent-primary)] font-semibold px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-muted)]">
            Core Pillars
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)] mt-3 leading-tight">
            Neighborhood Intelligence System
          </h2>
        </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 w-full">
        {PILLARS.map((pillar, idx) => {
          const Icon = pillar.icon
          return (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: idx * 0.15,
                duration: 0.35,
                ease: APPLE_EASE
              }}
              className="rounded-xl p-5 border border-[var(--border-muted)] hover:border-[var(--accent-primary)] transition-colors flex flex-col justify-between bg-[var(--bg-card)]"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2.5 rounded-lg bg-[var(--bg-surface)] border ${pillar.accentColor}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-[var(--accent-primary)] bg-[var(--bg-surface)] px-2 py-0.5 rounded border border-[var(--border-muted)]">
                    ✓ Verified
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[var(--text-primary)] mb-1 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
