import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useScrollVisibility } from '../../../shared/hooks/useScrollVisibility'

interface FAQItem {
  id: string
  question: string
  answer: string
}

const FAQS: FAQItem[] = [
  {
    id: 'what',
    question: 'What is VerifiRent?',
    answer: 'VerifiRent is a neighborhood intelligence platform that gives renters verified data about any Nigerian neighborhood before they sign a lease. We cover electricity uptime, flood risk, safety indices, internet quality, market rent valuations, and resident reviews — all in one place.',
  },
  {
    id: 'data',
    question: 'Where does your data come from?',
    answer: 'Our data is aggregated from multiple independent sources: government infrastructure records, NEPA/DISCO distribution data, satellite imagery, community submissions, verified resident interviews, and third-party safety audits. Every data point is cross-referenced before it appears on the platform.',
  },
  {
    id: 'free',
    question: 'Is VerifiRent free to use?',
    answer: 'Yes, basic neighborhood profiles — including Livability Scores, flood risk, and general safety ratings — are free for all users. Premium tiers unlock full reports, detailed comparisons, historical data trends, and priority customer support.',
  },
  {
    id: 'reviews',
    question: 'Can I contribute my own reviews?',
    answer: 'Absolutely. Verified users can submit neighborhood reviews, rate their landlords, report infrastructure issues, and update data. All submissions go through our authentication and moderation pipeline before publication.',
  },
  {
    id: 'verified',
    question: 'How are reviews verified?',
    answer: 'All reviews are tied to a verified account with proof of residency in the submitted neighborhood. Our moderation system cross-checks review authenticity and flags anomalous patterns. Reviews cannot be anonymously submitted — this is central to our trust model.',
  },
  {
    id: 'cities',
    question: 'What cities does VerifiRent cover?',
    answer: 'We currently cover Lagos, Abuja, Port Harcourt, and Ibadan — with Kano, Enugu, and Benin City in active development. Our roadmap includes 20 cities across Nigeria and expansion into Ghana, Kenya, and South Africa by late 2027.',
  },
]

const APPLE = [0.16, 1, 0.3, 1] as const

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('what')
  const [ref, inView] = useScrollVisibility<HTMLDivElement>()

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id))

  return (
    <section id="faq" aria-labelledby="faq-heading" className="section-padding bg-[var(--bg-primary)]">
      <div className="container-default">
        <div className="text-center max-w-2xl mx-auto mb-14" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, ease: APPLE }}
          >
            <span className="text-xs uppercase tracking-widest font-semibold font-mono text-[var(--accent-primary)]">
              Questions
            </span>
            <h2 id="faq-heading" className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight mt-3 mb-3">
              Frequently Asked Questions
            </h2>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.5, ease: APPLE }}
          className="max-w-2xl mx-auto space-y-2"
          role="list"
        >
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id
            return (
              <div
                key={faq.id}
                role="listitem"
                className={[
                  'glass border rounded-2xl overflow-hidden transition-colors duration-200',
                  isOpen ? 'border-[var(--accent-primary)]/40 bg-[var(--bg-card)]' : 'border-[var(--border-muted)] hover:border-[var(--accent-primary)]',
                ].join(' ')}
              >
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                  id={`faq-btn-${faq.id}`}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer group"
                >
                  <span className={`text-sm font-semibold leading-snug transition-colors ${isOpen ? 'text-[var(--accent-secondary)]' : 'text-[var(--text-primary)] group-hover:text-[var(--text-secondary)]'}`}>
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-300 ${isOpen ? 'rotate-180 text-[var(--accent-primary)]' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-btn-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: APPLE }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="px-6 pb-5">
                        <div className="w-full h-px bg-[var(--border-muted)] mb-4" />
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
