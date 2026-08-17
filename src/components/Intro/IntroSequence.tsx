import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReducedMotion } from './hooks/useReducedMotion'
import { useTypingEffect } from './hooks/useTypingEffect'
import { IntroGrid } from './IntroGrid'
import { IntroLogo } from './IntroLogo'
import { IntroMission } from './IntroMission'
import { IntroFeatures } from './IntroFeatures'
import { IntroPreview } from './IntroPreview'
import { IntroVision } from './IntroVision'
import { SkipButton } from './SkipButton'
import { APPLE_EASE } from './animations/introVariants'

interface IntroSequenceProps {
  onComplete: () => void
}

export const IntroSequence: React.FC<IntroSequenceProps> = ({ onComplete }) => {
  const prefersReducedMotion = useReducedMotion()
  const [scene, setScene] = useState<number>(1)

  // Typing effect for Scene 1
  const { displayedText: initText } = useTypingEffect({
    text: 'Initializing VerifiRent...',
    speed: 70,
    delay: 200,
    enabled: scene === 1
  })

  // Skip straight to Landing Page if reduced motion preferred
  useEffect(() => {
    if (prefersReducedMotion) {
      onComplete()
    }
  }, [prefersReducedMotion, onComplete])

  // Master Intro Timeline Orchestrator
  useEffect(() => {
    if (prefersReducedMotion) return

    const timers: ReturnType<typeof setTimeout>[] = []


    // Timeline durations according to spec:
    // Scene 1: 0 - 2.5s
    // Scene 2: 2.5s - 5.5s
    // Scene 3: 5.5s - 8.5s
    // Scene 4: 8.5s - 13.5s
    // Scene 5: 13.5s - 18.5s
    // Scene 6: 18.5s - 24.5s
    // Scene 7: 24.5s - 29.5s
    // Scene 8: 29.5s -> Complete!

    timers.push(setTimeout(() => setScene(2), 2500))
    timers.push(setTimeout(() => setScene(3), 5500))
    timers.push(setTimeout(() => setScene(4), 8500))
    timers.push(setTimeout(() => setScene(5), 13500))
    timers.push(setTimeout(() => setScene(6), 18500))
    timers.push(setTimeout(() => setScene(7), 24500))
    timers.push(setTimeout(() => onComplete(), 29500))

    return () => {
      timers.forEach((t) => clearTimeout(t))
    }
  }, [prefersReducedMotion, onComplete])

  return (
    <div className="fixed inset-0 z-50 bg-[var(--bg-primary)] text-[var(--text-primary)] overflow-hidden flex items-center justify-center select-none">
      {/* Persistent Skip Button */}
      <SkipButton onSkip={onComplete} currentScene={scene} totalScenes={8} />

      {/* Subtle Background Radial Aura */}
      <div className="absolute inset-0 glow-hero pointer-events-none opacity-60" />

      {/* Scene Render Stage with AnimatePresence */}
      <AnimatePresence mode="wait">
        {/* Scene 1: Darkness & Terminal Cursor */}
        {scene === 1 && (
          <motion.div
            key="scene-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: APPLE_EASE }}
            className="flex flex-col items-center justify-center text-center z-10"
          >
            <div className="flex items-center space-x-3 text-lg font-mono text-[var(--accent-500)] bg-[var(--accent-500)]/10 border border-[var(--accent-500)]/20 px-6 py-3 rounded-full shadow-lg">
              <span>{initText}</span>
              <span className="w-2.5 h-5 bg-[var(--accent-500)] animate-pulse" />
            </div>
          </motion.div>
        )}

        {/* Scene 2: City Grid Awakens */}
        {scene === 2 && (
          <motion.div
            key="scene-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: APPLE_EASE }}
            className="w-full h-full relative flex items-center justify-center"
          >
            <IntroGrid />
            <div className="z-10 text-center px-4">
              <span className="text-xs uppercase font-mono tracking-widest text-[var(--accent-primary)]/80">
                Neighborhood Grid Synchronizing
              </span>
            </div>
          </motion.div>
        )}

        {/* Scene 3: Logo Assembly */}
        {scene === 3 && (
          <motion.div
            key="scene-3"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.6, ease: APPLE_EASE }}
            className="flex flex-col items-center justify-center z-10"
          >
            <IntroLogo size="large" />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8, duration: 0.4 }}
              className="mt-6 font-semibold tracking-wider text-xl text-[var(--text-primary)] font-mono"
            >
              Verifi<span className="text-[var(--accent-primary)]">Rent</span>
            </motion.div>
          </motion.div>
        )}

        {/* Scene 4: Mission Statement */}
        {scene === 4 && <IntroMission key="scene-4" />}

        {/* Scene 5: Product Pillars */}
        {scene === 5 && <IntroFeatures key="scene-5" />}

        {/* Scene 6: Intelligence Preview */}
        {scene === 6 && <IntroPreview key="scene-6" />}

        {/* Scene 7: Vision & Attribution */}
        {scene === 7 && <IntroVision key="scene-7" />}
      </AnimatePresence>
    </div>
  )
}
