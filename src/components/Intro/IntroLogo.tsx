import React from 'react'
import { motion } from 'framer-motion'
import { APPLE_EASE } from './animations/introVariants'

interface IntroLogoProps {
  isShiftedUp?: boolean
  size?: 'normal' | 'large' | 'small'
}

export const IntroLogo: React.FC<IntroLogoProps> = ({ isShiftedUp = false, size = 'normal' }) => {
  const dimensionClass = size === 'large' ? 'w-24 h-24' : size === 'small' ? 'w-10 h-10' : 'w-20 h-20'

  return (
    <motion.div
      layout
      transition={{ duration: 0.8, ease: APPLE_EASE }}
      className={`relative flex items-center justify-center ${isShiftedUp ? '-translate-y-6' : ''}`}
    >
      {/* Soft Ambient Radial Backlight Glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.35, scale: 1 }}
        transition={{ delay: 1.2, duration: 1, ease: APPLE_EASE }}
        className="absolute w-36 h-36 rounded-full bg-[var(--accent-primary)]/10 blur-2xl pointer-events-none"
      />

      <svg
        viewBox="0 0 100 100"
        className={`${dimensionClass} text-[var(--accent-primary)] drop-shadow-[0_0_12px_rgba(26,26,46,0.22)] z-10 overflow-visible`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* 1. Location Pin Base Outline */}
        <motion.path
          d="M 50 12 C 34 12 21 25 21 41 C 21 62 50 88 50 88 C 50 88 79 62 79 41 C 79 25 66 12 50 12 Z"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: APPLE_EASE }}
        />

        {/* 2. Checkmark growing inside */}
        <motion.path
          d="M 38 43 L 46 51 L 62 33"
          stroke="#34D399"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6, ease: APPLE_EASE }}
        />

        {/* 3. The "V" branding geometry */}
        <motion.path
          d="M 28 26 L 50 78 L 72 26"
          stroke="url(#emerald-cyan-grad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ delay: 1.0, duration: 0.6, ease: APPLE_EASE }}
        />

        {/* 4. Roofline completes the architectural symbol */}
        <motion.path
          d="M 12 36 L 50 6 L 88 36"
          stroke="#06B6D4"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.7, ease: APPLE_EASE }}
        />

        {/* Gradient Definition */}
        <defs>
          <linearGradient id="emerald-cyan-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  )
}
