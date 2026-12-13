'use client'

import { motion, useReducedMotion } from 'motion/react'
import Marker from '@/components/Marker'

// The narrative of the product, told in five beats. Built to be walked
// through on camera: each beat reveals as you scroll.
const BEATS = [
  {
    k: 'The problem',
    title: '“You’re a 72% match.” Says who?',
    body: 'Most CV tools ask an AI for a number and print it. Run it twice, get two scores. No one can tell you where the number came from.',
    visual: (
      <div className="flex items-end gap-3 font-mono">
        {[72, 58, 81].map((n, i) => (
          <span key={i} className="display text-6xl text-ink/25 line-through decoration-signal decoration-2">
            {n}%
          </span>
        ))}
        <span className="hand -rotate-6 self-start text-2xl text-signal">same CV, 3 runs?!</span>
      </div>
    ),
  },
  {
    k: 'Step 1 · Read',
    title: 'Your CV becomes evidence.',
    body: 'Each requirement is matched to an exact quote from your CV. No quote, no credit. The model is not allowed to assume skills you never wrote down.',
    visual: (
      <p className="border-l-2 border-signal pl-4 text-lg italic text-ink-2">
        “Wrote SQL queries joining 6 tables to analyse 2M sales records”
        <span className="mt-2 block font-mono text-[11px] not-italic text-met">→ SQL · met</span>
      </p>
    ),
  },
  {
    k: 'Step 2 · Research',
    title: 'Requirements come from the real market.',
    body: 'For the roles you target, the copilot searches current job postings and labour data, and every requirement keeps a link to where it was found.',
    visual: (
      <div className="flex flex-wrap gap-2">
        {['indeed.com', 'onetonline.org', 'bls.gov', 'linkedin.com/jobs', 'learn.microsoft.com'].map((h) => (
          <span key={h} className="rounded-full border border-ink/20 bg-card px-3 py-1 font-mono text-xs">
            {h} ↗
          </span>
        ))}
      </div>
    ),
  },
  {
    k: 'Step 3 · Score',
    title: 'The maths is fixed. And visible.',
    body: 'Must-haves weigh ×3, important skills ×2, nice-to-haves ×1. Met earns full credit, partial half. Same evidence, same score, every time.',
    visual: (
      <p className="rounded-xl bg-ink px-5 py-4 font-mono text-sm text-paper">
        Σ(weight × credit) / Σ weight = 10 / 14 = <span className="text-signal">68%</span>
      </p>
    ),
  },
  {
    k: 'Step 4 · Plan',
    title: 'Every gap gets a way out.',
    body: 'Gaps are ranked by severity with a time estimate and real resources. Links are checked before you see them, so nothing leads to a dead page.',
    visual: (
      <div className="space-y-2 text-sm">
        {[
          ['A/B testing', 'critical', '3 wks'],
          ['Power BI', 'moderate', '2 wks'],
        ].map(([s, sev, w]) => (
          <div key={s} className="flex items-center justify-between rounded-xl border border-line bg-card px-4 py-2.5">
            <span>{s}</span>
            <span className="font-mono text-[11px] text-muted">
              <span className={sev === 'critical' ? 'text-missing' : 'text-partial'}>{sev}</span> · {w}
            </span>
          </div>
        ))}
      </div>
    ),
  },
]

export default function StorySection() {
  const reduce = useReducedMotion()
  return (
    <section id="method" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-28">
      <p className="eyebrow">The idea</p>
      <h2 className="display mt-4 max-w-3xl text-5xl sm:text-6xl">
        From a PDF to a plan, in <Marker>four honest steps</Marker>.
      </h2>
      <ol className="mt-14 space-y-6">
        {BEATS.map((b, i) => (
          <motion.li
            key={b.k}
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ type: 'spring', stiffness: 120, damping: 22 }}
            className={`grid items-center gap-8 rounded-[24px] border p-7 sm:p-10 md:grid-cols-2 ${
              i === 0 ? 'border-ink/15 bg-paper-2' : 'border-line bg-card'
            }`}
          >
            <div>
              <p className="eyebrow">
                <span className="text-signal">{String(i).padStart(2, '0')}</span> — {b.k}
              </p>
              <h3 className="display mt-3 text-4xl">{b.title}</h3>
              <p className="mt-4 max-w-md leading-relaxed text-ink-2">{b.body}</p>
            </div>
            <motion.div
              initial={reduce ? false : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ delay: 0.15, type: 'spring', stiffness: 120, damping: 22 }}
            >
              {b.visual}
            </motion.div>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
