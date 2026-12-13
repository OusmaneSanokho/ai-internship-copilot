'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export const TOOLS = [
  { href: '/job-match', label: 'Job Match', n: '01' },
  { href: '/target-roles', label: 'Target Roles', n: '02' },
  { href: '/review', label: 'CV Roadmap', n: '03' },
]

export default function SiteHeader() {
  const pathname = usePathname()
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Internship Copilot home">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-paper">
            <span className="display text-lg italic leading-none">c</span>
          </span>
          <span className="hidden text-[15px] font-medium tracking-tight sm:inline">Internship Copilot</span>
        </Link>

        <nav className="flex items-center gap-1 text-sm">
          {TOOLS.map((t) => {
            const active = pathname === t.href
            return (
              <Link
                key={t.href}
                href={t.href}
                className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] transition-colors sm:px-3 sm:text-sm ${
                  active ? 'bg-ink text-paper' : 'text-ink-2 hover:bg-paper-2'
                }`}
              >
                <span className={`mr-1.5 hidden font-mono text-[10px] md:inline ${active ? 'text-paper/60' : 'text-muted'}`}>
                  {t.n}
                </span>
                {t.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
