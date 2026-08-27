'use client'

import { useRef, useState } from 'react'
import UploadZone from '@/components/UploadZone'
import ResultsPanel from '@/components/ResultsPanel'
import Hero from '@/components/Hero'
import HowItWorks from '@/components/HowItWorks'
import ModeSelector, { type AnalysisMode } from '@/components/ModeSelector'
import JobDescriptionInput from '@/components/JobDescriptionInput'
import LoadingSpinner from '@/components/LoadingSpinner'
import Footer from '@/components/Footer'

export default function Home() {
  const [file, setFile] = useState<File | null>(null)
  const [analysis, setAnalysis] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [jobDescription, setJobDescription] = useState('')
  const [analysisMode, setAnalysisMode] = useState<AnalysisMode>('general')
  const uploadRef = useRef<HTMLDivElement>(null)
  const howItWorksRef = useRef<HTMLDivElement>(null)
  const isRequestInFlight = useRef(false)

  const sessionIdRef = useRef<string | null>(null)
  if (sessionIdRef.current === null) {
    sessionIdRef.current = crypto.randomUUID()
  }

  function scrollToUpload() {
    uploadRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  function scrollToDemo() {
    howItWorksRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  function resetAll() {
    setFile(null)
    setAnalysis(null)
    setError(null)
    setJobDescription('')
    setAnalysisMode('general')
    scrollToUpload()
  }

  async function handleAnalyze() {
    if (!file) return
    if (analysisMode === 'job-match' && jobDescription.trim().length === 0) {
      setError('Please add a job description for Job Match Analysis, or switch to General CV Review.')
      return
    }
    if (isRequestInFlight.current) return
    isRequestInFlight.current = true
    setLoading(true)
    setError(null)
    setAnalysis(null)

    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('jobDescription', jobDescription)
      formData.append('analysisMode', analysisMode)
      formData.append('sessionId', sessionIdRef.current || '')

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Something went wrong.')
        return
      }

      setAnalysis(data.analysis)
    } catch (err) {
      setError('Failed to analyze CV. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
      isRequestInFlight.current = false
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--background)]">

      <div className="glow-blob animate-pulse-glow h-[500px] w-[500px] bg-indigo-600 -top-20 left-1/4 -z-10" />
      <div className="glow-blob animate-pulse-glow h-[400px] w-[400px] bg-violet-700 top-10 right-1/4 -z-10" />
      <div className="glow-blob animate-pulse-glow h-[400px] w-[400px] bg-indigo-800 top-[60vh] left-10 -z-10" />
      <div className="glow-blob animate-pulse-glow h-[300px] w-[300px] bg-violet-800 top-[120vh] right-10 -z-10" />
      <div className="glow-blob animate-pulse-glow h-[400px] w-[400px] bg-indigo-900 top-[180vh] left-1/3 -z-10" />

      <Hero onGetStarted={scrollToUpload} onViewDemo={scrollToDemo} />

      <div ref={howItWorksRef} className="mt-16 flex flex-col items-center w-full px-4">
        <div className="w-full max-w-3xl">
          <HowItWorks />
        </div>
      </div>

      <div ref={uploadRef} className="mt-16 flex flex-col items-center w-full px-4 pb-32">
        <div className="w-full max-w-2xl space-y-8">

          <div className="space-y-6 rounded-3xl border border-white/5 bg-white/2 p-6 sm:p-8">
            <ModeSelector mode={analysisMode} onModeChange={setAnalysisMode} />

            <div className="glass-card p-8">
              <UploadZone onFileSelected={(f) => setFile(f)} />

              {analysisMode === 'job-match' && (
                <JobDescriptionInput onTextChange={(text) => setJobDescription(text)} />
              )}

              <button
                onClick={handleAnalyze}
                disabled={!file || loading}
                className="gradient-button glow-indigo relative mt-6 w-full overflow-hidden rounded-xl py-4 text-base font-semibold disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
              >
                {!loading && <span className="shimmer pointer-events-none absolute inset-0" />}
                <span className="relative flex items-center justify-center gap-2.5">
                  {loading ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Analyzing...
                    </>
                  ) : (
                    'Analyze CV'
                  )}
                </span>
              </button>

              {loading && <LoadingSpinner />}

              {error && (
                <div className="mt-4 rounded-xl border border-red-500/20 border-l-4 border-l-red-500 bg-red-500/5 p-4">
                  <p className="text-sm text-red-400">{error}</p>
                </div>
              )}
            </div>
          </div>

          {analysis && (
            <div className="animate-fade-up">
              <ResultsPanel analysis={analysis} onReset={resetAll} analysisMode={analysisMode} />
            </div>
          )}

        </div>
      </div>

      <Footer />
    </main>
  )
}
