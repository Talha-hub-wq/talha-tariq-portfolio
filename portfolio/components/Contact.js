'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { profile } from '@/data/profile'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const raw = process.env.NEXT_PUBLIC_FORMSPREE_ID?.trim()
      const formspreeId = raw?.match(/formspree\.io\/f\/([a-zA-Z0-9]+)/)?.[1] || raw

      if (!formspreeId) {
        setError('Contact form is not configured. Please email directly.')
        setLoading(false)
        return
      }

      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitted(true)
        setFormData({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        throw new Error('Submission failed')
      }
    } catch {
      setError('Failed to send message. Please try again or email directly.')
    } finally {
      setLoading(false)
    }
  }

  const contactInfo = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { label: 'Location', value: profile.location },
  ]

  return (
    <section id="contact" className="section-padding bg-beige-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-beige-200/40 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionHeading
          number="06"
          title="Get In Touch"
          subtitle="Have a project in mind? Let's build something intelligent together."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          {/* Contact Info */}
          <Reveal direction="left" className="lg:col-span-2 space-y-4">
            {contactInfo.map((info) => (
              <motion.div
                key={info.label}
                whileHover={{ x: 4 }}
                className="card-premium"
              >
                <h3 className="text-sm font-semibold text-brown-400 uppercase tracking-wide mb-1">
                  {info.label}
                </h3>
                {info.href ? (
                  <a href={info.href} className="text-brown-700 hover:text-brown-500 transition-colors font-medium">
                    {info.value}
                  </a>
                ) : (
                  <p className="text-brown-700 font-medium">{info.value}</p>
                )}
              </motion.div>
            ))}

            <div className="card-premium">
              <h3 className="text-sm font-semibold text-brown-400 uppercase tracking-wide mb-3">
                Connect
              </h3>
              <div className="flex gap-4">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-sm py-2 px-4"
                >
                  LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-sm py-2 px-4"
                >
                  GitHub
                </a>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal direction="right" delay={0.15} className="lg:col-span-3">
            <div className="card-premium">
              <h3 className="font-display text-2xl font-bold text-brown-700 mb-6">
                Send a Message
              </h3>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl mb-4 text-sm"
                  role="status"
                >
                  Message sent successfully! I&apos;ll get back to you soon.
                </motion.div>
              )}

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-4 text-sm"
                  role="alert"
                >
                  {error}
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="input-field"
                    aria-label="Your name"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="input-field"
                    aria-label="Your email"
                  />
                </div>

                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="input-field"
                  aria-label="Subject"
                />

                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="input-field"
                  aria-label="Your message"
                />

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.02 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-cream/30 border-t-cream rounded-full animate-spin" />
                      Sending...
                    </span>
                  ) : (
                    'Send Message'
                  )}
                </motion.button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
