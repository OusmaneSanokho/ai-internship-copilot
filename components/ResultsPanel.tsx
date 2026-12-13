import ScoreGauge from '@/components/ScoreGauge'

// Renders the plain-text report returned by /api/analyze (general CV review).

const SECTIONS = [
  'STRENGTHS',
  'WEAKNESSES',
  'MISSING SKILLS',
  'RECOMMENDED CERTIFICATIONS',
  'SUGGESTED PORTFOLIO PROJECTS',
  'INTERVIEW QUESTIONS',
  'LEARNING ROADMAP',
]

function extractSection(text: string, label: string): string {
  const next = SECTIONS[SECTIONS.indexOf(label) + 1]
  const pattern = next
    ? new RegExp(`${label}:([\\s\\S]*?)(?=${next}:|$)`, 'i')
    : new RegExp(`${label}:([\\s\\S]*)$`, 'i')
  return text.match(pattern)?.[1].trim() ?? ''
}

function cleanLine(line: string) {
  return line
    .replace(/^[\s\-•*]+/, '')
    .replace(/^\d+[.)]\s+/, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .trim()
}

function extractLines(text: string): string[] {
  // Keep short items such as "Docker" or "SQL" (they were filtered out before).
  return text.split('\n').map(cleanLine).filter((l) => l.length > 1)
}

function extractScore(text: string): number | null {
  const m = text.match(/(?:COMPATIBILITY SCORE|INTERNSHIP READINESS SCORE)[:\s]*(\d+)/i)
  return m ? Math.min(100, Math.max(0, parseInt(m[1]))) : null
}

function extractWeeks(text: string) {
  const weeks: { title: string; tasks: string[] }[] = []
  for (let i = 1; i <= 4; i++) {
    const m = text.match(new RegExp(`WEEK\\s*${i}[:\\s]*([^\\n]*)([\\s\\S]*?)(?=WEEK\\s*${i + 1}|$)`, 'i'))
    if (m) weeks.push({ title: cleanLine(m[1]) || `Week ${i}`, tasks: extractLines(m[2]) })
  }
  return weeks
}

function label(score: number) {
  if (score >= 85) return 'Internship ready'
  if (score >= 70) return 'Strong foundation'
  if (score >= 55) return 'Almost ready'
  if (score >= 40) return 'Needs work'
  return 'Needs significant work'
}

function Block({ n, title, items, accent }: { n: string; title: string; items: string[]; accent: string }) {
  if (items.length === 0) return null
  return (
    <section className="panel p-6 sm:p-7">
      <p className="font-mono text-xs" style={{ color: accent }}>{n}</p>
      <h3 className="display mt-1 text-3xl">{title}</h3>
      <ul className="mt-4 divide-y divide-line-soft">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3 py-2.5 text-sm leading-relaxed text-ink-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accent }} />
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function ResultsPanel({ analysis, onReset }: { analysis: string; onReset: () => void }) {
  if (analysis.trim() === 'NOT_A_CV') {
    return (
      <div className="panel p-8 text-center">
        <p className="display text-3xl">This doesn’t look like a CV.</p>
        <p className="mt-2 text-muted">Upload a resume or CV as a PDF and try again.</p>
      </div>
    )
  }

  const score = extractScore(analysis)
  const weeks = extractWeeks(extractSection(analysis, 'LEARNING ROADMAP'))

  return (
    <div className="space-y-8">
      {score !== null && (
        <section className="panel flex flex-col items-center gap-3 bg-paper p-8">
          <p className="eyebrow">Internship readiness</p>
          <ScoreGauge score={score} />
          <p className="display text-3xl">{label(score)}</p>
          <p className="max-w-md text-center text-xs text-muted">
            A general estimate of CV quality. For a score grounded in a specific job or in live market data, use Job Match or
            Target Roles.
          </p>
        </section>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <Block n="01" title="Strengths" items={extractLines(extractSection(analysis, 'STRENGTHS'))} accent="var(--met)" />
        <Block n="02" title="Weaknesses" items={extractLines(extractSection(analysis, 'WEAKNESSES'))} accent="var(--missing)" />
        <Block n="03" title="Missing skills" items={extractLines(extractSection(analysis, 'MISSING SKILLS'))} accent="var(--partial)" />
        <Block n="04" title="Certifications" items={extractLines(extractSection(analysis, 'RECOMMENDED CERTIFICATIONS'))} accent="var(--ink)" />
        <Block n="05" title="Portfolio projects" items={extractLines(extractSection(analysis, 'SUGGESTED PORTFOLIO PROJECTS'))} accent="var(--signal)" />
        <Block n="06" title="Interview prep" items={extractLines(extractSection(analysis, 'INTERVIEW QUESTIONS'))} accent="var(--ink-2)" />
      </div>

      {weeks.length > 0 && (
        <section className="rounded-[20px] bg-ink p-7 text-paper sm:p-10">
          <p className="eyebrow text-paper/50">07 — Four-week roadmap</p>
          <div className="mt-6 grid gap-px overflow-hidden rounded-xl bg-paper/15 md:grid-cols-4">
            {weeks.map((w, i) => (
              <div key={i} className="bg-ink p-5">
                <p className="display text-5xl text-signal">{String(i + 1).padStart(2, '0')}</p>
                <p className="mt-3 font-medium">{w.title}</p>
                <ul className="mt-3 space-y-2 text-sm text-paper/70">
                  {w.tasks.map((t, j) => (
                    <li key={j}>— {t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="flex justify-center">
        <button type="button" onClick={onReset} className="btn btn-ghost">
          Analyse another CV
        </button>
      </div>
    </div>
  )
}
