import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { APPLE_EASE } from './animations/introVariants'

export const IntroVision: React.FC = () => {
  const [showAttribution, setShowAttribution] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowAttribution(true)
    }, 2400)
    return () => clearTimeout(timer)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: APPLE_EASE }}
      className="flex flex-col items-center justify-center text-center px-6 max-w-3xl mx-auto z-20"
    >
      {/* Primary Vision Statement */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: APPLE_EASE }}
      >
        <p className="text-2xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] leading-snug">
          Building Africa’s most trusted property intelligence platform<span className="text-[var(--accent-primary)]">.</span>
        </p>
      </motion.div>

      {/* Attribution Pause & Reveal */}
      {showAttribution && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: APPLE_EASE }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 text-sm text-gray-400 font-mono tracking-wider uppercase"
        >
          <span className="px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-muted)]">
            Designed by <span className="text-[var(--text-primary)] font-bold">SoftwareBoxLtd</span>
          </span>
          <span className="hidden sm:inline text-gray-600">•</span>
          <span className="px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-muted)] text-[var(--accent-primary)]">
            Powered by <span className="font-bold">VerifiRent</span>
          </span>
        </motion.div>
      )}
    </motion.div>
  )
}
