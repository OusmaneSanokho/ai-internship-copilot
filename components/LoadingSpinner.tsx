'use client'

import { useEffect, useState } from 'react'

const messages = [
  'Analyzing Resume...',
  'Identifying Missing Skills...',
  'Preparing Interview Questions...',
  'Generating Learning Roadmap...',
  'Calculating Compatibility Score...',
  'Almost there...',
]

export default function LoadingSpinner() {
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % messages.length)
        setVisible(true)
      }, 300)
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="animate-soft-pulse flex flex-col items-center justify-center gap-8 py-10">

      <div className="relative flex h-20 w-20 items-center justify-center">
        <div className="absolute h-20 w-20 rounded-full border-2 border-white/10" />
        <div className="animate-spin-reverse-slow absolute h-20 w-20 rounded-full border-2 border-transparent border-b-violet-500/60" />
        <div className="h-14 w-14 rounded-full border-2 border-white/10" />
        <div className="animate-spin-slow absolute h-14 w-14 rounded-full border-2 border-transparent border-t-indigo-500" />
        <div className="absolute h-3.5 w-3.5 rounded-full bg-indigo-500 opacity-80" />
      </div>

      <div
        className="text-center transition-opacity duration-300"
        style={{ opacity: visible ? 1 : 0 }}
      >
        <p className="text-sm font-medium text-zinc-300">
          {messages[index]}
        </p>
        <p className="mt-1 text-xs text-zinc-600">
          This usually takes 15–20 seconds
        </p>
      </div>

      <div className="flex gap-2">
        {messages.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === index
                ? 'w-6 bg-indigo-500'
                : 'w-1.5 bg-white/15'
            }`}
          />
        ))}
      </div>

    </div>
  )
}