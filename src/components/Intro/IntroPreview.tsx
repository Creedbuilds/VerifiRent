import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, MapPin, ShieldCheck, Zap, Droplets, ArrowUpRight } from 'lucide-react'
import { useTypingEffect } from './hooks/useTypingEffect'
import { APPLE_EASE } from './animations/introVariants'

export const IntroPreview: React.FC = () => {
  const [showAutocomplete, setShowAutocomplete] = useState(false)
  const [selectedNeighborhood, setSelectedNeighborhood] = useState(false)
  const [livabilityScore, setLivabilityScore] = useState(0)

  // Typing effect for search bar: "Yaba"
  const { displayedText, isComplete } = useTypingEffect({
    text: 'Yaba',
    speed: 120,
    delay: 400
  })

  // Trigger autocomplete after typing completes
  useEffect(() => {
    if (isComplete) {
      const timer = setTimeout(() => setShowAutocomplete(true), 300)
      return () => clearTimeout(timer)
    }
  }, [isComplete])

  // Select item and show neighborhood card
  useEffect(() => {
    if (showAutocomplete) {
      const timer = setTimeout(() => {
        setSelectedNeighborhood(true)
      }, 700)
      return () => clearTimeout(timer)
    }
  }, [showAutocomplete])

  // Smooth counter animation from 0 to 88
  useEffect(() => {
    if (selectedNeighborhood) {
      const target = 88
      const duration = 1200
      const steps = 40
      const increment = target / steps
      let current = 0

      const timer = setInterval(() => {
        current += increment
        if (current >= target) {
          setLivabilityScore(target)
          clearInterval(timer)
        } else {
          setLivabilityScore(Math.floor(current))
        }
      }, duration / steps)

      return () => clearInterval(timer)
    }
  }, [selectedNeighborhood])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.5, ease: APPLE_EASE }}
      className="flex flex-col items-center justify-center w-full max-w-3xl mx-auto px-4 z-20"
    >
      {/* Mock Map Preview Frame */}
      <div className="w-full rounded-2xl p-6 border border-[var(--border-muted)] bg-[var(--bg-card)] shadow-[var(--shadow-card)] relative overflow-hidden">
        {/* Subtle Map Top Bar */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--border-muted)]">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-[#ef4444]/80" />
            <div className="w-3 h-3 rounded-full bg-[#f59e0b]/80" />
            <div className="w-3 h-3 rounded-full bg-[#22c55e]/80" />
            <span className="text-xs font-mono text-[var(--text-secondary)] ml-2">verifirent.com/intelligence/map</span>
          </div>
          <span className="text-xs text-[var(--accent-primary)] font-medium flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)] animate-pulse" /> Live Map Grid
          </span>
        </div>

        {/* Animated Search Bar */}
        <div className="relative mb-6">
          <div className="relative flex items-center bg-[var(--bg-surface)] border border-[var(--border-muted)] rounded-xl px-4 py-3 shadow-sm">
            <Search className="w-5 h-5 text-[var(--accent-primary)] mr-3" />
            <span className="text-base font-medium text-[var(--text-primary)] font-mono">
              {displayedText}
              {!isComplete && <span className="inline-block w-2 h-5 bg-[var(--accent-primary)] ml-1 animate-pulse" />}
            </span>
          </div>

          {/* Autocomplete Dropdown */}
          {showAutocomplete && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: APPLE_EASE }}
              className="absolute left-0 right-0 top-full mt-2 bg-[var(--bg-card)] border border-[var(--border-muted)] rounded-xl p-3 shadow-[var(--shadow-card)] z-30 flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-[var(--bg-surface)] text-[var(--accent-primary)]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">Yaba, Lagos</div>
                  <div className="text-xs text-[var(--text-secondary)]">Mainland Hub • Tech District</div>
                </div>
              </div>
              <span className="text-xs font-mono text-[var(--accent-primary)] bg-[var(--bg-surface)] px-2 py-1 rounded">
                88/100 Score
              </span>
            </motion.div>
          )}
        </div>

        {/* Neighborhood Intelligence Card Result */}
        {selectedNeighborhood && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: APPLE_EASE }}
            className="bg-[var(--bg-surface)] rounded-xl p-5 border border-[var(--border-muted)] grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Livability Score Indicator */}
            <div className="flex flex-col items-center justify-center p-4 rounded-lg bg-[var(--bg-card)] border border-[var(--border-muted)]">
              <span className="text-xs font-semibold text-[var(--accent-primary)] uppercase tracking-wider mb-1">
                Livability Score
              </span>
              <div className="text-5xl font-extrabold text-[var(--text-primary)] font-mono my-2 flex items-baseline">
                {livabilityScore}
                <span className="text-lg text-[var(--accent-primary)] font-normal ml-1">/100</span>
              </div>
              <span className="text-xs text-[var(--text-secondary)] bg-[var(--bg-surface)] px-2.5 py-0.5 rounded-full font-medium">
                ★ Prime Choice
              </span>
            </div>

            {/* Sequential Environmental Indicators */}
            <div className="md:col-span-2 grid grid-cols-2 gap-3">
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-muted)] flex items-center space-x-3"
              >
                <div className="p-2 rounded bg-amber-500/10 text-amber-400">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-[var(--text-secondary)]">Electricity</div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">18.5 hrs / day</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.3 }}
                className="p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-muted)] flex items-center space-x-3"
              >
                <div className="p-2 rounded bg-cyan-500/10 text-cyan-400">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-[var(--text-secondary)]">Safety Index</div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">92% Verified</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.3 }}
                className="p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-muted)] flex items-center space-x-3"
              >
                <div className="p-2 rounded bg-blue-500/10 text-blue-400">
                  <Droplets className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-[var(--text-secondary)]">Flood Risk</div>
                  <div className="text-sm font-semibold text-[var(--accent-primary)]">Low (Zone A)</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.3 }}
                className="p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-muted)] flex items-center space-x-3"
              >
                <div className="p-2 rounded bg-purple-500/10 text-purple-400">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-[var(--text-secondary)]">Avg. 2-Bed Rent</div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">₦2.8M / yr</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
