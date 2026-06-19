'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { profile } from '@/data/profile'
import Reveal from '@/components/ui/Reveal'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center section-padding pt-28 overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-beige-200/40 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-beige-100/60 rounded-full blur-3xl" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-beige-100/50 via-transparent to-transparent" />
      </div>

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Profile Image */}
          <Reveal direction="right" className="flex justify-center lg:justify-end order-1 lg:order-2">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-beige-200 to-brown-200 rounded-3xl rotate-3 scale-105 opacity-60" />
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl overflow-hidden border-4 border-white shadow-float bg-beige-100">
                <Image
                  src={profile.profileImage}
                  alt={`${profile.name} — AI/ML Engineer`}
                  fill
                  sizes="(max-width: 640px) 256px, 320px"
                  className="object-cover object-top"
                  priority
                />
              </div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8, type: 'spring', stiffness: 200 }}
                className="absolute -bottom-4 -right-4 bg-white border border-beige-200 rounded-2xl px-4 py-2 shadow-card"
              >
                <span className="text-sm font-semibold text-brown-600">Available for work</span>
                <span className="inline-block w-2 h-2 bg-green-500 rounded-full ml-2 animate-pulse" />
              </motion.div>
            </motion.div>
          </Reveal>

          {/* Text Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <Reveal delay={0.1}>
              <p className="section-number mb-4">Hello, I&apos;m</p>
            </Reveal>

            <Reveal delay={0.2}>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-brown-700 leading-[1.1] mb-4">
                {profile.name}
              </h1>
            </Reveal>

            <Reveal delay={0.3}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-brown-400 mb-6">
                {profile.title}{' '}
                <span className="text-brown-500">{profile.subtitle}</span>
              </h2>
            </Reveal>

            <Reveal delay={0.4}>
              <p className="text-lg text-brown-400 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
                {profile.tagline}
              </p>
            </Reveal>

            <Reveal delay={0.5}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <a href="#projects" className="btn-primary">
                  View My Work
                </a>
                <a href="#contact" className="btn-secondary">
                  Get In Touch
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.6}>
              <div className="flex items-center gap-6 justify-center lg:justify-start text-brown-400">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brown-600 transition-colors font-medium text-sm"
                  aria-label="GitHub profile"
                >
                  GitHub
                </a>
                <span className="w-1 h-1 bg-beige-300 rounded-full" />
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brown-600 transition-colors font-medium text-sm"
                  aria-label="LinkedIn profile"
                >
                  LinkedIn
                </a>
                <span className="w-1 h-1 bg-beige-300 rounded-full" />
                <a
                  href={`mailto:${profile.email}`}
                  className="hover:text-brown-600 transition-colors font-medium text-sm"
                >
                  Email
                </a>
                <span className="w-1 h-1 bg-beige-300 rounded-full hidden sm:inline" />
                <span className="text-sm hidden sm:inline">{profile.location}</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
