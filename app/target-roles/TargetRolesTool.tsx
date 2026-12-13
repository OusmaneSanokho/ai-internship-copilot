'use client'

import { useRef, useState } from 'react'
import UploadZone from '@/components/UploadZone'
import AnalysisProgress from '@/components/AnalysisProgress'
import MatchReport from '@/components/MatchReport'
import { useSessionId } from '@/lib/session'
import type { Report } from '@/lib/report'

const MAX_ROLES = 3
const SUGGESTIONS = [
  'Software Engineering Intern',
  'Data Analyst Intern',
  'Machine Learning Intern',
  'Product Management Intern',
  'UX Design Intern',
  'Cybersecurity Intern',
]
const STEPS = [
  'Reading your CV',
  'Searching current job postings for each role',
  'Building a requirement list from the sources',
  'Matching each requirement to evidence in your CV',
  'Finding resources to close the gaps',
  'Checking every link',
  'Computing your scores',
]

function scoreColor(v: number) {
  return v >= 70 ? 'var(--met)' : v >= 45 ? 'var(--partial)' : 'var(--missing)'
}

export default function TargetRolesTool() {
  const sessionId = useSessionId()
  const [file, setFile] = useState<File | null>(null)
  const [roles, setRoles] = useState<string[]>([])
  const [draft, setDraft] = useState('')
  const [location, setLocation] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [reports, setReports] = useState<Report[] | null>(null)
  const [failed, setFailed] = useState<string[]>([])
  const [active, setActive] = useState(0)
  const resultRef = useRef<HTMLDivElement>(null)

  function addRole(value: string) {
    const v = value.trim().slice(0, 120)
    if (!v || roles.length >= MAX_ROLES || roles.some((r) => r.toLowerCase() === v.toLowerCase())) return
    setRoles([...roles, v])
    setDraft('')
  }

  async function run() {
    if (!file || roles.length === 0 || loading) return
    setLoading(true)
    setError(null)
    setReports(null)
    setFailed([])
    setActive(0)
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
    try {
      const form = new FormData()
      form.append('file', file)
      roles.forEach((r) => form.append('roles', r))
      form.append('location', location)
      form.append('sessionId', sessionId)
      const res = await fetch('/api/target-roles', { method: 'POST', body: form })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Something went wrong.')
      setReports(data.reports)
      setFailed(data.failed ?? [])
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  const ready = !!file && roles.length > 0 && !loading

  return (
    <div className="mx-auto max-w-6xl px-5">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-3">
          <p className="eyebrow flex items-center gap-3">
            A · Your CV
            {!file && <span className="hand inline-block -rotate-3 text-xl normal-case tracking-normal text-signal">start here ↓</span>}
          </p>
          <UploadZone file={file} onFile={setFile} />
        </div>

        <div className="space-y-3">
          <div className="flex items-baseline justify-between">
            <p className="eyebrow">B · Roles you’re targeting</p>
            <p className="font-mono text-[11px] text-muted">
              {roles.length} / {MAX_ROLES}
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              addRole(draft)
            }}
            className="flex gap-2"
          >
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={roles.length >= MAX_ROLES ? 'Maximum of three roles' : 'e.g. Data Analyst Intern'}
              disabled={roles.length >= MAX_ROLES}
              className="field"
            />
            <button type="submit" disabled={!draft.trim() || roles.length >= MAX_ROLES} className="btn btn-ghost shrink-0 disabled:opacity-40">
              Add
            </button>
          </form>

          {roles.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {roles.map((r, i) => (
                <li key={r} className="flex items-center gap-2 rounded-full bg-ink py-1.5 pl-3.5 pr-1.5 text-sm text-paper">
                  <span className="font-mono text-[10px] text-paper/50">{String(i + 1).padStart(2, '0')}</span>
                  {r}
                  <button
                    type="button"
                    aria-label={`Remove ${r}`}
                    onClick={() => setRoles(roles.filter((x) => x !== r))}
                    className="grid h-6 w-6 place-items-center rounded-full text-paper/60 hover:bg-paper/15 hover:text-paper"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-1.5 pt-1">
            {SUGGESTIONS.filter((s) => !roles.includes(s)).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => addRole(s)}
                disabled={roles.length >= MAX_ROLES}
                className="rounded-full border border-dashed border-ink/30 px-3 py-1 text-xs text-ink-2 transition-colors hover:border-ink hover:bg-card disabled:opacity-40"
              >
                + {s}
              </button>
            ))}
          </div>

          <div className="pt-3">
            <p className="eyebrow mb-2">C · Market (optional)</p>
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value.slice(0, 80))}
              placeholder="e.g. Paris, France · Remote US · London"
              className="field"
            />
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col items-start gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          {!file ? 'Add your CV to continue.' : roles.length === 0 ? 'Add at least one role.' : 'Ready. Each role is researched in parallel.'}
        </p>
        <button type="button" onClick={run} disabled={!ready} className="btn btn-ink w-full sm:w-auto">
          {loading ? 'Researching…' : `Analyse ${roles.length > 1 ? `${roles.length} roles` : 'role'}`} <span aria-hidden className="arrow">→</span>
        </button>
      </div>

      <div ref={resultRef} className="scroll-mt-24 pt-12">
        {loading && <AnalysisProgress steps={STEPS} every={12} note="Researching live postings usually takes 1–2 minutes." />}
        {error && <div className="rounded-2xl border border-missing bg-missing-soft p-5 text-sm text-missing">{error}</div>}

        {reports && reports.length > 0 && (
          <div className="space-y-10">
            {reports.length > 1 && (
              <div>
                <p className="eyebrow mb-3">Compare roles</p>
                <div className="grid gap-3 sm:grid-cols-3">
                  {reports.map((r, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActive(i)}
                      className={`rounded-2xl border p-5 text-left transition-all ${
                        active === i ? 'border-ink bg-card shadow-[0_6px_0_0_var(--ink)]' : 'border-line hover:border-ink/50'
                      }`}
                    >
                      <p className="truncate font-medium">{r.role_title}</p>
                      <div className="mt-3 flex items-end justify-between">
                        <span className="display text-5xl tabular-nums" style={{ color: scoreColor(r.score.value) }}>
                          {r.score.value}
                          <span className="font-mono text-sm text-muted">%</span>
                        </span>
                        <span className="max-w-[55%] text-right font-mono text-[10.5px] leading-tight text-muted">{r.score.verdict}</span>
                      </div>
                      <div className="mt-3 h-1 overflow-hidden rounded-full bg-line">
                        <div className="h-full" style={{ width: `${r.score.value}%`, background: scoreColor(r.score.value) }} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {failed.length > 0 && (
              <p className="text-sm text-missing">Could not finish: {failed.join(', ')}. Try those again in a moment.</p>
            )}
            <MatchReport key={active} report={reports[active]} />
          </div>
        )}
      </div>
    </div>
  )
}
