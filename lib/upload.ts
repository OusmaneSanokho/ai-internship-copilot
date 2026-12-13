import { NextResponse } from 'next/server'

export const MAX_PDF_BYTES = 5 * 1024 * 1024

/** Validates an uploaded CV and returns it as base64, or an error response. */
export async function readPdf(
  value: FormDataEntryValue | null,
): Promise<{ base64: string; name: string } | { error: NextResponse }> {
  const fail = (message: string) => ({ error: NextResponse.json({ error: message }, { status: 400 }) })

  if (!value || typeof value === 'string') return fail('No file provided.')
  if (value.size > MAX_PDF_BYTES) return fail('File too large. Maximum 5MB allowed.')

  const buffer = Buffer.from(await value.arrayBuffer())
  // Check the magic bytes rather than trusting the browser-reported MIME type,
  // which is empty or "application/x-pdf" on some systems.
  if (buffer.subarray(0, 5).toString('latin1') !== '%PDF-') {
    return fail('Invalid file. Please upload a valid PDF document.')
  }
  return { base64: buffer.toString('base64'), name: value.name || 'cv.pdf' }
}

/** Untrusted text pasted by the user: strip markup, collapse whitespace, cap length. */
export function cleanUserText(value: FormDataEntryValue | null, max: number): string {
  if (typeof value !== 'string') return ''
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, max)
}

export function sessionIdFrom(form: FormData): string {
  const raw = form.get('sessionId')
  return typeof raw === 'string' && /^[\w-]{8,64}$/.test(raw) ? raw : crypto.randomUUID()
}
