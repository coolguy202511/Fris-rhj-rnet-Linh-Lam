'use client'

import { motion } from 'framer-motion'
import DecorativeLine from './DecorativeLine'

const openingHours = [
  { day: 'Mandag', hours: 'Stengt' },
  { day: 'Tirsdag', hours: '09:00 – 17:00' },
  { day: 'Onsdag', hours: '09:00 – 17:00' },
  { day: 'Torsdag', hours: '09:00 – 19:00' },
  { day: 'Fredag', hours: '09:00 – 17:00' },
  { day: 'Lørdag', hours: '09:00 – 15:00' },
  { day: 'Søndag', hours: 'Stengt' },
]

export default function Contact() {
  return (
    <section id="contact" className="section-padding relative">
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
            Kontakt
          </p>
          <h2 className="heading-lg mb-4">Ta kontakt</h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Vi gleder oss til å høre fra deg. Bestill time, eller kom innom for
            en uforpliktende prat om din neste frisyre.
          </p>
          <DecorativeLine className="mt-8" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left column – info + hours */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="space-y-10"
          >
            {/* Contact info */}
            <div className="glass-card p-8 md:p-10">
              <h3 className="heading-md text-white mb-6">
                Frisørhjørnet – Linh Lam
              </h3>

              <div className="space-y-5">
                <a
                  href="https://maps.google.com/?q=Skårersletta+10+1473+Lørenskog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-gold/20 transition-colors duration-300">
                    <svg
                      className="w-4 h-4 text-gold"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white/70 group-hover:text-white transition-colors duration-300">
                      Skårersletta 10
                    </p>
                    <p className="text-white/50 text-sm">
                      1473 Lørenskog, Norge
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+4767973885"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors duration-300">
                    <svg
                      className="w-4 h-4 text-gold"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white/70 group-hover:text-white transition-colors duration-300 text-lg">
                      +47 67 97 38 85
                    </p>
                    <p className="text-white/30 text-xs">Ring for timebestilling</p>
                  </div>
                </a>
              </div>

              <div className="mt-8 pt-8 border-t border-white/5">
                <a
                  href="tel:+4767973885"
                  className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-medium text-charcoal bg-gold rounded-full hover:bg-gold/90 transition-all duration-300 shadow-gold"
                >
                  Ring oss nå
                </a>
              </div>
            </div>

            {/* Opening hours */}
            <div className="glass-card p-8 md:p-10">
              <h3 className="heading-md text-white mb-6">Åpningstider</h3>
              <div className="space-y-3">
                {openingHours.map((item) => (
                  <div
                    key={item.day}
                    className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
                  >
                    <span className="text-white/60 text-sm">{item.day}</span>
                    <span
                      className={`text-sm font-medium ${
                        item.hours === 'Stengt'
                          ? 'text-red-400/60'
                          : 'text-white/80'
                      }`}
                    >
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-white/30 text-xs">
                [Rediger åpningstidene i komponenten Contact.tsx]
              </p>
            </div>
          </motion.div>

          {/* Right column – Map + Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="space-y-10"
          >
            {/* Map */}
            <div className="glass-card overflow-hidden h-[280px] md:h-[320px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1998.5!2d10.9536!3d59.9311!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x464173a8e5c5b6d7%3A0x123456789abcdef!2sSk%C3%A5rersletta+10%2C+1473+L%C3%B8renskog!5e0!3m2!1sno!2sno!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(0.9) hue-rotate(180deg) saturate(0.5)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Kart – Skårersletta 10, Lørenskog"
                className="rounded-2xl"
              />
            </div>

            {/* Contact form */}
            <div className="glass-card p-8 md:p-10">
              <h3 className="heading-md text-white mb-6">Send oss en melding</h3>

              <form
                className="space-y-5"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm text-white/50 mb-2">
                      Navn
                    </label>
                    <input
                      type="text"
                      id="name"
                      placeholder="Ditt navn"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:outline-none focus:border-gold/50 focus:bg-white/10 transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm text-white/50 mb-2">
                      E-post
                    </label>
                    <input
                      type="email"
                      id="email"
                      placeholder="din@epost.no"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:outline-none focus:border-gold/50 focus:bg-white/10 transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm text-white/50 mb-2">
                    Telefon <span className="text-white/20">(valgfritt)</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    placeholder="+47 123 45 678"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:outline-none focus:border-gold/50 focus:bg-white/10 transition-all duration-300"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm text-white/50 mb-2">
                    Melding
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Hva kan vi hjelpe deg med?"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:outline-none focus:border-gold/50 focus:bg-white/10 transition-all duration-300 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-3.5 text-sm font-medium text-charcoal bg-gold rounded-xl hover:bg-gold/90 transition-all duration-300 shadow-gold"
                >
                  Send melding
                </button>

                <p className="text-center text-white/20 text-xs">
                  [Skjemaet må kobles til en backend eller e-posttjeneste]
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
