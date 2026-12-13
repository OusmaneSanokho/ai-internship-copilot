'use client'

import { useRef, useState } from 'react'
import UploadZone from '@/components/UploadZone'
import AnalysisProgress from '@/components/AnalysisProgress'
import MatchReport from '@/components/MatchReport'
import { useSessionId } from '@/lib/session'
import type { Report } from '@/lib/report'

const MAX = 8000
const STEPS = [
  'Reading your CV',
  'Extracting requirements from the job description',
  'Matching each requirement to evidence in your CV',
  'Searching current sources and learning resources',
  'Checking every link',
  'Computing your score',
]

export default function JobMatchTool() {
  const sessionId = useSessionId()
  const [file, setFile] = useState<File | null>(null)
  const [jd, setJd] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [report, setReport] = useState<Report | null>(null)
  const resultRef = useRef<HTMLDivElement>(null)

  const ready = !!file && jd.trim().length >= 80 && !loading

  async function run() {
    if (!file || loading) return
    setLoading(true)
    setError(null)
    setReport(null)
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
    try {
      const form = new FormData()
      form.append('file', file)
      form.append('jobDescription', jd)
      form.append('sessionId', sessionId)
      const res = await fetch('/api/job-match', { method: 'POST', body: form })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Something went wrong.')
      setReport(data.report)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-5">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-3">
          <p className="eyebrow flex items-center gap-3">
            A · Your CV
            {!file && <span className="hand inline-block -rotate-3 text-xl normal-case tracking-normal text-signal">start here ↓</span>}
          </p>
          <UploadZone file={file} onFile={setFile} />
          <p className="pt-2 text-sm text-muted">
            Tip: paste the whole posting, including “requirements” and “nice to have”. The wording decides which items count as
            must-haves.
          </p>
        </div>
        <div className="space-y-3">
          <div className="flex items-baseline justify-between">
            <p className="eyebrow">B · Job description</p>
            <p className={`font-mono text-[11px] tabular-nums ${jd.length > MAX * 0.9 ? 'text-missing' : 'text-muted'}`}>
              {jd.length.toLocaleString()} / {MAX.toLocaleString()}
            </p>
          </div>
          <textarea
            value={jd}
            onChange={(e) => setJd(e.target.value.slice(0, MAX))}
            rows={11}
            placeholder="Paste the full job or internship description here…"
            className="field resize-y leading-relaxed"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col items-start gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          {!file ? 'Add your CV to continue.' : jd.trim().length < 80 ? 'Paste the job description to continue.' : 'Ready. This takes about a minute.'}
        </p>
        <button type="button" onClick={run} disabled={!ready} className="btn btn-ink w-full sm:w-auto">
          {loading ? 'Analysing…' : 'Analyse my match'} <span aria-hidden className="arrow">→</span>
        </button>
      </div>

      <div ref={resultRef} className="scroll-mt-24 pt-12">
        {loading && <AnalysisProgress steps={STEPS} every={10} note="Live web research usually takes 40–90 seconds." />}
        {error && (
          <div className="rounded-2xl border border-missing bg-missing-soft p-5 text-sm text-missing">{error}</div>
        )}
        {report && <MatchReport report={report} />}
      </div>
    </div>
  )
}
