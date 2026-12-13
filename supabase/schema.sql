-- AI Internship Copilot — database schema
-- Run this SQL in your Supabase dashboard under SQL Editor to create the required table.

CREATE TABLE IF NOT EXISTS analyses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  session_id TEXT NOT NULL,
  cv_filename TEXT,
  job_description_provided BOOLEAN DEFAULT FALSE,
  compatibility_score INTEGER,
  analysis_text TEXT NOT NULL,
  analysis_mode TEXT DEFAULT 'general'
);

CREATE INDEX IF NOT EXISTS analyses_session_id_idx ON analyses(session_id);
CREATE INDEX IF NOT EXISTS analyses_created_at_idx ON analyses(created_at DESC);

-- Security (recommended, run once): keep stored CV analyses private.
-- Without RLS, anyone holding the public anon key can read every row.
-- After enabling it, set SUPABASE_SERVICE_ROLE_KEY on the server (Vercel env),
-- otherwise inserts from the app will be rejected.
ALTER TABLE analyses ENABLE ROW LEVEL SECURITY;
