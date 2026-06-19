'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView, useSpring, useMotionValueEvent } from 'framer-motion'

function AnimatedNumber({ value, suffix = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const spring = useSpring(0, { stiffness: 50, damping: 20 })
  const [display, setDisplay] = useState(0)

  useMotionValueEvent(spring, 'change', (v) => setDisplay(Math.round(v)))

  useEffect(() => {
    if (isInView) spring.set(value)
  }, [isInView, spring, value])

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  )
}

export default function AnimatedCounter({ value, suffix = '', label }) {
  return (
    <div className="text-center">
      <div className="font-display text-4xl md:text-5xl font-bold text-brown-600 mb-2">
        <AnimatedNumber value={value} suffix={suffix} />
      </div>
      <p className="text-sm text-brown-400 font-medium tracking-wide uppercase">{label}</p>
    </div>
  )
}
