'use client'

import { useState } from 'react'
import ScoreGauge from '@/components/ScoreGauge'
import Stamp from '@/components/Stamp'
import { IMPORTANCE_WEIGHT, STATUS_CREDIT, type Report, type Requirement } from '@/lib/report'

const STATUS_STYLE = {
  met: { label: 'Met', cls: 'bg-met-soft text-met' },
  partial: { label: 'Partial', cls: 'bg-partial-soft text-partial' },
  missing: { label: 'Missing', cls: 'bg-missing-soft text-missing' },
} as const

const IMPORTANCE_LABEL = {
  must_have: 'Must-have',
  important: 'Important',
  nice_to_have: 'Nice-to-have',
} as const

const SEVERITY_STYLE = {
  critical: 'bg-missing text-white',
  moderate: 'bg-partial text-white',
  minor: 'bg-paper-2 text-ink-2',
} as const

function stampLabel(score: Report['score']) {
  if (score.tooBigGap) return 'Not yet'
  if (score.value >= 80) return 'Apply'
  if (score.value >= 65) return 'Competitive'
  if (score.value >= 45) return 'Stretch'
  return 'Not yet'
}

function host(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

function SectionTitle({ n, title, aside }: { n: string; title: string; aside?: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4 border-b border-ink pb-3">
      <h3 className="flex items-baseline gap-3">
        <span className="font-mono text-xs text-signal">{n}</span>
        <span className="display text-3xl sm:text-4xl">{title}</span>
      </h3>
      {aside}
    </div>
  )
}

function SourceChips({ sources }: { sources: { url: string; title: string }[] }) {
  if (sources.length === 0) return <span className="font-mono text-[11px] text-muted">from job description</span>
  return (
    <div className="flex flex-wrap gap-1.5">
      {sources.slice(0, 3).map((s) => (
        <a
          key={s.url}
          href={s.url}
          target="_blank"
          rel="noreferrer"
          title={s.title}
          className="rounded-full border border-line px-2 py-0.5 font-mono text-[10.5px] text-ink-2 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
        >
          {host(s.url)} ↗
        </a>
      ))}
    </div>
  )
}

function RequirementRow({ r, i }: { r: Requirement; i: number }) {
  const s = STATUS_STYLE[r.status]
  const w = IMPORTANCE_WEIGHT[r.importance]
  const c = STATUS_CREDIT[r.status]
  return (
    <li className="rise grid gap-3 py-4 sm:grid-cols-[1fr_120px_92px] sm:items-start sm:gap-6" style={{ ['--d' as string]: `${i * 40}ms` }}>
      <div className="min-w-0">
        <p className="font-medium leading-snug">{r.requirement}</p>
        {r.cv_evidence ? (
          <p className="mt-1.5 text-sm italic text-ink-2">
            <span className="mr-1 font-mono text-[10px] not-italic text-muted">CV</span>
            <span
              className="sweep"
              style={{ ['--sweep' as string]: r.status === 'met' ? 'var(--marker)' : 'var(--marker-pink)', ['--d' as string]: `${i * 40}ms` }}
            >
              “{r.cv_evidence}”
            </span>
          </p>
        ) : null}
        {r.note && <p className="mt-1.5 text-sm text-muted">{r.note}</p>}
        <div className="mt-2">
          <SourceChips sources={r.sources} />
        </div>
      </div>
      <div className="font-mono text-[11px] text-muted sm:text-right">
        {IMPORTANCE_LABEL[r.importance]}
        <div className="text-ink-2">
          ×{w} · {(w * c).toFixed(1).replace('.0', '')}/{w} pts
        </div>
      </div>
      <div className="sm:text-right">
        <span className={`inline-block rounded-full px-2.5 py-1 font-mono text-[11px] font-medium ${s.cls}`}>{s.label}</span>
      </div>
    </li>
  )
}

export default function MatchReport({ report }: { report: Report }) {
  const [showAll, setShowAll] = useState(false)

  if (!report.is_cv) {
    return (
      <div className="panel p-8 text-center">
        <p className="display text-3xl">This doesn’t look like a CV.</p>
        <p className="mt-2 text-muted">Upload a resume or CV as a PDF and try again.</p>
      </div>
    )
  }

  const { score } = report
  const total = report.requirements.length || 1
  const order = { must_have: 0, important: 1, nice_to_have: 2 }
  const reqs = [...report.requirements].sort((a, b) => order[a.importance] - order[b.importance])
  const visible = showAll ? reqs : reqs.slice(0, 8)
  const verified = report.requirements.filter((r) => r.sources.length > 0).length
  const gaps = [...report.gaps].sort(
    (a, b) => ['critical', 'moderate', 'minor'].indexOf(a.severity) - ['critical', 'moderate', 'minor'].indexOf(b.severity),
  )

  return (
    <article className="space-y-16">
      {/* Verdict */}
      <section className="panel grid overflow-hidden md:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col justify-between gap-8 p-7 sm:p-10">
          <div>
            <p className="eyebrow">Match report</p>
            <h2 className="display mt-3 text-4xl sm:text-5xl">
              {report.role_title}
              {report.company && <span className="text-muted"> · {report.company}</span>}
            </h2>
            <p className="mt-5 max-w-prose leading-relaxed text-ink-2">{report.summary}</p>
          </div>
          <div className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
            {(['met', 'partial', 'missing'] as const).map((k) => (
              <div key={k} className="bg-card px-4 py-3">
                <p className="eyebrow">{STATUS_STYLE[k].label}</p>
                <p className="display mt-1 text-3xl tabular-nums">{score.counts[k]}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex flex-col items-center justify-center gap-5 border-t border-line bg-paper p-8 md:border-l md:border-t-0">
          <div className="absolute right-4 top-4">
            <Stamp delay={1.3} className="text-sm" color={score.tooBigGap || score.value < 45 ? 'var(--missing)' : score.value >= 70 ? 'var(--met)' : 'var(--partial)'}>
              {stampLabel(score)}
            </Stamp>
          </div>
          <ScoreGauge score={score.value} />
          <p className="display text-center text-2xl">{score.verdict}</p>
          <div className="w-full max-w-xs">
            <div className="flex justify-between font-mono text-[11px] text-muted">
              <span>Must-have coverage</span>
              <span className="tabular-nums text-ink">{score.mustHaveCoverage}%</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line">
              <div
                className="grow-x h-full rounded-full"
                style={{
                  width: `${score.mustHaveCoverage}%`,
                  background: score.tooBigGap ? 'var(--missing)' : 'var(--ink)',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {score.tooBigGap && (
        <div className="flex gap-4 rounded-2xl border border-missing bg-missing-soft p-5 text-sm">
          <span className="display text-3xl leading-none text-missing">!</span>
          <p className="text-ink-2">
            <strong className="text-missing">The gap is too large to apply competitively right now.</strong> Less than half of the
            must-have requirements are covered by your CV. Focus on the critical items in the plan below first, or target a
            more junior version of this role.
          </p>
        </div>
      )}

      {/* Breakdown */}
      <section>
        <SectionTitle
          n="01"
          title="How the score is built"
          aside={
            <p className="hidden font-mono text-[11px] text-muted sm:block">
              {verified}/{total} requirements backed by live sources
            </p>
          }
        />
        <div className="mb-6 grid gap-4 rounded-2xl bg-ink p-6 text-paper sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8">
          <p className="font-mono text-sm sm:text-base">
            Σ(weight × credit) / Σ weight = {score.earned.toFixed(1).replace('.0', '')} / {score.possible} ={' '}
            <span className="text-signal">{score.value}%</span>
          </p>
          <p className="text-xs leading-relaxed text-paper/70">
            Weights: must-have ×3, important ×2, nice-to-have ×1. Credit: met 1, partial 0.5, missing 0. A requirement only counts as
            met when your CV contains a quote that proves it. The AI classifies; the maths is fixed, so the same evidence always
            gives the same score.
          </p>
        </div>
        <ul className="divide-y divide-line">
          {visible.map((r, i) => (
            <RequirementRow key={r.requirement + i} r={r} i={i} />
          ))}
        </ul>
        {reqs.length > 8 && (
          <button type="button" onClick={() => setShowAll((v) => !v)} className="btn btn-ghost mt-4 py-2 text-sm">
            {showAll ? 'Show fewer' : `Show all ${reqs.length} requirements`}
          </button>
        )}
      </section>

      {/* Strengths & weaknesses */}
      <section className="grid gap-10 md:grid-cols-2">
        <div>
          <SectionTitle n="02" title="Strengths" />
          <ol className="space-y-5">
            {report.strengths.map((p, i) => (
              <li key={i} className="flex gap-4">
                <span className="mt-0.5 font-mono text-xs text-met">+{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <p className="font-medium">{p.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-2">{p.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <SectionTitle n="03" title="Weaknesses" />
          <ol className="space-y-5">
            {report.weaknesses.map((p, i) => (
              <li key={i} className="flex gap-4">
                <span className="mt-0.5 font-mono text-xs text-missing">−{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <p className="font-medium">{p.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-2">{p.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Gap plan */}
      {gaps.length > 0 && (
        <section>
          <SectionTitle n="04" title="Your gap plan" aside={<p className="hidden font-mono text-[11px] text-muted sm:block">ordered by severity</p>} />
          <div className="grid gap-4 md:grid-cols-2">
            {gaps.map((g, i) => (
              <div key={i} className="panel flex flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <p className="display text-2xl leading-tight">{g.skill}</p>
                  <span className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wide ${SEVERITY_STYLE[g.severity]}`}>
                    {g.severity}
                  </span>
                </div>
                <p className="mt-3 text-sm text-ink-2">{g.why_it_matters}</p>
                <p className="mt-3 text-sm">
                  <span className="eyebrow mr-2 text-ink">Do this</span>
                  {g.how_to_close}
                </p>
                <p className="mt-3 font-mono text-[11px] text-muted">≈ {g.weeks_to_close} week{g.weeks_to_close > 1 ? 's' : ''} of focused work</p>
                {g.resources.length > 0 && (
                  <ul className="mt-4 space-y-2 border-t border-line-soft pt-4">
                    {g.resources.map((r) => (
                      <li key={r.url}>
                        <a href={r.url} target="_blank" rel="noreferrer" className="group flex items-baseline justify-between gap-3 text-sm">
                          <span className="link">{r.title}</span>
                          <span className="shrink-0 font-mono text-[10.5px] text-muted group-hover:text-signal">
                            {r.kind.replace('_', ' ')} · {host(r.url)} ↗
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Market */}
      {report.market.length > 0 && (
        <section>
          <SectionTitle n="05" title="Market snapshot" />
          <ul className="grid gap-4 md:grid-cols-2">
            {report.market.map((m, i) => (
              <li key={i} className="rounded-2xl border border-line p-5">
                <p className="leading-relaxed">{m.insight}</p>
                <a href={m.source.url} target="_blank" rel="noreferrer" className="mt-3 inline-block font-mono text-[11px] text-muted hover:text-signal">
                  Source: {host(m.source.url)} ↗
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="border-t border-line pt-4 font-mono text-[11px] text-muted">
        {report.sources_checked} search results consulted · links not found in search results were checked live, and broken ones removed.
      </p>
    </article>
  )
}
