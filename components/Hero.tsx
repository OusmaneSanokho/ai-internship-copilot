interface Props {
  onGetStarted: () => void
  onViewDemo?: () => void
}

export default function Hero({ onGetStarted, onViewDemo }: Props) {
  return (
    <section className="relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden px-4 text-center">

      <div className="glow-blob h-96 w-96 bg-indigo-600 -top-20 left-1/4" style={{ opacity: 0.18 }} />
      <div className="glow-blob h-80 w-80 bg-violet-700 top-10 right-1/4" style={{ opacity: 0.15 }} />

      <div className="dot-grid absolute inset-0 opacity-20" />

      <div className="relative z-10 flex flex-col items-center">

        <div
          className="mb-6 inline-flex rounded-full p-[1px]"
          style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.5), rgba(139,92,246,0.5))' }}
        >
          <div className="animate-badge-glow flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-1.5 text-sm text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
            Powered by Claude Sonnet 4.6
          </div>
        </div>

        <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl">
          Land Internships{' '}
          <span className="gradient-text">Smarter</span>
        </h1>

        <p className="mx-auto mt-6 max-w-lg text-base text-zinc-400 md:text-lg">
          AI-powered resume analysis, skill gap detection,
          interview preparation, and personalized learning paths.
        </p>
        <p className="mx-auto mt-2 max-w-lg text-sm text-zinc-500 md:text-base">
          Join thousands of students who landed internships smarter.
        </p>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <button
            onClick={onGetStarted}
            className="gradient-button rounded-xl px-14 py-4 text-base font-semibold min-w-[220px] transition-all duration-200 hover:shadow-[0_0_30px_rgba(99,102,241,0.35)]"
          >
            Analyze My Resume
          </button>
          <button
            onClick={onViewDemo}
            className="rounded-xl border border-white/10 bg-white/5 px-14 py-4 text-base font-semibold text-zinc-300 transition-all duration-200 hover:bg-white/10 hover:border-white/20 hover:shadow-[0_0_20px_rgba(255,255,255,0.06)] min-w-[180px]"
          >
            View Demo
          </button>
        </div>

      </div>
    </section>
  )
}
