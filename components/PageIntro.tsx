export default function PageIntro({
  n,
  kicker,
  title,
  children,
}: {
  n: string
  kicker: string
  title: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-10 pt-14 sm:pt-20">
      <p className="eyebrow rise">
        <span className="text-signal">{n}</span> — {kicker}
      </p>
      <h1 className="display rise mt-4 max-w-4xl text-5xl sm:text-7xl" style={{ ['--d' as string]: '80ms' }}>
        {title}
      </h1>
      <p className="rise mt-6 max-w-2xl text-lg leading-relaxed text-ink-2" style={{ ['--d' as string]: '160ms' }}>
        {children}
      </p>
    </section>
  )
}
