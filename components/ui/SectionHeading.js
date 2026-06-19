'use client'

import { motion } from 'framer-motion'

export default function SectionHeading({ number, title, subtitle, align = 'left' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}
    >
      <div className={`flex items-center gap-4 mb-4 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="section-number">{number}.</span>
        <div className="h-px flex-1 max-w-xs bg-beige-300" />
      </div>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-brown-700 tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-brown-400 text-lg max-w-2xl">{subtitle}</p>
      )}
    </motion.div>
  )
}
