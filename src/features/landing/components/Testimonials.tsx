import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { useScrollVisibility } from '../../../shared/hooks/useScrollVisibility'

interface Testimonial {
  id: string
  name: string
  occupation: string
  city: string
  review: string
  rating: number
  initials: string
  avatarColor: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Adaeze Okafor',
    occupation: 'Software Engineer',
    city: 'Lagos',
    review: 'I almost signed a lease in an area with 6-hour daily power. VerifiRent showed me the real electricity data before I committed. Saved me months of frustration.',
    rating: 5,
    initials: 'AO',
    avatarColor: 'from-emerald-600 to-cyan-600',
  },
  {
    id: 't2',
    name: 'Emeka Nwosu',
    occupation: 'Architect',
    city: 'Abuja',
    review: 'The neighborhood comparison tool is exceptional. I compared Wuse 2, Maitama, and Garki side-by-side across every metric. Made my decision in 20 minutes.',
    rating: 5,
    initials: 'EN',
    avatarColor: 'from-blue-600 to-purple-600',
  },
  {
    id: 't3',
    name: 'Fatima Bello',
    occupation: 'Medical Doctor',
    city: 'Lagos',
    review: 'The flood risk data alone was worth it. My previous flat flooded every rainy season. VerifiRent\'s elevation maps helped me find an area with zero flood incidents.',
    rating: 5,
    initials: 'FB',
    avatarColor: 'from-amber-600 to-orange-600',
  },
  {
    id: 't4',
    name: 'Chukwudi Eze',
    occupation: 'Product Manager',
    city: 'Port Harcourt',
    review: 'The resident reviews section is gold. I found out about a landlord with terrible maintenance records before signing. This platform genuinely protects renters.',
    rating: 5,
    initials: 'CE',
    avatarColor: 'from-teal-600 to-emerald-600',
  },
  {
    id: 't5',
    name: 'Kemi Adeyemi',
    occupation: 'Business Analyst',
    city: 'Ibadan',
    review: 'The internet quality data was a game-changer for me as a remote worker. Finally found a neighborhood with verified fiber coverage without paying for it blind.',
    rating: 5,
    initials: 'KA',
    avatarColor: 'from-rose-600 to-pink-600',
  },
  {
    id: 't6',
    name: 'Ibrahim Sule',
    occupation: 'Civil Engineer',
    city: 'Lagos',
    review: 'VerifiRent\'s safety index data is more detailed than anything I\'ve seen. They break down incident types, patrol zones, and even estate gate security. Invaluable.',
    rating: 5,
    initials: 'IS',
    avatarColor: 'from-indigo-600 to-blue-600',
  },
]

const APPLE = [0.16, 1, 0.3, 1] as const

export const Testimonials: React.FC = () => {
  const [ref, inView] = useScrollVisibility<HTMLDivElement>()
  const [mobileIndex, setMobileIndex] = useState(0)

  const prev = () => setMobileIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setMobileIndex((i) => (i + 1) % TESTIMONIALS.length)

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="section-padding bg-[var(--bg-primary)]">
      <div className="container-default">
        <div className="text-center max-w-2xl mx-auto mb-14" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, ease: APPLE }}
          >
            <span className="text-xs uppercase tracking-widest font-semibold font-mono text-[var(--accent-primary)]">
              Community
            </span>
            <h2 id="testimonials-heading" className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight mt-3 mb-3">
              Trusted by Renters Across Nigeria
            </h2>
            <p className="text-[var(--text-secondary)]">Real stories from people who made smarter rental decisions.</p>
          </motion.div>
        </div>

        {/* Desktop grid */}
        <div className="hidden lg:grid grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.4, ease: APPLE }}
              className="glass border border-white/8 rounded-2xl p-6 card-hover flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" aria-hidden="true" />
                ))}
              </div>

              <blockquote className="text-sm text-gray-300 leading-relaxed flex-1 mb-5 italic">
                "{t.review}"
              </blockquote>

              <figcaption className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-white font-bold text-sm shrink-0`}
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.occupation} · {t.city}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="lg:hidden">
          <div className="relative overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.figure
                key={TESTIMONIALS[mobileIndex].id}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.25, ease: APPLE }}
                className="glass border border-white/8 rounded-2xl p-6 flex flex-col"
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: TESTIMONIALS[mobileIndex].rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="text-sm text-gray-300 leading-relaxed flex-1 mb-5 italic">
                  "{TESTIMONIALS[mobileIndex].review}"
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${TESTIMONIALS[mobileIndex].avatarColor} flex items-center justify-center text-white font-bold text-sm`}
                  >
                    {TESTIMONIALS[mobileIndex].initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{TESTIMONIALS[mobileIndex].name}</div>
                    <div className="text-xs text-gray-500">{TESTIMONIALS[mobileIndex].occupation} · {TESTIMONIALS[mobileIndex].city}</div>
                  </div>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Mobile nav */}
          <div className="flex items-center justify-center gap-4 mt-5">
            <button type="button" onClick={prev} aria-label="Previous review" className="p-2 glass border border-white/10 rounded-xl text-gray-400 hover:text-white cursor-pointer transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-1.5">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setMobileIndex(i)}
                  aria-label={`Go to review ${i + 1}`}
                  className={`rounded-full transition-all cursor-pointer ${i === mobileIndex ? 'w-5 h-2 bg-emerald-400' : 'w-2 h-2 bg-white/20'}`}
                />
              ))}
            </div>
            <button type="button" onClick={next} aria-label="Next review" className="p-2 glass border border-white/10 rounded-xl text-gray-400 hover:text-white cursor-pointer transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
