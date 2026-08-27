const steps = [
  {
    number: '01',
    title: 'Upload your CV',
    description: 'Upload your PDF resume. We accept files up to 5MB.',
    icon: (
      <svg className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Add job description',
    description: 'Optionally paste an internship or job description for targeted analysis.',
    badge: 'Optional',
    icon: (
      <svg className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Get your analysis',
    description: 'Claude analyzes your CV and returns a full career report in under 30 seconds.',
    icon: (
      <svg className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
      </svg>
    ),
  },
]

export default function HowItWorks() {
  return (
    <div className="glass-card p-8">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-white">How It Works</h2>
        <p className="mt-1 text-sm text-zinc-500">
          Three simple steps to a better resume
        </p>
      </div>

      <div className="flex flex-col gap-6 sm:flex-row sm:gap-4">
        {steps.map((step, i) => (
          <div key={step.title} className="relative flex flex-1 items-center">
            <div className="card-hover relative flex min-h-45 flex-1 flex-col items-center overflow-hidden rounded-2xl border border-white/10 bg-white/2 px-5 py-6 text-center">
              <span
                className="pointer-events-none absolute -top-3 right-2 text-6xl font-bold text-white/4 select-none"
                aria-hidden="true"
              >
                {step.number}
              </span>

              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                {step.icon}
              </div>

              <div className="relative mt-4 flex items-center gap-2">
                <span className="text-xs font-semibold text-indigo-400">
                  Step {i + 1}
                </span>
                {step.badge && (
                  <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-zinc-500">
                    {step.badge}
                  </span>
                )}
              </div>

              <h3 className="relative mt-2 text-sm font-semibold text-zinc-200">
                {step.title}
              </h3>

              <p className="relative mt-2 text-sm leading-relaxed text-zinc-400">
                {step.description}
              </p>
            </div>

            {i < steps.length - 1 && (
              <div className="hidden h-px w-4 shrink-0 border-t border-dashed border-indigo-500/30 sm:block" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
