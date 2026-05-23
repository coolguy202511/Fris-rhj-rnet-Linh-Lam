'use client'

import { motion } from 'framer-motion'

interface DecorativeLineProps {
  className?: string
}

export default function DecorativeLine({ className = '' }: DecorativeLineProps) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <motion.span
        initial={{ width: 0 }}
        whileInView={{ width: 40 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        className="h-px bg-gold/40"
      />
      <span className="w-2 h-2 rotate-45 border border-gold/40" />
      <motion.span
        initial={{ width: 0 }}
        whileInView={{ width: 40 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        className="h-px bg-gold/40"
      />
    </div>
  )
}
