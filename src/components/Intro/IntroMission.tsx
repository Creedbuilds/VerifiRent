import React from 'react'
import { motion } from 'framer-motion'
import { IntroLogo } from './IntroLogo'
import { APPLE_EASE } from './animations/introVariants'

export const IntroMission: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, ease: APPLE_EASE }}
      className="flex flex-col items-center justify-center text-center px-6 max-w-2xl mx-auto z-20"
    >
      {/* Logo Shifted Upwards */}
      <IntroLogo isShiftedUp={true} size="large" />

      {/* Main Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5, ease: APPLE_EASE }}
        className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--text-primary)] mt-4 mb-4"
      >
        Know Before You Rent<span className="text-[var(--accent-primary)]">.</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5, ease: APPLE_EASE }}
        className="text-lg sm:text-xl text-[var(--text-secondary)] font-normal leading-relaxed max-w-xl"
      >
        Helping people make smarter rental decisions through trusted neighborhood intelligence.
      </motion.p>
    </motion.div>
  )
}
