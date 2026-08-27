export type AnalysisMode = 'general' | 'job-match'

interface Props {
  mode: AnalysisMode
  onModeChange: (mode: AnalysisMode) => void
}

const modes: { id: AnalysisMode; title: string; description: string; icon: React.ReactNode }[] = [
  {
    id: 'general',
    title: 'General CV Review',
    description: 'Get comprehensive feedback on your CV quality and internship readiness without a specific role in mind.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
  },
  {
    id: 'job-match',
    title: 'Job Match Analysis',
    description: 'Compare your CV against a specific job description and see exactly how well you match.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
      </svg>
    ),
  },
]

export default function ModeSelector({ mode, onModeChange }: Props) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {modes.map((m) => {
        const selected = mode === m.id
        return (
          <button
            key={m.id}
            type="button"
            onClick={() => onModeChange(m.id)}
            className={`card-hover relative min-h-[140px] rounded-2xl border p-6 text-left transition-all duration-200 ${
              selected
                ? 'glow-indigo border-2 border-indigo-500 bg-indigo-500/[0.08]'
                : 'border-white/10 bg-[var(--surface)] opacity-70 hover:opacity-100'
            }`}
          >
            {selected && (
              <div className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500 text-white shadow-lg shadow-indigo-500/40">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
            )}

            <div
              className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-200 ${
                selected ? 'bg-indigo-500/20 text-indigo-400' : 'bg-white/5 text-zinc-500'
              }`}
            >
              {m.icon}
            </div>

            <h3 className={`text-base font-semibold ${selected ? 'text-white' : 'text-zinc-300'}`}>
              {m.title}
            </h3>
            <p className={`mt-2 text-sm leading-relaxed ${selected ? 'text-zinc-300' : 'text-zinc-500'}`}>
              {m.description}
            </p>
          </button>
        )
      })}
    </div>
  )
}
