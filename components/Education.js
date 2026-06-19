'use client'

import { motion } from 'framer-motion'
import { education } from '@/data/education'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal, { RevealStagger, RevealItem } from '@/components/ui/Reveal'

export default function Education() {
  return (
    <section id="education" className="section-padding bg-cream">
      <div className="section-container">
        <SectionHeading
          number="05"
          title="Education & Certifications"
          subtitle="Academic foundation and professional credentials"
        />

        <RevealStagger className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {education.map((item) => (
            <RevealItem key={item.degree}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="card-premium h-full relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-brown-400 to-beige-300" />

                <span className="text-sm text-brown-400 font-mono bg-beige-100 px-3 py-1 rounded-full inline-block mb-4">
                  {item.period}
                </span>

                <h3 className="font-display text-xl font-bold text-brown-700 mb-2">
                  {item.degree}
                </h3>

                <p className="text-brown-500 font-medium mb-1">
                  {item.institution}
                </p>
                <p className="text-brown-400 text-sm mb-4">{item.location}</p>

                <p className="text-brown-500 text-sm leading-relaxed">{item.details}</p>
              </motion.div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  )
}
