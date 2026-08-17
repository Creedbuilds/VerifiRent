import React, { Suspense, useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { FeaturedNeighborhoods } from './components/FeaturedNeighborhoods'
import { HowItWorks } from './components/HowItWorks'
import { FeaturesSection } from './components/FeaturesSection'
import { WhyVerifiRent } from './components/WhyVerifiRent'
import { MapPreview } from './components/MapPreview'
import { IntroSequence } from '../../components/Intro/IntroSequence'

// Lazy-load below-the-fold sections
const FAQSection    = React.lazy(() => import('./components/FAQSection').then(m => ({ default: m.FAQSection })))
const FinalCTA      = React.lazy(() => import('./components/FinalCTA').then(m => ({ default: m.FinalCTA })))
const Footer        = React.lazy(() => import('./components/Footer').then(m => ({ default: m.Footer })))

function SectionSkeleton() {
  return <div className="w-full py-20 bg-[var(--bg-surface)] animate-pulse" aria-hidden="true" />
}

interface LandingPageProps {
  onReplayIntro?: () => void
}

export const LandingPage: React.FC<LandingPageProps> = ({ onReplayIntro }) => {
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') {
      return false
    }

    return !window.localStorage.getItem('verifirent-intro-seen')
  })

  useEffect(() => {
    if (!showIntro && typeof window !== 'undefined') {
      window.localStorage.setItem('verifirent-intro-seen', 'true')
    }
  }, [showIntro])

  const handleIntroComplete = () => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('verifirent-intro-seen', 'true')
    }
    setShowIntro(false)
  }

  const handleReplayIntro = () => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem('verifirent-intro-seen')
    }
    setShowIntro(true)
  }

  const replayIntro = onReplayIntro ?? handleReplayIntro

  return (
    <>
      {showIntro && <IntroSequence onComplete={handleIntroComplete} />}

      {/* Skip to content — keyboard accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* SEO meta would be handled via react-helmet or router meta in production */}

      <Navbar onReplayIntro={replayIntro} />

      <main id="main-content" tabIndex={-1}>
        <HeroSection />

        <FeaturedNeighborhoods />
        <HowItWorks />
        <FeaturesSection />
        <WhyVerifiRent />
        <MapPreview />

        {/* Lazy-loaded below-fold sections */}
        <Suspense fallback={<SectionSkeleton />}>
          <FAQSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <FinalCTA />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  )
}
