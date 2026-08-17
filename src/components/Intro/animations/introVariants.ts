import type { Variants } from 'framer-motion'


export const APPLE_EASE = [0.16, 1, 0.3, 1] as const

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.45, ease: APPLE_EASE }
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.35, ease: APPLE_EASE }
  }
}

export const slideUpVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: APPLE_EASE }
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: { duration: 0.3, ease: APPLE_EASE }
  }
}

export const cardStaggerVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.35,
      ease: APPLE_EASE
    }
  })
}

export const logoAssemblyVariants: Variants = {
  pin: {
    pathLength: [0, 1],
    opacity: [0, 1],
    transition: { duration: 0.8, ease: APPLE_EASE }
  },
  checkmark: {
    pathLength: [0, 1],
    opacity: [0, 1],
    transition: { delay: 0.5, duration: 0.6, ease: APPLE_EASE }
  },
  vShape: {
    pathLength: [0, 1],
    opacity: [0, 1],
    transition: { delay: 0.9, duration: 0.6, ease: APPLE_EASE }
  },
  roofline: {
    pathLength: [0, 1],
    opacity: [0, 1],
    transition: { delay: 1.3, duration: 0.7, ease: APPLE_EASE }
  }
}
