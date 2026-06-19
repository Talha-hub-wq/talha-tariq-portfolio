'use client'

import SectionHeading from '@/components/ui/SectionHeading'
import Reveal, { RevealStagger, RevealItem } from '@/components/ui/Reveal'

export default function About() {
  return (
    <section id="about" className="section-padding bg-cream">
      <div className="section-container">
        <SectionHeading
          number="01"
          title="About Me"
          subtitle="Building intelligent systems that solve real-world problems"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Reveal direction="left">
            <div className="card-premium h-full">
              <h3 className="font-display text-2xl font-bold text-brown-700 mb-4">
                Professional Profile
              </h3>
              <p className="text-brown-500 leading-relaxed mb-4">
                I&apos;m a Data Scientist &amp; AI/ML Engineer with a proven track record of designing
                and implementing intelligent systems that solve real-world problems across education,
                recruitment, and enterprise workflows.
              </p>
              <p className="text-brown-500 leading-relaxed">
                Driven by AI and automation, I specialize in building scalable systems using Python,
                FastAPI, and modern ML frameworks — from RAG pipelines and computer vision to
                production MCP servers and intelligent automation platforms.
              </p>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.15}>
            <div className="card-premium h-full">
              <h3 className="font-display text-2xl font-bold text-brown-700 mb-4">
                Core Expertise
              </h3>
              <RevealStagger className="space-y-3">
                {[
                  'AI-powered systems and ML model development',
                  'RAG & vectorless retrieval-augmented generation',
                  'FastAPI & scalable backend architecture',
                  'Computer vision & NLP applications',
                  'Cloud deployment, Docker & DevOps practices',
                  'MCP agents & LLM tool orchestration',
                ].map((item) => (
                  <RevealItem key={item}>
                    <div className="flex items-start gap-3 text-brown-500">
                      <span className="text-brown-400 mt-1 flex-shrink-0">▹</span>
                      <span>{item}</span>
                    </div>
                  </RevealItem>
                ))}
              </RevealStagger>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
