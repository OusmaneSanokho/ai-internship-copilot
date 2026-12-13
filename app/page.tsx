import Link from 'next/link'
import ScoreGauge from '@/components/ScoreGauge'
import StorySection from '@/components/StorySection'

const TOOLS = [
  {
    n: '01',
    href: '/job-match',
    title: 'Job Match',
    lead: 'CV + job description',
    body: 'See how well you fit one specific posting: a fit percentage, every requirement checked against your CV, your strengths, your weaknesses, and whether the gap is too big to apply yet.',
  },
  {
    n: '02',
    href: '/target-roles',
    title: 'Target Roles',
    lead: 'CV + the roles you want',
    body: 'No posting in hand? Name up to three roles. We research current postings, build the requirement list from real sources, and show you what to fix for each.',
  },
  {
    n: '03',
    href: '/review',
    title: 'CV Roadmap',
    lead: 'Just your CV',
    body: 'A complete review: strengths, weaknesses, skills to add, certifications, portfolio projects, interview questions and a four-week plan.',
  },
]

const SPECIMEN = [
  { r: 'SQL for data extraction', s: 'met', w: 'Must-have' },
  { r: 'Python (pandas)', s: 'met', w: 'Must-have' },
  { r: 'Dashboarding (Tableau / Power BI)', s: 'partial', w: 'Important' },
  { r: 'A/B testing fundamentals', s: 'missing', w: 'Important' },
] as const

const PILL = {
  met: 'bg-met-soft text-met',
  partial: 'bg-partial-soft text-partial',
  missing: 'bg-missing-soft text-missing',
}

const SOURCES = [
  'Live job postings',
  'O*NET OnLine',
  'U.S. Bureau of Labor Statistics',
  'Official documentation',
  'Certification bodies',
  'Course providers',
  'Hiring-trend reports',
]

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="eyebrow rise">For students and early-career applicants</p>
          <h1 className="display rise mt-5 text-[3.4rem] sm:text-[5.2rem]" style={{ ['--d' as string]: '80ms' }}>
            Know exactly where your CV <em className="text-signal">stands</em>.
          </h1>
          <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-ink-2" style={{ ['--d' as string]: '160ms' }}>
            Upload your CV and get a match score you can actually trust: every requirement checked against your own words, scored
            with a published rubric, and backed by current, clickable sources.
          </p>
          <div className="rise mt-9 flex flex-wrap gap-3" style={{ ['--d' as string]: '240ms' }}>
            <Link href="/job-match" className="btn btn-ink">
              Match me to a job <span aria-hidden>→</span>
            </Link>
            <Link href="/target-roles" className="btn btn-ghost">
              Explore target roles
            </Link>
          </div>
        </div>

        {/* Specimen report */}
        <div className="rise relative" style={{ ['--d' as string]: '300ms' }}>
          <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-[20px] border border-line bg-paper-2" />
          <div className="panel relative -rotate-1 overflow-hidden shadow-[0_30px_60px_-30px_rgba(20,20,19,0.35)]">
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <p className="eyebrow">Match report · sample</p>
              <p className="font-mono text-[10.5px] text-muted">14 sources checked</p>
            </div>
            <div className="flex flex-col items-center gap-1 bg-paper px-5 pb-5 pt-6">
              <ScoreGauge score={72} size={230} />
              <p className="display text-xl">Competitive with a few fixes</p>
              <p className="font-mono text-[11px] text-muted">Data Analyst Intern</p>
            </div>
            <ul className="divide-y divide-line-soft px-5">
              {SPECIMEN.map((x) => (
                <li key={x.r} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                  <span className="truncate">{x.r}</span>
                  <span className="flex shrink-0 items-center gap-2">
                    <span className="hidden font-mono text-[10px] text-muted sm:inline">{x.w}</span>
                    <span className={`rounded-full px-2 py-0.5 font-mono text-[10.5px] capitalize ${PILL[x.s]}`}>{x.s}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="border-t border-line bg-card px-5 py-3 font-mono text-[11px] text-ink-2">
              Σ(weight × credit) / Σ weight = 7.2 / 10 = <span className="text-signal">72%</span>
            </div>
          </div>
        </div>
      </section>

      {/* Source strip */}
      <section className="overflow-hidden border-y border-ink bg-ink py-4 text-paper">
        <div className="marquee flex w-max gap-10 whitespace-nowrap">
          {[...SOURCES, ...SOURCES].map((s, i) => (
            <span key={i} className="flex items-center gap-10 font-mono text-xs uppercase tracking-[0.14em]">
              {s} <span className="text-signal">✦</span>
            </span>
          ))}
        </div>
      </section>

      <StorySection />

      {/* Tools */}
      <section className="mx-auto max-w-6xl px-5 pt-24">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 className="display max-w-xl text-5xl sm:text-6xl">Three ways in.</h2>
          <p className="hidden max-w-xs text-sm text-muted md:block">Pick the one that matches where you are in your search.</p>
        </div>
        <ul className="border-t border-ink">
          {TOOLS.map((t) => (
            <li key={t.href} className="border-b border-line">
              <Link href={t.href} className="group grid gap-4 py-8 transition-colors sm:grid-cols-[80px_1fr_1.3fr_40px] sm:items-baseline sm:gap-8">
                <span className="font-mono text-sm text-signal">{t.n}</span>
                <span>
                  <span className="display block text-4xl transition-transform duration-300 group-hover:translate-x-2 sm:text-5xl">{t.title}</span>
                  <span className="eyebrow mt-2 block">{t.lead}</span>
                </span>
                <span className="leading-relaxed text-ink-2">{t.body}</span>
                <span className="hidden text-2xl transition-transform duration-300 group-hover:translate-x-1 group-hover:text-signal sm:block">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 pt-28">
        <div className="relative overflow-hidden rounded-[28px] bg-signal px-8 py-14 text-white sm:px-14">
          <p className="display max-w-3xl text-5xl leading-[0.95] sm:text-7xl">Stop guessing. Start applying with a plan.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/job-match" className="btn bg-ink text-paper hover:bg-white hover:text-ink">
              Start with a job post →
            </Link>
            <Link href="/review" className="btn border border-white/70 text-white hover:bg-white hover:text-signal">
              Just review my CV
            </Link>
          </div>
          <span aria-hidden className="display pointer-events-none absolute -bottom-16 -right-4 text-[16rem] leading-none text-white/10">
            %
          </span>
        </div>
      </section>
    </main>
  )
}
