'use client'

import { useEffect, useState } from 'react'

function colorFor(score: number) {
  if (score >= 70) return 'var(--met)'
  if (score >= 45) return 'var(--partial)'
  return 'var(--missing)'
}

/** Semicircle gauge with tick marks and a count-up number. */
export default function ScoreGauge({ score, size = 280 }: { score: number; size?: number }) {
  const [shown, setShown] = useState(0)

  useEffect(() => {
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / 1200, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setShown(Math.round(eased * score))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [score])

  const r = 120
  const cx = 140
  const cy = 140
  const angle = Math.PI * (1 - shown / 100)
  const x = cx + r * Math.cos(angle)
  const y = cy - r * Math.sin(angle)
  const large = 0
  const color = colorFor(score)

  const ticks = Array.from({ length: 41 }, (_, i) => {
    const a = Math.PI * (1 - i / 40)
    const long = i % 10 === 0
    const r1 = r + 12
    const r2 = r + (long ? 24 : 18)
    return {
      x1: cx + r1 * Math.cos(a),
      y1: cy - r1 * Math.sin(a),
      x2: cx + r2 * Math.cos(a),
      y2: cy - r2 * Math.sin(a),
      long,
      on: i / 40 <= shown / 100,
    }
  })

  return (
    <div className="relative" style={{ width: size, height: size * 0.62 }}>
      <svg viewBox="0 0 280 172" width={size} height={size * 0.62} aria-hidden="true">
        {ticks.map((t, i) => (
          <line
            key={i}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            stroke={t.on ? color : 'var(--line)'}
            strokeWidth={t.long ? 2 : 1.2}
            strokeLinecap="round"
          />
        ))}
        <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="var(--line-soft)" strokeWidth="14" strokeLinecap="round" />
        {shown > 0 && (
          <path
            d={`M ${cx - r} ${cy} A ${r} ${r} 0 ${large} 1 ${x} ${y}`}
            fill="none"
            stroke={color}
            strokeWidth="14"
            strokeLinecap="round"
          />
        )}
        <circle cx={x} cy={y} r="5" fill="var(--card)" stroke="var(--ink)" strokeWidth="2" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
        <div className="flex items-start">
          <span className="display text-[88px] leading-[0.8] tabular-nums" style={{ color }}>
            {shown}
          </span>
          <span className="mt-1 font-mono text-sm text-muted">%</span>
        </div>
      </div>
    </div>
  )
}
