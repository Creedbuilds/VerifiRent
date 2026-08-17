import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { FastForward } from 'lucide-react'
import { APPLE_EASE } from './animations/introVariants'

interface SkipButtonProps {
  onSkip: () => void
  currentScene: number
  totalScenes: number
}

export const SkipButton: React.FC<SkipButtonProps> = ({ onSkip, currentScene, totalScenes }) => {
  // Listen for Escape key press to trigger skip immediately
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSkip()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onSkip])

  const progressPercent = Math.min(100, Math.max(0, (currentScene / (totalScenes - 1)) * 100))

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.4, ease: APPLE_EASE }}
      className="fixed top-6 right-6 z-50 flex items-center space-x-3"
    >
      <button
        onClick={onSkip}
        type="button"
        aria-label="Skip introduction"
        className="group relative flex items-center space-x-2 px-4 py-2 rounded-full glass-panel border border-[var(--border-muted)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:shadow-[0_0_15px_rgba(26,26,46,0.15)] transition-all cursor-pointer outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
      >
        <span>Skip Intro</span>
        <FastForward className="w-3.5 h-3.5 text-[var(--accent-primary)] group-hover:translate-x-0.5 transition-transform" />
        <span className="hidden sm:inline-block ml-1 font-mono text-[10px] text-[var(--text-secondary)] bg-[var(--bg-surface)] px-1.5 py-0.5 rounded border border-[var(--border-muted)]">
          ESC
        </span>

        {/* Subtle Bottom Progress Line */}
        <div className="absolute bottom-0 left-3 right-3 h-[2px] bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-[var(--accent-primary)] transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </button>
    </motion.div>
  )
}
