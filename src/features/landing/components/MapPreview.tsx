import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Zap, ShieldCheck, Droplets, Wifi, ArrowRight } from 'lucide-react'
import { useScrollVisibility } from '../../../shared/hooks/useScrollVisibility'

interface MapNeighborhood {
  id: string
  name: string
  city: string
  score: number
  cx: string
  cy: string
  power: number
  safety: number
  internet: string
  flood: string
  scoreColor: string
}

const MARKERS: MapNeighborhood[] = [
  { id: 'yaba', name: 'Yaba', city: 'Lagos', score: 88, cx: '28%', cy: '48%', power: 18, safety: 92, internet: 'Excellent', flood: 'Low', scoreColor: '#10B981' },
  { id: 'vi',   name: 'Victoria Island', city: 'Lagos', score: 94, cx: '50%', cy: '62%', power: 22, safety: 97, internet: 'Excellent', flood: 'Moderate', scoreColor: '#10B981' },
  { id: 'ikeja', name: 'Ikeja GRA', city: 'Lagos', score: 91, cx: '22%', cy: '30%', power: 20, safety: 95, internet: 'Good', flood: 'Very Low', scoreColor: '#10B981' },
  { id: 'lekki', name: 'Lekki Phase 1', city: 'Lagos', score: 86, cx: '68%', cy: '55%', power: 19, safety: 90, internet: 'Good', flood: 'Moderate', scoreColor: '#F59E0B' },
  { id: 'maitama', name: 'Maitama', city: 'Abuja', score: 93, cx: '72%', cy: '28%', power: 21, safety: 96, internet: 'Excellent', flood: 'Very Low', scoreColor: '#10B981' },
  { id: 'bodija', name: 'Bodija', city: 'Ibadan', score: 78, cx: '44%', cy: '22%', power: 15, safety: 82, internet: 'Good', flood: 'Low', scoreColor: '#F59E0B' },
]

const APPLE = [0.16, 1, 0.3, 1] as const

export const MapPreview: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [ref, inView] = useScrollVisibility<HTMLDivElement>()

  const active = MARKERS.find(m => m.id === activeId)

  return (
    <section id="map-preview" aria-labelledby="map-heading" className="section-padding bg-[var(--bg-primary)] relative overflow-hidden">
      <div className="absolute inset-0 glow-hero pointer-events-none opacity-50" />
      <div className="container-default relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, ease: APPLE }}
          >
            <span className="text-xs uppercase tracking-widest font-semibold font-mono text-[var(--accent-primary)]">
              Interactive Preview
            </span>
            <h2 id="map-heading" className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight mt-3 mb-3">
              Explore the Intelligence Map
            </h2>
            <p className="text-[var(--text-secondary)]">
              Hover over any neighborhood marker to preview its intelligence profile.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.55, ease: APPLE }}
          className="glass border-[var(--border-muted)] rounded-3xl overflow-hidden"
          style={{ minHeight: 480 }}
        >
          {/* Browser chrome bar */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border-muted)] bg-[var(--bg-primary)]">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[var(--danger)]/70" />
              <div className="w-3 h-3 rounded-full bg-[var(--warning)]/70" />
              <div className="w-3 h-3 rounded-full bg-[var(--accent-primary)]/70" />
            </div>
            <div className="flex-1 text-center text-xs font-mono text-[var(--text-secondary)]">
              verifirent.com/map
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-[var(--accent-primary)] animate-pulse" />
              <span className="text-[10px] text-[var(--text-secondary)] font-mono">Live</span>
            </div>
          </div>

          <div className="relative" style={{ height: 420 }}>
            {/* Map base grid */}
            <div className="absolute inset-0 bg-grid opacity-60" />
            <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(16,185,129,0.06) 0%, transparent 70%)' }} />

            {/* Grid road-like paths */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 420" preserveAspectRatio="none">
              <path d="M 0 210 Q 200 180 400 210 T 800 210" stroke="rgba(255,255,255,0.06)" strokeWidth="3" fill="none" />
              <path d="M 400 0 Q 380 100 400 210 T 400 420" stroke="rgba(255,255,255,0.06)" strokeWidth="3" fill="none" />
              <path d="M 0 105 L 800 105" stroke="rgba(255,255,255,0.04)" strokeWidth="2" />
              <path d="M 0 315 L 800 315" stroke="rgba(255,255,255,0.04)" strokeWidth="2" />
              <path d="M 200 0 L 200 420" stroke="rgba(255,255,255,0.04)" strokeWidth="2" />
              <path d="M 600 0 L 600 420" stroke="rgba(255,255,255,0.04)" strokeWidth="2" />
              {/* Connection network */}
              <path d="M 224 126 L 400 202 L 560 231 L 400 202 L 176 201" stroke="rgba(16,185,129,0.18)" strokeWidth="1" strokeDasharray="4 4" fill="none" />
              <path d="M 224 126 L 576 118" stroke="rgba(16,185,129,0.12)" strokeWidth="1" strokeDasharray="4 4" fill="none" />
            </svg>

            {/* Location Markers */}
            {MARKERS.map((m) => (
              <button
                key={m.id}
                type="button"
                aria-label={`View ${m.name} neighborhood`}
                aria-pressed={activeId === m.id}
                onClick={() => setActiveId(activeId === m.id ? null : m.id)}
                onMouseEnter={() => setActiveId(m.id)}
                onMouseLeave={() => setActiveId(null)}
                className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-10"
                style={{ left: m.cx, top: m.cy }}
              >
                {/* Pulse ring */}
                <div
                  className="absolute w-10 h-10 -inset-3 rounded-full opacity-0 group-hover:opacity-40 animate-ping transition-opacity"
                  style={{ backgroundColor: m.scoreColor }}
                />
                {/* Marker */}
                <div
                  className="w-4 h-4 rounded-full border-2 border-white shadow-lg relative z-10 transition-transform group-hover:scale-125"
                  style={{ backgroundColor: m.scoreColor }}
                />
                {/* Always-visible label */}
                <div className="absolute left-5 top-1/2 -translate-y-1/2 whitespace-nowrap hidden sm:block">
                  <span className="text-[10px] font-semibold text-white bg-black/60 px-1.5 py-0.5 rounded-md font-mono">
                    {m.name}
                  </span>
                </div>
              </button>
            ))}

            {/* Hover Preview Card */}
            {active && (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 0.92, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: APPLE }}
                className="absolute right-4 top-4 glass-strong border border-white/15 rounded-2xl p-4 w-56 z-20 pointer-events-none"
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-sm font-bold text-white">{active.name}</div>
                    <div className="text-xs text-gray-400">{active.city}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-extrabold font-mono" style={{ color: active.scoreColor }}>
                      {active.score}
                    </div>
                    <div className="text-[9px] text-gray-500 font-mono">/100</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-black/30 rounded-lg p-2">
                    <Zap className="w-3 h-3 text-amber-400 mb-1" />
                    <div className="text-xs font-bold text-white">{active.power}h</div>
                    <div className="text-[9px] text-slate-300">Power/day</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-2">
                    <ShieldCheck className="w-3 h-3 text-cyan-400 mb-1" />
                    <div className="text-xs font-bold text-white">{active.safety}%</div>
                    <div className="text-[9px] text-slate-300">Safety</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-2">
                    <Droplets className="w-3 h-3 text-blue-400 mb-1" />
                    <div className="text-xs font-bold text-emerald-400">{active.flood}</div>
                    <div className="text-[9px] text-slate-300">Flood Risk</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-2">
                    <Wifi className="w-3 h-3 text-purple-400 mb-1" />
                    <div className="text-xs font-bold text-white">{active.internet}</div>
                    <div className="text-[9px] text-slate-300">Internet</div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Footer CTA */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-[var(--border-muted)] bg-[var(--bg-surface)]">
            <span className="text-sm text-[var(--text-secondary)]">
              {MARKERS.length} neighborhoods loaded · more cities coming soon
            </span>
            <button
              type="button"
              className="flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:text-[var(--brand-secondary)] transition-colors cursor-pointer"
            >
              Explore Full Map <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
