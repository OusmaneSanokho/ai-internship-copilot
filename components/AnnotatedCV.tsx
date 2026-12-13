'use client'

import { motion, useReducedMotion } from 'motion/react'

// Hero scene: a CV being marked up the way a recruiter would, line by line,
// ending with a verdict stamp. Plays once on load (about 4 seconds).

const ease = [0.65, 0, 0.35, 1] as const

function Hl({ children, color, delay }: { children: React.ReactNode; color: string; delay: number }) {
  const reduce = useReducedMotion()
  return (
    <span className="relative isolate">
      <motion.span
        aria-hidden
        className="marker-ink"
        style={{ background: color }}
        initial={reduce ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.55, delay, ease }}
      />
      {children}
    </span>
  )
}

function Note({
  children,
  delay,
  className,
  color = 'var(--ink)',
  rotate = -3,
}: {
  children: React.ReactNode
  delay: number
  className: string
  color?: string
  rotate?: number
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={`hand absolute z-20 text-[22px] sm:text-[26px] ${className}`}
      style={{ color, rotate }}
      initial={reduce ? false : { opacity: 0, y: 6, filter: 'blur(3px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.45, delay }}
    >
      {children}
    </motion.div>
  )
}

const Line = ({ w }: { w: string }) => <div className="h-[7px] rounded-full bg-ink/10" style={{ width: w }} />

export default function AnnotatedCV() {
  const reduce = useReducedMotion()
  return (
    <div className="relative mx-auto w-full max-w-[520px] pb-10 pr-0 sm:pr-24">
      {/* sheet underneath */}
      <div className="absolute left-3 top-4 h-[92%] w-[88%] rotate-3 rounded-[6px] border border-line bg-paper-2 sm:w-[78%]" />

      <motion.div
        className="relative z-10 w-[92%] -rotate-2 rounded-[6px] border border-line bg-[#fffdf8] p-6 text-[12.5px] leading-relaxed text-ink-2 shadow-[0_40px_80px_-40px_rgba(20,20,19,0.45)] sm:w-[82%] sm:p-7"
        initial={reduce ? false : { opacity: 0, y: 30, rotate: -6 }}
        animate={{ opacity: 1, y: 0, rotate: -2 }}
        transition={{ type: 'spring', stiffness: 90, damping: 16 }}
      >
        <p className="display text-[30px] leading-none text-ink">Sam Rivera</p>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Business Analytics student · Lyon</p>

        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">Experience</p>
        <div className="mt-2 border-t border-line pt-2">
          <p className="font-medium text-ink">Data intern — Maison Verte</p>
          <p>
            Wrote <Hl color="var(--marker)" delay={0.9}>SQL queries joining 6 tables</Hl> to analyse 2M sales records.
          </p>
          <div className="mt-2 space-y-1.5">
            <Line w="92%" />
            <Line w="70%" />
          </div>
        </div>

        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">Projects</p>
        <div className="mt-2 border-t border-line pt-2">
          <p>
            Churn study in Python, results shown as <Hl color="var(--marker-pink)" delay={1.9}>matplotlib charts</Hl>.
          </p>
          <div className="mt-2 space-y-1.5">
            <Line w="85%" />
            <Line w="55%" />
          </div>
        </div>

        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">Skills</p>
        <div className="mt-2 border-t border-line pt-2">
          <p>
            <Hl color="var(--marker)" delay={1.4}>Python (pandas)</Hl> · SQL · Excel · English C1
          </p>
        </div>

        {/* the missing item, circled in red */}
        <div className="relative mt-5 h-9">
          <svg aria-hidden viewBox="0 0 200 40" preserveAspectRatio="none" className="absolute -left-2 top-0 h-full w-[62%] overflow-visible">
            <motion.path
              d="M10 22 C 10 6, 120 2, 185 12 C 205 20, 190 36, 110 37 C 40 38, 4 32, 14 16"
              fill="none"
              stroke="var(--missing)"
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7, delay: 2.7, ease }}
            />
          </svg>
          <motion.p
            className="hand relative pl-3 pt-1 text-[19px] text-missing/80"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 0.4 }}
          >
            no A/B testing?
          </motion.p>
        </div>
      </motion.div>

      {/* margin notes */}
      <Note delay={1.3} className="right-0 top-[33%] hidden sm:block" color="var(--met)" rotate={-4}>
        SQL ✓ must-have
      </Note>

      <Note delay={2.3} className="-right-2 top-[56%] hidden sm:block" color="var(--partial)" rotate={3}>
        dashboards? partial
      </Note>

      {/* verdict stamp */}
      <motion.div
        className="absolute bottom-2 right-2 z-30 sm:bottom-6 sm:right-4"
        initial={reduce ? false : { opacity: 0, scale: 2.4, rotate: -20 }}
        animate={{ opacity: 1, scale: 1, rotate: -10 }}
        transition={{ delay: 3.4, type: 'spring', stiffness: 520, damping: 20 }}
      >
        <div className="rounded-xl border-[3px] border-signal bg-paper/70 px-4 py-2 text-center text-signal backdrop-blur-[1px]" style={{ mixBlendMode: 'multiply' }}>
          <p className="display text-5xl leading-none">68%</p>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">Competitive</p>
        </div>
      </motion.div>
    </div>
  )
}
