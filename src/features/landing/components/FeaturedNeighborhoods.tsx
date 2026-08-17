import React from 'react'
import { motion } from 'framer-motion'
import { Zap, ShieldCheck, Droplets, ArrowRight, CheckCircle2 } from 'lucide-react'
import { Badge } from '../../../shared/components/atoms/Badge'
import { useScrollVisibility } from '../../../shared/hooks/useScrollVisibility'

interface Neighborhood {
  id: string
  name: string
  city: string
  state: string
  score: number
  tier: 'Prime' | 'Good' | 'Fair'
  powerHours: number
  safety: number
  floodRisk: 'Very Low' | 'Low' | 'Moderate' | 'High'
  avgRent: string
  coverColor: string
}

const NEIGHBORHOODS: Neighborhood[] = [
  { id: 'ikoyi', name: 'Ikoyi', city: 'Lagos', state: 'Lagos', score: 95, tier: 'Prime', powerHours: 22, safety: 97, floodRisk: 'Low', avgRent: '₦9M', coverColor: 'from-[var(--accent-300)] to-[var(--accent-500)]' },
  { id: 'vi', name: 'Victoria Island', city: 'Lagos', state: 'Lagos', score: 94, tier: 'Prime', powerHours: 22, safety: 97, floodRisk: 'Moderate', avgRent: '₦7.5M', coverColor: 'from-[var(--accent-300)] to-[var(--accent-500)]' },
  { id: 'maitama', name: 'Maitama', city: 'Abuja', state: 'FCT', score: 93, tier: 'Prime', powerHours: 21, safety: 96, floodRisk: 'Very Low', avgRent: '₦8M', coverColor: 'from-[var(--accent-300)] to-[var(--accent-500)]' },
  { id: 'ikeja-gra', name: 'Ikeja GRA', city: 'Lagos', state: 'Lagos', score: 91, tier: 'Prime', powerHours: 20, safety: 95, floodRisk: 'Very Low', avgRent: '₦4.2M', coverColor: 'from-[var(--accent-300)] to-[var(--accent-500)]' },
  { id: 'new-gra-ph', name: 'New GRA', city: 'Port Harcourt', state: 'Rivers', score: 87, tier: 'Good', powerHours: 18, safety: 91, floodRisk: 'Low', avgRent: '₦3.8M', coverColor: 'from-[var(--accent-300)] to-[var(--accent-500)]' },
  { id: 'yaba', name: 'Yaba', city: 'Lagos', state: 'Lagos', score: 88, tier: 'Good', powerHours: 18, safety: 92, floodRisk: 'Low', avgRent: '₦2.8M', coverColor: 'from-[var(--accent-300)] to-[var(--accent-500)]' },
]

const tierBadge = (tier: Neighborhood['tier']) =>
  tier === 'Prime' ? 'emerald' : tier === 'Good' ? 'cyan' : 'amber'

const floodColor = (risk: string) =>
  risk === 'Very Low' || risk === 'Low' ? 'text-[var(--accent-primary)]' : risk === 'Moderate' ? 'text-[var(--warning-400)]' : 'text-[var(--danger-400)]'

const APPLE = [0.16, 1, 0.3, 1] as const

export const FeaturedNeighborhoods: React.FC = () => {
  const [ref, inView] = useScrollVisibility<HTMLDivElement>()

  return (
    <section id="neighborhoods" aria-labelledby="neighborhoods-heading" className="section-padding bg-[var(--bg-primary)]">
      <div className="container-default">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, ease: APPLE }}
          >
            <Badge variant="emerald" className="mb-3">Live Intelligence Index</Badge>
            <h2 id="neighborhoods-heading" className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
              Featured Neighborhoods
            </h2>
            <p className="text-[var(--text-secondary)] mt-2 max-w-md">
              Explore recently updated neighborhood profiles across Nigeria's top cities.
            </p>
          </motion.div>
          <motion.a
            href="#"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="flex items-center gap-1.5 text-sm text-[var(--accent-primary)] hover:text-[var(--accent-secondary)] font-medium transition-colors shrink-0"
          >
            View All Neighborhoods <ArrowRight className="w-4 h-4" />
          </motion.a>
        </div>

        {/* Cards — horizontal scroll on mobile, grid on desktop */}
        <div
          className="flex lg:grid lg:grid-cols-3 gap-5 overflow-x-auto pb-4 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0 snap-x snap-mandatory lg:snap-none"
          role="list"
          aria-label="Featured neighborhood cards"
        >
          {NEIGHBORHOODS.map((n, i) => (
            <motion.article
              key={n.id}
              role="listitem"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.09, duration: 0.4, ease: APPLE }}
              className="rounded-2xl border border-[var(--border-muted)] overflow-hidden bg-[var(--bg-card)] shadow-[var(--shadow-card)] transition-all hover:shadow-[var(--shadow-card-hover)] group flex flex-col shrink-0 w-72 lg:w-auto snap-start"
            >
              {/* Cover Gradient */}
              <div className={`h-36 bg-gradient-to-br ${n.coverColor} relative flex items-end p-4`}>
                <div className="absolute inset-0 bg-grid opacity-40" />
                {/* Score ring overlay */}
                <div className="absolute top-4 right-4 w-14 h-14 rounded-full bg-[var(--bg-primary)]/60 border-2 border-[var(--accent-primary)]/60 flex flex-col items-center justify-center">
                  <span className="text-lg font-extrabold text-[var(--text-primary)] font-mono leading-none">{n.score}</span>
                  <span className="text-[8px] text-[var(--accent-primary)] font-mono">/100</span>
                </div>
                <div className="relative z-10">
                  <h3 className="text-base font-bold text-[var(--text-primary)]">{n.name}</h3>
                  <p className="text-xs text-[var(--text-secondary)]">{n.city}, {n.state}</p>
                </div>
              </div>

              {/* Metrics */}
              <div className="p-4 flex flex-col gap-3 flex-1">
                <div className="flex items-center justify-between">
                  <Badge variant={tierBadge(n.tier)} size="sm">{n.tier} Area</Badge>
                  <span className="flex items-center gap-1 text-[11px] text-[var(--text-secondary)]">
                    <CheckCircle2 className="w-3 h-3 text-[var(--accent-primary)]" /> Verified
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="text-center">
                    <Zap className="w-3.5 h-3.5 text-[var(--warning-400)] mx-auto mb-0.5" />
                    <div className="text-xs font-bold text-[var(--text-primary)]">{n.powerHours}h</div>
                    <div className="text-[10px] text-[var(--text-muted)]">Power/day</div>
                  </div>
                  <div className="text-center">
                    <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-primary)] mx-auto mb-0.5" />
                    <div className="text-xs font-bold text-[var(--text-primary)]">{n.safety}%</div>
                    <div className="text-[10px] text-[var(--text-muted)]">Safety</div>
                  </div>
                  <div className="text-center">
                    <Droplets className="w-3.5 h-3.5 text-[var(--accent-secondary)] mx-auto mb-0.5" />
                    <div className={`text-xs font-bold ${floodColor(n.floodRisk)}`}>{n.floodRisk}</div>
                    <div className="text-[10px] text-[var(--text-muted)]">Flood Risk</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[var(--border-muted)] mt-auto">
                  <div>
                    <div className="text-[10px] text-[var(--text-muted)]">Avg. 2-Bed Rent</div>
                    <div className="text-sm font-bold text-[var(--text-primary)] font-mono">{n.avgRent} / yr</div>
                  </div>
                  <button
                    type="button"
                    className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:text-[var(--accent-secondary)] transition-colors group-hover:translate-x-0.5 cursor-pointer"
                    aria-label={`View details for ${n.name}`}
                  >
                    View Details <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
