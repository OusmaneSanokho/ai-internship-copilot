'use client'

import { useRef, useState } from 'react'
import UploadZone from '@/components/UploadZone'
import AnalysisProgress from '@/components/AnalysisProgress'
import ResultsPanel from '@/components/ResultsPanel'
import { useSessionId } from '@/lib/session'

const STEPS = ['Reading your CV', 'Finding strengths and gaps', 'Preparing interview questions', 'Writing your roadmap']

export default function ReviewTool() {
  const sessionId = useSessionId()
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [analysis, setAnalysis] = useState<string | null>(null)
  const topRef = useRef<HTMLDivElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)

  async function run() {
    if (!file || loading) return
    setLoading(true)
    setError(null)
    setAnalysis(null)
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
    try {
      const form = new FormData()
      form.append('file', file)
      form.append('analysisMode', 'general')
      form.append('sessionId', sessionId)
      const res = await fetch('/api/analyze', { method: 'POST', body: form })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Something went wrong.')
      setAnalysis(data.analysis)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  function reset() {
    setFile(null)
    setAnalysis(null)
    setError(null)
    topRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div ref={topRef} className="mx-auto max-w-6xl scroll-mt-24 px-5">
      <div className="mx-auto max-w-2xl space-y-4">
        <UploadZone file={file} onFile={setFile} />
        <button type="button" onClick={run} disabled={!file || loading} className="btn btn-ink w-full">
          {loading ? 'Analysing…' : 'Build my roadmap'} <span aria-hidden className="arrow">→</span>
        </button>
      </div>
      <div ref={resultRef} className="scroll-mt-24 pt-12">
        {loading && (
          <div className="mx-auto max-w-2xl">
            <AnalysisProgress steps={STEPS} every={7} note="Usually 20–40 seconds." />
          </div>
        )}
        {error && <div className="mx-auto max-w-2xl rounded-2xl border border-missing bg-missing-soft p-5 text-sm text-missing">{error}</div>}
        {analysis && <ResultsPanel analysis={analysis} onReset={reset} />}
      </div>
    </div>
  )
}
