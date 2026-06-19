'use client'

import { motion } from 'framer-motion'
import { skillCategories } from '@/data/skills'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal, { RevealStagger, RevealItem } from '@/components/ui/Reveal'

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-beige-50">
      <div className="section-container">
        <SectionHeading
          number="02"
          title="Skills & Expertise"
          subtitle="Technologies I work with to build intelligent systems"
        />

        <RevealStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <RevealItem key={category.title}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="card-premium h-full group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl" role="img" aria-hidden="true">
                    {category.icon}
                  </span>
                  <h3 className="font-display text-lg font-bold text-brown-700 group-hover:text-brown-600 transition-colors">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className="tech-badge">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  )
}
