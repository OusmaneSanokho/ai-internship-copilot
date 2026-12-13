'use client'

import { motion, useReducedMotion } from 'motion/react'

/** Text swept with a highlighter pen when it scrolls into view. */
export default function Marker({
  children,
  color = 'var(--marker)',
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  color?: string
  delay?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  return (
    <span className={`relative isolate inline-block ${className}`}>
      <motion.span
        aria-hidden
        className="marker-ink"
        style={{ background: color }}
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.6, delay, ease: [0.65, 0, 0.35, 1] }}
      />
      {children}
    </span>
  )
}
