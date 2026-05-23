'use client'

import { motion } from 'framer-motion'
import DecorativeLine from './DecorativeLine'

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/95 to-charcoal pointer-events-none" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="heading-lg mb-4">Om Frisørhjørnet</h2>
          <DecorativeLine />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden glass-card">
              <div className="w-full h-full bg-gradient-to-br from-gold/10 via-charcoal to-charcoal flex items-center justify-center">
                <div className="text-center">
                  <svg
                    className="w-16 h-16 mx-auto mb-4 text-gold/40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 3L9 14l-3-3L2 15l7 7 11-11" />
                    <path d="M17 8l2-2" />
                  </svg>
                  <p className="text-white/30 text-sm font-medium">
                    [Bilde av salongen]
                  </p>
                  <p className="text-white/20 text-xs mt-1">
                    Erstatt med faktisk bilde
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-gold/10 rounded-2xl -z-10 hidden lg:block" />
          </motion.div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <p className="text-lg text-white/70 leading-relaxed">
              Velkommen til <span className="text-white font-medium">Frisørhjørnet</span>
              {' '}– din lokale frisørsalong på Skårersletta i Lørenskog. Vi er en
              erfaren salong med mange års erfaring, og vi brenner for å gi deg
              en personlig og profesjonell opplevelse hver gang du besøker oss.
            </p>

            <p className="text-white/60 leading-relaxed">
              Hos oss handler det om mer enn bare en klipp. Vi tror på at god
              kommunikasjon er nøkkelen til et vellykket resultat. Derfor bruker
              vi god tid på å forstå akkurat dine ønsker og behov – slik at du
              alltid går ut døren med et smil og en frisyre du elsker.
            </p>

            <p className="text-white/60 leading-relaxed">
              Med fokus på kvalitet, moderne teknikker og varme omgivelser
              skaper vi en salongopplevelse utenom det vanlige. Enten du trenger
              en enkel oppfriskning, en helt ny stil eller faglig rådgivning om
              hårpleie – vi er her for deg.
            </p>

            <div className="flex items-center gap-4 pt-4">
              <div className="w-12 h-px bg-gold/40" />
              <span className="text-gold text-sm font-medium tracking-wider uppercase">
                Kvalitet i alle ledd
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
