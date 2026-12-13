import { createClient, type SupabaseClient } from '@supabase/supabase-js'

// The database is optional: analyses still work when it is not configured.
// Creating the client lazily means a missing env var no longer crashes every
// API route (and `next build`) at import time.
let client: SupabaseClient | null | undefined

export function getSupabase(): SupabaseClient | null {
  if (client !== undefined) return client

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  // Prefer the server-only service role key so Row Level Security can stay
  // enabled on the table. Fall back to the anon key for older setups.
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  client = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null
  return client
}

export async function saveAnalysis(row: {
  sessionId: string
  fileName: string
  mode: string
  jobDescriptionProvided: boolean
  score: number | null
  text: string
}) {
  const supabase = getSupabase()
  if (!supabase) return
  try {
    const { error } = await supabase.from('analyses').insert({
      session_id: row.sessionId.slice(0, 64),
      cv_filename: row.fileName.slice(0, 255),
      job_description_provided: row.jobDescriptionProvided,
      compatibility_score: row.score,
      analysis_text: row.text,
      analysis_mode: row.mode,
    })
    if (error) console.error('Supabase insert error:', error.message)
  } catch (err) {
    console.error('Supabase insert threw:', err)
  }
}
