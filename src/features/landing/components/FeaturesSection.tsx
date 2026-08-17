import React from 'react'
import { motion } from 'framer-motion'
import { Activity, Zap, CloudRain, ShieldCheck, Wifi, MessageSquare, MapPin, BarChart3 } from 'lucide-react'
import { useScrollVisibility } from '../../../shared/hooks/useScrollVisibility'

const FEATURES = [
  { icon: Activity,      title: 'Livability Score',         desc: 'Composite 0–100 rating built from 40+ infrastructure and amenity signals.', color: 'text-[var(--accent-primary)] bg-[var(--bg-surface)] border-[var(--border-muted)]' },
  { icon: Zap,           title: 'Electricity Reliability',  desc: 'Average daily power hours, NEPA/DISCO grid data, generator dependency ratios.', color: 'text-[var(--accent-primary)] bg-[var(--bg-surface)] border-[var(--border-muted)]' },
  { icon: CloudRain,     title: 'Flood Risk Mapping',       desc: 'Satellite elevation models, drainage topology, and seasonal rainfall impact analysis.', color: 'text-[var(--accent-primary)] bg-[var(--bg-surface)] border-[var(--border-muted)]' },
  { icon: ShieldCheck,   title: 'Safety Intelligence',      desc: 'Verified incident reports, estate gate status, policing zone proximity, and night-time audits.', color: 'text-[var(--accent-primary)] bg-[var(--bg-surface)] border-[var(--border-muted)]' },
  { icon: Wifi,          title: 'Internet Quality',         desc: 'ISP availability, average broadband speeds, and fiber coverage maps per street.', color: 'text-[var(--accent-primary)] bg-[var(--bg-surface)] border-[var(--border-muted)]' },
  { icon: MessageSquare, title: 'Resident Reviews',         desc: 'Authenticated tenant feedback on landlord responsiveness, water supply, and estate conditions.', color: 'text-[var(--accent-primary)] bg-[var(--bg-surface)] border-[var(--border-muted)]' },
  { icon: MapPin,        title: 'Nearby Amenities',         desc: 'Hospitals, schools, markets, bus stops, and supermarkets — all mapped and rated.', color: 'text-[var(--accent-primary)] bg-[var(--bg-surface)] border-[var(--border-muted)]' },
  { icon: BarChart3,     title: 'Area Comparison',          desc: 'Compare any two neighborhoods on 12 verified data dimensions side-by-side.', color: 'text-[var(--accent-primary)] bg-[var(--bg-surface)] border-[var(--border-muted)]' },
]

const APPLE = [0.16, 1, 0.3, 1] as const

export const FeaturesSection: React.FC = () => {
  const [ref, inView] = useScrollVisibility<HTMLDivElement>()

  return (
    <section id="features" aria-labelledby="features-heading" className="section-padding bg-[var(--bg-primary)] relative overflow-hidden">
      <div className="absolute inset-0 glow-section pointer-events-none" />
      <div className="container-default relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, ease: APPLE }}
          >
            <span className="text-xs uppercase tracking-widest font-semibold font-mono text-[var(--accent-primary)]">
              Core Capabilities
            </span>
            <h2 id="features-heading" className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight mt-3 mb-3">
              Complete Neighborhood Intelligence
            </h2>
            <p className="text-[var(--text-secondary)] text-lg">
              Never move into a property blind again. VerifiRent arms you with ground-truth data before you commit.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.07, duration: 0.4, ease: APPLE }}
                className="glass rounded-2xl p-6 card-hover group"
              >
                <div className={`p-3 rounded-xl border w-fit mb-4 ${feature.color}`}>
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-bold text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent-primary)] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
