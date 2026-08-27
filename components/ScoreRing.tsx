'use client'

import { useEffect, useState } from 'react'

interface Props {
  score: number
  label: string
  mode?: 'general' | 'job-match'
}

export default function ScoreRing({ score, label, mode = 'job-match' }: Props) {
  const [displayScore, setDisplayScore] = useState(0)
  const radius = 72
  const circumference = 2 * Math.PI * radius
  const filled = circumference * (displayScore / 100)
  const empty = circumference - filled

  useEffect(() => {
    const duration = 1000
    const start = performance.now()

    let frame: number
    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1)
      setDisplayScore(Math.round(progress * score))
      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      }
    }
    frame = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(frame)
  }, [score])

  const scoreColor =
    score >= 80
      ? '#22C55E'
      : score >= 60
      ? '#F59E0B'
      : '#EF4444'

  const scoreBg =
    score >= 80
      ? 'rgba(34, 197, 94, 0.08)'
      : score >= 60
      ? 'rgba(245, 158, 11, 0.08)'
      : 'rgba(239, 68, 68, 0.08)'

  const scoreBorder =
    score >= 80
      ? 'rgba(34, 197, 94, 0.2)'
      : score >= 60
      ? 'rgba(245, 158, 11, 0.2)'
      : 'rgba(239, 68, 68, 0.2)'

  const scoreGlow =
    score >= 80
      ? 'rgba(34, 197, 94, 0.25)'
      : score >= 60
      ? 'rgba(245, 158, 11, 0.25)'
      : 'rgba(239, 68, 68, 0.25)'

  const heading = mode === 'general' ? 'Internship Readiness Score' : 'Compatibility Score'
  const subtitle = mode === 'general'
    ? 'Based on overall CV quality and internship readiness'
    : 'Based on resume vs job description match'

  return (
    <div
      className="card-hover flex flex-col items-center justify-center rounded-2xl p-8 text-center"
      style={{
        background: scoreBg,
        border: `1px solid ${scoreBorder}`,
      }}
    >
      <p className="mb-4 text-sm font-medium text-zinc-400">
        {heading}
      </p>

      <div className="relative flex items-center justify-center">
        <div
          className="absolute h-[180px] w-[180px] rounded-full blur-2xl"
          style={{ background: scoreGlow, opacity: 0.35 }}
        />

        <svg width="180" height="180" viewBox="0 0 180 180" className="relative">
          <defs>
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>

          <circle
            cx="90"
            cy="90"
            r={radius + 14}
            fill="none"
            stroke="rgba(255,255,255,0.04)"
            strokeWidth="1"
          />

          <circle
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="12"
          />

          <circle
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke={score >= 60 ? 'url(#scoreGradient)' : scoreColor}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${filled} ${empty}`}
            strokeDashoffset={circumference * 0.25}
            style={{ transition: 'stroke-dasharray 0.1s linear' }}
          />
        </svg>

        <div className="absolute flex flex-col items-center">
          <span
            className="text-5xl font-bold"
            style={{ color: scoreColor }}
          >
            {displayScore}%
          </span>
        </div>
      </div>

      <p
        className="mt-5 text-lg font-semibold"
        style={{ color: scoreColor }}
      >
        {label}
      </p>

      <p className="mt-1 text-xs text-zinc-500">
        {subtitle}
      </p>
    </div>
  )
}
