import Link from 'next/link'

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="display text-3xl">
            Apply with <em className="text-signal">evidence</em>, not guesses.
          </p>
          <p className="mt-3 max-w-sm text-sm text-muted">
            Your CV is sent to Claude for analysis and is not used for training. Scores are computed from a
            published rubric, and every link is checked before it is shown.
          </p>
        </div>
        <div className="text-sm">
          <p className="eyebrow mb-3">Tools</p>
          <ul className="space-y-2">
            <li><Link className="link" href="/job-match">Job Match</Link></li>
            <li><Link className="link" href="/target-roles">Target Roles</Link></li>
            <li><Link className="link" href="/review">CV Roadmap</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="eyebrow mb-3">Project</p>
          <ul className="space-y-2">
            <li><Link className="link" href="/#method">How scoring works</Link></li>
            <li>
              <a className="link" href="https://github.com/OusmaneSanokho/ai-internship-copilot" target="_blank" rel="noreferrer">
                Source on GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl justify-between px-5 py-4 font-mono text-[11px] text-muted">
          <span>© {new Date().getFullYear()} Internship Copilot</span>
          <span>Built with Next.js &amp; Claude</span>
        </div>
      </div>
    </footer>
  )
}
