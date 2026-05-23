'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import DecorativeLine from './DecorativeLine'

const reviews = [
  {
    id: 1,
    name: 'Marte N.',
    text: 'Har gått til Linh i flere år og blir alltid fornøyd. Hun lytter til hva jeg ønsker og gir gode råd. Varm og hyggelig atmosfære i salongen. Anbefales på det varmeste!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Andreas H.',
    text: 'Endelig fant jeg en frisør som forstår akkurat hvordan jeg vil ha håret. Linh er utrolig flink og serviceinnstilt. Her kommer jeg til å gå fast.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Ingrid S.',
    text: 'Fikk balayage hos Linh og resultatet ble helt perfekt! Hun tok seg god tid og forklarte alt underveis. Veldig fornøyd og kommer garantert tilbake.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Kjetil B.',
    text: 'Profesjonell og dyktig frisør. God på herreklipp og alltid hyggelig å komme innom. Enkelt å bestille time, og rimelige priser.',
    rating: 4,
  },
  {
    id: 5,
    name: 'Sofie L.',
    text: 'Linh er en trygg og erfaren frisør som virkelig kan faget sitt. Hun ser hva som passer deg og gir ærlige tilbakemeldinger. Elsker den personlige servicen!',
    rating: 5,
  },
]

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0)

  const next = () => setActiveIndex((i) => (i + 1) % reviews.length)
  const prev = () => setActiveIndex((i) => (i - 1 + reviews.length) % reviews.length)

  return (
    <section id="reviews" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(198,167,105,0.05)_0%,_transparent_70%)]" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Anmeldelser
          </p>
          <h2 className="heading-lg mb-4">Hva våre kunder sier</h2>
          <DecorativeLine className="mt-8" />
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Rating summary */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-6 md:p-10 text-center mb-10"
          >
            <div className="flex items-center justify-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className="w-5 h-5 text-gold"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-white/60 text-sm">
              Gjennomsnittlig vurdering basert på{' '}
              <span className="text-white">[X]</span> anmeldelser{' '}
              <span className="text-gold/50 text-xs">
                [Redigerbart antall]
              </span>
            </p>
          </motion.div>

          {/* Carousel */}
          <div className="relative glass-card-dark p-8 md:p-12 min-h-[280px] flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={reviews[activeIndex].id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                {/* Quote icon */}
                <svg
                  className="w-10 h-10 mx-auto mb-6 text-gold/20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
                </svg>

                <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-8 italic font-serif">
                  &ldquo;{reviews[activeIndex].text}&rdquo;
                </p>

                <div className="flex items-center justify-center gap-1 mb-3">
                  {Array.from({ length: reviews[activeIndex].rating }).map(
                    (_, i) => (
                      <svg
                        key={i}
                        className="w-4 h-4 text-gold"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    )
                  )}
                </div>

                <p className="text-white font-medium">{reviews[activeIndex].name}</p>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/30 transition-all duration-300"
                aria-label="Forrige anmeldelse"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <div className="flex gap-2">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === activeIndex
                        ? 'bg-gold w-6'
                        : 'bg-white/20 hover:bg-white/40'
                    }`}
                    aria-label={`Gå til anmeldelse ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/30 transition-all duration-300"
                aria-label="Neste anmeldelse"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
