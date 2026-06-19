'use client'

import { motion } from 'framer-motion'
import { experience } from '@/data/experience'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal, { RevealStagger, RevealItem } from '@/components/ui/Reveal'

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-beige-50">
      <div className="section-container">
        <SectionHeading
          number="04"
          title="Work Experience"
          subtitle="Professional journey in AI/ML engineering"
        />

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-beige-300" />

          <RevealStagger className="space-y-12">
            {experience.map((item, index) => (
              <RevealItem key={item.role + item.company}>
                <div className="relative pl-12 md:pl-20">
                  {/* Timeline dot */}
                  <motion.div
                    whileInView={{ scale: [0, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="absolute left-2.5 md:left-[1.65rem] top-2 w-3 h-3 rounded-full bg-brown-500 border-4 border-beige-50"
                  />

                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="card-premium"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-display text-xl font-bold text-brown-700">
                          {item.role}
                        </h3>
                        <p className="text-brown-500 font-medium">
                          {item.company}
                          <span className="text-brown-300 mx-2">·</span>
                          {item.location}
                        </p>
                      </div>
                      <span className="text-sm text-brown-400 font-mono bg-beige-100 px-3 py-1 rounded-full whitespace-nowrap self-start">
                        {item.period}
                      </span>
                    </div>

                    <ul className="space-y-2 mt-4">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="text-brown-500 text-sm flex items-start gap-2">
                          <span className="text-brown-300 mt-0.5 flex-shrink-0">▹</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </div>
    </section>
  )
}
