import ScoreRing from '@/components/ScoreRing'
import ResultCard from '@/components/ResultCard'
import RoadmapTimeline from '@/components/RoadmapTimeline'
import type { AnalysisMode } from '@/components/ModeSelector'

interface Props {
  analysis: string
  onReset?: () => void
  analysisMode?: AnalysisMode
}

function extractSection(text: string, label: string, nextLabel?: string): string {
  const pattern = nextLabel
    ? new RegExp(`${label}:[\\s\\S]*?(?=${nextLabel}:|$)`, 'i')
    : new RegExp(`${label}:[\\s\\S]*?$`, 'i')
  const match = text.match(pattern)
  return match ? match[0].replace(new RegExp(`^${label}:`, 'i'), '').trim() : ''
}

function extractLines(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.replace(/^[\s\-•*\d.]+/, '').trim())
    .filter((line) => line.length > 10)
}

function extractScore(text: string): number {
  const match = text.match(/(?:COMPATIBILITY SCORE|INTERNSHIP READINESS SCORE)[:\s]*(\d+)/i)
  return match ? Math.min(100, Math.max(0, parseInt(match[1]))) : 0
}

function getScoreLabel(score: number, mode: AnalysisMode): string {
  if (mode === 'general') {
    if (score >= 85) return 'Internship Ready'
    if (score >= 70) return 'Strong Foundation'
    if (score >= 55) return 'Almost Ready'
    if (score >= 40) return 'Needs Work'
    return 'Needs Significant Work'
  }

  if (score >= 85) return 'Excellent Match'
  if (score >= 70) return 'Strong Match'
  if (score >= 55) return 'Good Match'
  if (score >= 40) return 'Partial Match'
  return 'Low Match'
}

function extractWeeks(text: string): { week: string; title: string; tasks: string[] }[] {
  const weeks = []

  for (let i = 1; i <= 4; i++) {
    const pattern = new RegExp(
      `WEEK\\s*${i}[:\\s]*([^\\n]*)([\\s\\S]*?)(?=WEEK\\s*${i + 1}|$)`,
      'i'
    )
    const match = text.match(pattern)
    if (match) {
      const title = match[1].trim()
      const body = match[2]
      const tasks = body
        .split('\n')
        .map((l) => l.replace(/^[-•*\d.]\s*/, '').trim())
        .filter((l) => l.length > 5)
      weeks.push({ week: `Week ${i}`, title: title || `Week ${i}`, tasks })
    }
  }

  return weeks
}

export default function ResultsPanel({ analysis, onReset, analysisMode = 'job-match' }: Props) {
  if (analysis.trim() === 'NOT_A_CV') {
    return (
      <div className="mt-8 rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-8 text-center">
        <p className="text-2xl mb-3">📄</p>
        <h3 className="text-base font-semibold text-yellow-400 mb-2">
          This doesn&apos;t look like a CV
        </h3>
        <p className="text-sm text-zinc-400">
          Please upload a resume or CV document. Other file types like exam papers, assignments, or reports are not supported.
        </p>
      </div>
    )
  }

  const score = extractScore(analysis)
  const scoreLabel = getScoreLabel(score, analysisMode)
  const modeLabel = analysisMode === 'general' ? 'General CV Review' : 'Job Match Analysis'

  const strengthsRaw = extractSection(analysis, 'STRENGTHS', 'WEAKNESSES')
  const weaknessesRaw = extractSection(analysis, 'WEAKNESSES', 'MISSING SKILLS')
  const missingRaw = extractSection(analysis, 'MISSING SKILLS', 'RECOMMENDED CERTIFICATIONS')
  const certificationsRaw = extractSection(analysis, 'RECOMMENDED CERTIFICATIONS', 'SUGGESTED PORTFOLIO PROJECTS')
  const projectsRaw = extractSection(analysis, 'SUGGESTED PORTFOLIO PROJECTS', 'INTERVIEW QUESTIONS')
  const interviewRaw = extractSection(analysis, 'INTERVIEW QUESTIONS', 'LEARNING ROADMAP')
  const roadmapRaw = extractSection(analysis, 'LEARNING ROADMAP')

  const strengths = extractLines(strengthsRaw)
  const weaknesses = extractLines(weaknessesRaw)
  const missing = extractLines(missingRaw)
  const certifications = extractLines(certificationsRaw)
  const projects = extractLines(projectsRaw)
  const interview = extractLines(interviewRaw)
  const weeks = extractWeeks(roadmapRaw)

  return (
    <div className="mt-8 space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white">Your Analysis</h2>
        <p className="mt-1 text-sm text-zinc-500">
          Powered by Claude Sonnet 4.6
        </p>
      </div>

      {score > 0 && (
        <ScoreRing score={score} label={scoreLabel} mode={analysisMode} />
      )}

      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Analysis Results</h3>
        </div>
        <div className="mt-3 h-px w-full bg-white/10" />
        <p className="mt-3 text-xs text-zinc-500">
          Analyzed with Claude Sonnet 4.6 · {modeLabel}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ResultCard
          title="Strengths"
          icon="✅"
          items={strengths}
          colorScheme="green"
        />
        <ResultCard
          title="Weaknesses"
          icon="⚠️"
          items={weaknesses}
          colorScheme="red"
        />
        <ResultCard
          title="Missing Skills"
          icon="🎯"
          items={missing}
          colorScheme="yellow"
        />
        <ResultCard
          title="Recommended Certifications"
          icon="🏆"
          items={certifications}
          colorScheme="purple"
        />
        <ResultCard
          title="Suggested Portfolio Projects"
          icon="💼"
          items={projects}
          colorScheme="orange"
        />
        <ResultCard
          title="Interview Questions"
          icon="💬"
          items={interview}
          colorScheme="blue"
        />
      </div>

      {weeks.length > 0 && (
        <RoadmapTimeline weeks={weeks} />
      )}

      <p className="text-center text-xs text-zinc-500">
        {analysisMode === 'general'
          ? 'This analysis was based on general internship standards.'
          : 'This analysis was tailored to the provided job description.'}
      </p>

      <div className="flex justify-center pt-4">
        <button
          onClick={() => (onReset ? onReset() : window.location.reload())}
          className="card-hover flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-10 py-3.5 text-sm font-medium text-zinc-300 transition-all hover:bg-white/10 hover:border-white/20"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
          </svg>
          Analyze Another CV
        </button>
      </div>
    </div>
  )
}
