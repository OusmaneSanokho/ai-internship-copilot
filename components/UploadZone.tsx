'use client'

import { useRef, useState } from 'react'

interface Props {
  file: File | null
  onFile: (file: File | null) => void
}

const MAX = 5 * 1024 * 1024

async function looksLikePdf(file: File) {
  const bytes = new Uint8Array(await file.slice(0, 5).arrayBuffer())
  return String.fromCharCode(...bytes) === '%PDF-'
}

export default function UploadZone({ file, onFile }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function accept(f: File | undefined) {
    if (!f) return
    if (f.size > MAX) return setError('That file is over 5MB.')
    // Some systems report an empty MIME type for PDFs, so check the bytes.
    if (!(await looksLikePdf(f))) return setError('Please choose a PDF file.')
    setError(null)
    onFile(f)
  }

  function clear() {
    onFile(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  if (file) {
    return (
      <div className="flex items-center justify-between gap-4 rounded-2xl border border-ink bg-card px-5 py-4">
        <div className="flex min-w-0 items-center gap-4">
          <div className="relative grid h-12 w-10 shrink-0 place-items-center rounded-[4px] border border-ink bg-paper">
            <span className="font-mono text-[9px] font-semibold">PDF</span>
            <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-met text-white">
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
          <div className="min-w-0">
            <p className="truncate font-medium">{file.name}</p>
            <p className="font-mono text-xs text-muted">{(file.size / 1024).toFixed(0)} KB · ready</p>
          </div>
        </div>
        <button type="button" onClick={clear} className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
          Replace
        </button>
      </div>
    )
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          accept(e.dataTransfer.files?.[0])
        }}
        className={`group relative flex w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-dashed px-6 py-10 text-center transition-all ${
          dragging ? 'border-signal bg-signal-soft' : 'border-ink/30 bg-card hover:border-ink hover:bg-paper'
        }`}
      >
        <div className="relative h-14 w-11 rounded-[4px] border border-ink bg-paper transition-transform group-hover:-translate-y-1 group-hover:-rotate-3">
          <div className="absolute inset-x-2 top-3 space-y-1.5">
            <div className="h-[2px] w-full bg-ink/70" />
            <div className="h-[2px] w-4/5 bg-ink/30" />
            <div className="h-[2px] w-full bg-ink/30" />
            <div className="h-[2px] w-3/5 bg-ink/30" />
          </div>
        </div>
        <div>
          <p className="font-medium">{dragging ? 'Drop it' : 'Drop your CV here, or browse'}</p>
          <p className="mt-1 font-mono text-xs text-muted">PDF · up to 5MB</p>
        </div>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,.pdf"
        className="hidden"
        onChange={(e) => accept(e.target.files?.[0])}
      />
      {error && <p className="mt-2 text-sm text-missing">{error}</p>}
    </div>
  )
}
