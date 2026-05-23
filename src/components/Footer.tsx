'use client'

import { motion } from 'framer-motion'

const quickLinks = [
  { href: '#hero', label: 'Hjem' },
  { href: '#about', label: 'Om oss' },
  { href: '#services', label: 'Tjenester' },
  { href: '#gallery', label: 'Galleri' },
  { href: '#reviews', label: 'Anmeldelser' },
  { href: '#contact', label: 'Kontakt' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-charcoal/95">
      {/* Decorative top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="container-custom py-16 md:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="sm:col-span-2 lg:col-span-1"
          >
            <a href="#hero" className="inline-flex flex-col leading-none mb-4">
              <span className="font-serif text-xl tracking-wide text-white">
                Frisørhjørnet
              </span>
              <span className="gold-text text-xs font-medium tracking-[0.2em] uppercase -mt-0.5">
                – Linh Lam
              </span>
            </a>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Din lokale frisørsalong i Lørenskog. Personlig service, moderne
              styling og kvalitet i fokus.
            </p>
          </motion.div>

          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-sm font-medium text-white/60 tracking-wider uppercase mb-5">
              Navigasjon
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/40 hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-sm font-medium text-white/60 tracking-wider uppercase mb-5">
              Kontakt
            </h4>
            <ul className="space-y-3 text-sm text-white/40">
              <li>Skårersletta 10</li>
              <li>1473 Lørenskog</li>
              <li>
                <a
                  href="tel:+4767973885"
                  className="hover:text-gold transition-colors duration-300"
                >
                  +47 67 97 38 85
                </a>
              </li>
            </ul>
          </motion.div>


        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="container-custom py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} Frisørhjørnet, Linh Lam. Alle
            rettigheter reservert.
          </p>
          <p className="text-white/20 text-xs">
            Nettside laget med{' '}
            <span className="text-gold/40">&#9829;</span> for lokalsamfunnet
          </p>
        </div>
      </div>
    </footer>
  )
}
