'use client'

import { motion, useReducedMotion } from 'motion/react'

/** A hand-drawn underline that draws itself under a word. */
export default function Scribble({ children, delay = 0.3, color = 'var(--signal)' }: { children: React.ReactNode; delay?: number; color?: string }) {
  const reduce = useReducedMotion()
  return (
    <span className="relative inline-block">
      {children}
      <svg aria-hidden viewBox="0 0 200 20" preserveAspectRatio="none" className="absolute -bottom-[0.12em] left-0 h-[0.28em] w-full overflow-visible">
        <motion.path
          d="M3 13 C 40 5, 80 4, 120 8 S 180 14, 197 6"
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay, ease: 'easeInOut' }}
        />
      </svg>
    </span>
  )
}
