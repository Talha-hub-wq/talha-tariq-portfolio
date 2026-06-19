'use client'

import { profile } from '@/data/profile'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import Reveal, { RevealStagger, RevealItem } from '@/components/ui/Reveal'

export default function Stats() {
  return (
    <section className="py-16 bg-beige-50 border-y border-beige-200">
      <div className="section-container">
        <RevealStagger className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {profile.stats.map((stat) => (
            <RevealItem key={stat.label}>
              <AnimatedCounter value={stat.value} suffix={stat.suffix} label={stat.label} />
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  )
}
