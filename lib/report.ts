// Shared report types and the transparent scoring rubric.
// The model never picks the percentage: it only classifies each requirement
// (with a quote from the CV as evidence), and the score is computed here.

export type Importance = 'must_have' | 'important' | 'nice_to_have'
export type Status = 'met' | 'partial' | 'missing'

export interface Source {
  title: string
  url: string
}

export interface Requirement {
  requirement: string
  category: string
  importance: Importance
  status: Status
  cv_evidence: string
  note: string
  sources: Source[]
}

export interface Resource {
  title: string
  url: string
  kind: string
}

export interface Gap {
  skill: string
  severity: 'critical' | 'moderate' | 'minor'
  why_it_matters: string
  how_to_close: string
  weeks_to_close: number
  resources: Resource[]
}

export interface Point {
  title: string
  detail: string
}

export interface MarketInsight {
  insight: string
  source: Source
}

export interface Report {
  is_cv: boolean
  role_title: string
  company: string | null
  summary: string
  requirements: Requirement[]
  strengths: Point[]
  weaknesses: Point[]
  gaps: Gap[]
  market: MarketInsight[]
  score: Score
  sources_checked: number
}

export const IMPORTANCE_WEIGHT: Record<Importance, number> = {
  must_have: 3,
  important: 2,
  nice_to_have: 1,
}

export const STATUS_CREDIT: Record<Status, number> = {
  met: 1,
  partial: 0.5,
  missing: 0,
}

export interface Score {
  value: number
  mustHaveCoverage: number
  counts: Record<Status, number>
  earned: number
  possible: number
  verdict: string
  tooBigGap: boolean
}

export function computeScore(requirements: Pick<Requirement, 'importance' | 'status'>[]): Score {
  const counts: Record<Status, number> = { met: 0, partial: 0, missing: 0 }
  let earned = 0
  let possible = 0
  let mustEarned = 0
  let mustPossible = 0

  for (const r of requirements) {
    const w = IMPORTANCE_WEIGHT[r.importance] ?? 1
    const c = STATUS_CREDIT[r.status] ?? 0
    counts[r.status] = (counts[r.status] ?? 0) + 1
    earned += w * c
    possible += w
    if (r.importance === 'must_have') {
      mustEarned += c
      mustPossible += 1
    }
  }

  const value = possible > 0 ? Math.round((earned / possible) * 100) : 0
  const mustHaveCoverage = mustPossible > 0 ? Math.round((mustEarned / mustPossible) * 100) : 100
  // A strong overall score can hide a missing core requirement, so the
  // "too big a gap" flag looks at must-haves on their own.
  const tooBigGap = mustHaveCoverage < 50

  let verdict: string
  if (tooBigGap) verdict = 'Gap too large for now'
  else if (value >= 80) verdict = 'Strong fit — apply'
  else if (value >= 65) verdict = 'Competitive with a few fixes'
  else if (value >= 45) verdict = 'Stretch — close the key gaps first'
  else verdict = 'Significant gap'

  return { value, mustHaveCoverage, counts, earned, possible, verdict, tooBigGap }
}
