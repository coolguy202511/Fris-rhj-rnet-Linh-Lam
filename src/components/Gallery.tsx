'use client'

import { motion } from 'framer-motion'
import DecorativeLine from './DecorativeLine'

const galleryItems = [
  { id: 1, label: 'Klipp', span: 'row-span-2' },
  { id: 2, label: 'Farge', span: '' },
  { id: 3, label: 'Styling', span: '' },
  { id: 4, label: 'Hårpleie', span: 'row-span-2' },
  { id: 5, label: 'Salongen', span: 'col-span-2' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function Gallery() {
  return (
    <section id="gallery" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/98 to-charcoal pointer-events-none" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Galleri
          </p>
          <h2 className="heading-lg mb-4">Vårt arbeid</h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Bli inspirert av våre frisyrer og behandlinger.
          </p>
          <DecorativeLine className="mt-8" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]"
        >
          {galleryItems.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className={`${item.span} relative group rounded-xl overflow-hidden glass-card cursor-pointer`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-charcoal/80 to-charcoal flex items-center justify-center">
                <div className="text-center">
                  <svg
                    className="w-10 h-10 mx-auto mb-3 text-gold/30 group-hover:text-gold/50 transition-colors duration-300"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                  <p className="text-white/40 text-sm font-medium">
                    {item.label}
                  </p>
                  <p className="text-white/20 text-xs mt-1">
                    [Bilde placeholder]
                  </p>
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-gold/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
                <span className="text-white text-sm font-medium">
                  {item.label}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-10">
          <p className="text-white/30 text-sm">
            Bildene er plassholdere.{' '}
            <span className="text-gold/60">
              [Erstatt med faktiske salongbilder]
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}
