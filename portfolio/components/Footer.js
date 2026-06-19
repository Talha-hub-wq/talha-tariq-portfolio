'use client'

import { profile } from '@/data/profile'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-brown-700 text-beige-200 py-12">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-display text-xl font-bold text-cream mb-1">{profile.name}</p>
            <p className="text-beige-300 text-sm">AI / ML Engineer & Systems Architect</p>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-cream transition-colors">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-cream transition-colors">
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} className="hover:text-cream transition-colors">
              Email
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-brown-600 text-center text-sm text-beige-300">
          <p>&copy; {year} {profile.name}. Built with Next.js, Tailwind CSS &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  )
}
