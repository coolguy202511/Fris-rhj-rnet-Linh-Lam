'use client'

import { motion } from 'framer-motion'

const reasons = [
  {
    title: 'Erfaren lokal frisør',
    desc: 'Mange års erfaring i Lørenskog og omegn. Vi kjenner lokalsamfunnet og våre kunders behov.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    title: 'Personlig service',
    desc: 'Hver kunde er unik. Vi lytter til dine ønsker og gir deg en skreddersydd opplevelse hver gang.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Moderne hårtrender',
    desc: 'Vi holder oss oppdatert på de nyeste teknikkene og trendene innen hårpleie og styling.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    title: 'Komfortabel atmosfære',
    desc: 'Hos oss skal du føle deg velkommen og avslappet. Vi skaper en varm og hyggelig ramme rundt besøket ditt.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: 'Kvalitet i fokus',
    desc: 'Vi bruker kun profesjonelle produkter av høy kvalitet og setter alltid kundens beste i førersetet.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(198,167,105,0.06)_0%,_transparent_60%)]" />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Hvorfor oss
          </p>
          <h2 className="heading-lg mb-4">Hvorfor velge Frisørhjørnet?</h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Vi brenner for å gi deg en uforglemmelig salongopplevelse – fra du
            går inn døren til du går ut med din nye frisyre.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5"
        >
          {reasons.map((reason) => (
            <motion.div
              key={reason.title}
              variants={itemVariants}
              className="glass-card p-6 md:p-8 text-center group hover-lift"
            >
              <div className="w-12 h-12 mx-auto mb-5 rounded-full bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold/20 transition-all duration-500">
                <span className="w-5 h-5">{reason.icon}</span>
              </div>

              <h3 className="text-base font-serif text-white mb-3 group-hover:text-gold transition-colors duration-300">
                {reason.title}
              </h3>

              <p className="text-xs text-white/50 leading-relaxed">
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
