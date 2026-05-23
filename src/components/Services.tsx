'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import DecorativeLine from './DecorativeLine'

interface ServiceDetail {
  heading: string
  items: string[]
}

interface Service {
  title: string
  desc: string
  icon: JSX.Element
  details: ServiceDetail[]
}

const services: Service[] = [
  {
    title: 'Dameklipp',
    desc: 'Profesjonell dameklipp tilpasset din personlige stil, hårtype og ansiktsform.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 3L9 14l-3-3L2 15l7 7 11-11" />
        <path d="M17 8l2-2" />
      </svg>
    ),
    details: [
      {
        heading: 'Hva inkluderer en dameklipp?',
        items: [
          'Grundig konsultasjon og håranalyse',
          'Vask med profesjonelle hårprodukter',
          'Klipp etter dine ønsker og behov',
          'Fønning og styling',
          'Råd om hjemmepleie og vedlikehold',
        ],
      },
      {
        heading: 'Teknikker vi bruker',
        items: [
          'Klassisk saks- og maskinklipp',
          'Teksturering og tynning',
          'Lagdelte klipp for volum og bevegelse',
          'Presisjonsklipp for skarpe linjer',
        ],
      },
      {
        heading: 'Anbefalt vedlikehold',
        items: [
          'For å holde frisyren flottest anbefaler vi klipp hver 6.–8. uke.',
          'Vi gir deg gjerne råd om produkter som passer din hårtype.',
        ],
      },
    ],
  },
  {
    title: 'Herreklipp',
    desc: 'Presisjonsklipp for menn – fra klassisk til moderne. Alltid med råd om styling og vedlikehold.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    details: [
      {
        heading: 'Hva inkluderer en herreklipp?',
        items: [
          'Konsultasjon og vurdering av hårtype',
          'Vask og balsam',
          'Presisjonsklipp med saks og/eller maskin',
          'Tynning og teksturering',
          'Styling og veiledning',
        ],
      },
      {
        heading: 'Stiler vi tilbyr',
        items: [
          'Klassisk herreklipp',
          'Moderne fade og undercut',
          'Langt hår – trimming og forming',
          'Skjeggtrimming og forming',
        ],
      },
      {
        heading: 'Vedlikehold',
        items: [
          'Vi anbefaler klipp hver 4.–6. uke for å holde formen.',
          'Gode produkter gjør det enkelt å style hjemme – vi hjelper deg å velge.',
        ],
      },
    ],
  },
  {
    title: 'Barneklipp',
    desc: 'Trygg og hyggelig klipp for de minste. Vi sørger for en positiv opplevelse for barn i alle aldre.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M20 21a8 8 0 1 0-16 0" />
      </svg>
    ),
    details: [
      {
        heading: 'Hva inkluderer en barneklipp?',
        items: [
          'Rolig og tilpasset konsultasjon',
          'Skånsom vask',
          'Klipp i barnets tempo',
          'Leken og trygg atmosfære',
          'Liten overraskelse etter endt klipp',
        ],
      },
      {
        heading: 'Alder',
        items: [
          'Vi klipper barn fra småbarnsalderen og oppover.',
          'Vi tilpasser opplevelsen etter barnets alder og trygghet.',
        ],
      },
      {
        heading: 'Tips til foreldre',
        items: [
          'Fortell barnet på forhånd at dere skal til frisøren – gjerne på en positiv måte.',
          'Vi setter av god tid, så det er rom for pauser underveis.',
        ],
      },
    ],
  },
  {
    title: 'Hårfarge',
    desc: 'Alt fra naturlige nyanser til markante forandringer. Balayage, highlights, helfarging og mer.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="13.5" cy="6.5" r="2.5" />
        <path d="M7 17l2-2" />
        <path d="M17 8l4-4" />
        <path d="M5 14l3-3" />
        <path d="M8 11l4-4" />
        <path d="M14 5l-2 2" />
        <path d="M4 20h16" />
      </svg>
    ),
    details: [
      {
        heading: 'Fargebehandlinger vi tilbyr',
        items: [
          'Helfarging – dekning av grått hår eller helt ny farge',
          'Highlights / Lowlights – naturlige striper og dybde',
          'Balayage / Ombre – solkysste effekter og myke overganger',
          'Toninger – frisk opp glansen og juster nyansen',
        ],
      },
      {
        heading: 'Våre produkter',
        items: [
          'Vi samarbeider med anerkjente leverandører for å sikre best mulig kvalitet.',
          'Våre fargeprodukter er skånsomme og gir langvarig resultat.',
        ],
      },
      {
        heading: 'Vedlikeholdstips',
        items: [
          'Bruk fargebeskyttende sjampo og balsam for å bevare fargen lengst mulig.',
          'Unngå for mye sol og varme stylingverktøy.',
          'Vi gir deg gjerne en personlig pleierutine.',
        ],
      },
    ],
  },
  {
    title: 'Styling',
    desc: 'Festfrisyrer, brudesetting, daglig styling – vi fremhever det beste i håret ditt for enhver anledning.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    details: [
      {
        heading: 'Stylingtjenester',
        items: [
          'Festfrisyrer – oppsatte frisyrer, krøller og bølger',
          'Brudefrisyrer – prøvestyling og styling på den store dagen',
          'Daglig styling – fønning, glatting, volum og tekstur',
          'Håroppstikk – elegante og moderne oppsett',
        ],
      },
      {
        heading: 'Produkter vi anbefaler',
        items: [
          'Vi bruker og anbefaler stylingprodukter av høy kvalitet.',
          'Produkter som gir hold uten å tynge håret.',
          'Vi hjelper deg å finne produktene som passer din hårtype.',
        ],
      },
      {
        heading: 'Råd om hjemmestyling',
        items: [
          'Vi gir deg konkrete tips for å gjenskape stylingen hjemme.',
          'Vi anbefaler verktøy og produkter som gjør det enkelt.',
        ],
      },
    ],
  },
  {
    title: 'Hårpleie',
    desc: 'Dypvirkende hårkur, revitaliserende behandlinger og pleie tilpasset din hårtype og behov.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.9C15.5 4.9 17 3.5 19 2c1 2 2 4.5 2 8 0 5-3 10-7 10" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
    details: [
      {
        heading: 'Pleiebehandlinger',
        items: [
          'Dypvirkende hårkur – intensiv fuktighet og næring',
          'Revitaliserende behandling – styrker og reparerer skadet hår',
          'Hodebunnsbehandling – beroligende og balanserende',
          'Proteinbehandling – for tynt og livløst hår',
        ],
      },
      {
        heading: 'Anbefalt frekvens',
        items: [
          'For best resultat anbefaler vi en pleiebehandling hver 4.–6. uke.',
          'Vi setter sammen en personlig pleieplan for akkurat ditt hår.',
        ],
      },
      {
        heading: 'Hjemmepleie',
        items: [
          'Vi gir deg råd om produkter og rutiner for å opprettholde resultatene.',
          'Riktig hjemmepleie er nøkkelen til et friskt og vakkert hår.',
        ],
      },
    ],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function Services() {
  const [activeService, setActiveService] = useState<Service | null>(null)

  const closeModal = useCallback(() => setActiveService(null), [])

  useEffect(() => {
    if (activeService) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [activeService])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal()
    }
    if (activeService) {
      window.addEventListener('keydown', handleKeyDown)
      return () => window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeService, closeModal])

  return (
    <>
      <section id="services" className="section-padding relative">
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
              Våre tjenester
            </p>
            <h2 className="heading-lg mb-4">Profesjonell hårpleie for alle</h2>
            <p className="text-white/50 max-w-2xl mx-auto">
              Fra klassisk klipp til avanserte fargeteknikker – vi tilbyr et bredt
              spekter av tjenester for kvinner, menn og barn.
            </p>
            <DecorativeLine className="mt-8" />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((service) => (
              <motion.button
                key={service.title}
                variants={cardVariants}
                onClick={() => setActiveService(service)}
                className="group relative glass-card p-8 hover-lift cursor-pointer text-left w-full"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center text-gold/70 group-hover:text-gold group-hover:bg-gold/10 transition-all duration-500 mb-6">
                    <span className="w-7 h-7">{service.icon}</span>
                  </div>

                  <h3 className="heading-md text-white mb-3 group-hover:text-gold transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-white/50 text-sm leading-relaxed group-hover:text-white/60 transition-colors duration-300">
                    {service.desc}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-gold/50 group-hover:text-gold transition-colors duration-300">
                    <span className="text-xs font-medium tracking-wider uppercase">
                      Les mer
                    </span>
                    <svg
                      className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 md:p-8"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="absolute inset-0 bg-charcoal/80 backdrop-blur-sm"
            />

            {/* Modal panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              role="dialog"
              aria-modal="true"
              aria-label={activeService.title}
              className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto glass-card-dark p-8 md:p-12"
            >
              {/* Close button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all duration-300"
                aria-label="Lukk"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>

              {/* Header */}
              <div className="flex items-center gap-5 mb-8">
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center text-gold flex-shrink-0">
                  <span className="w-7 h-7">{activeService.icon}</span>
                </div>
                <div>
                  <h3 className="heading-md text-white">{activeService.title}</h3>
                  <p className="text-white/50 text-sm mt-1">{activeService.desc}</p>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-8">
                {activeService.details.map((section) => (
                  <div key={section.heading}>
                    <h4 className="text-sm font-medium text-gold tracking-wider uppercase mb-3">
                      {section.heading}
                    </h4>
                    <ul className="space-y-2">
                      {section.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-white/60">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold/40 flex-shrink-0 mt-2" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="mt-10 pt-8 border-t border-white/5 flex flex-col sm:flex-row gap-4">
                <a
                  href="#contact"
                  onClick={closeModal}
                  className="inline-flex items-center justify-center px-8 py-3 text-sm font-medium text-charcoal bg-gold rounded-full hover:bg-gold/90 transition-all duration-300 shadow-gold"
                >
                  Bestill time
                </a>
                <button
                  onClick={closeModal}
                  className="inline-flex items-center justify-center px-8 py-3 text-sm font-medium text-white/60 border border-white/10 rounded-full hover:border-white/20 hover:text-white transition-all duration-300"
                >
                  Lukk
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
