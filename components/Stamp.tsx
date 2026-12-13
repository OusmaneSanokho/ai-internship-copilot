'use client'

import { motion, useReducedMotion } from 'motion/react'

/** A rubber stamp that slams onto the page. */
export default function Stamp({
  children,
  color = 'var(--signal)',
  delay = 0,
  rotate = -8,
  className = '',
}: {
  children: React.ReactNode
  color?: string
  delay?: number
  rotate?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={`pointer-events-none select-none rounded-lg border-[3px] px-3 py-1.5 text-center font-mono font-bold uppercase tracking-[0.12em] ${className}`}
      style={{ color, borderColor: color, rotate, mixBlendMode: 'multiply' }}
      initial={reduce ? false : { opacity: 0, scale: 2.2 }}
      whileInView={{ opacity: 0.92, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, type: 'spring', stiffness: 500, damping: 22 }}
    >
      {children}
    </motion.div>
  )
}
