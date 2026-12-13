'use client'

import { useEffect, useState } from 'react'

interface Props {
  steps: string[]
  /** Seconds between steps; the last step stays until the request returns. */
  every?: number
  note?: string
}

export default function AnalysisProgress({ steps, every = 9, note }: Props) {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [])

  const active = Math.min(steps.length - 1, Math.floor(seconds / every))

  return (
    <div className="panel overflow-hidden" role="status" aria-live="polite">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <p className="eyebrow flex items-center gap-2">
          <span className="blink inline-block h-2 w-2 rounded-full bg-signal" /> Analysis running
        </p>
        <p className="font-mono text-xs tabular-nums text-muted">
          {String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}
        </p>
      </div>
      <ol className="divide-y divide-line-soft">
        {steps.map((s, i) => {
          const done = i < active
          const now = i === active
          return (
            <li key={s} className={`flex items-center gap-4 px-6 py-3.5 text-sm transition-colors ${now ? 'bg-paper' : ''}`}>
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border font-mono text-[10px] ${
                  done ? 'border-ink bg-ink text-paper' : now ? 'border-signal text-signal' : 'border-line text-muted'
                }`}
              >
                {done ? '✓' : String(i + 1).padStart(2, '0')}
              </span>
              <span className={done ? 'text-muted line-through decoration-line' : now ? 'font-medium' : 'text-muted'}>{s}</span>
              {now && <span className="ml-auto font-mono text-[11px] text-signal">in progress</span>}
            </li>
          )
        })}
      </ol>
      {note && <p className="border-t border-line px-6 py-3 text-xs text-muted">{note}</p>}
    </div>
  )
}
