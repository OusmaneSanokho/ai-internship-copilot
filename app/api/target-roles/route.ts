import { NextRequest, NextResponse } from 'next/server'
import { AnalysisError, runGroundedAnalysis } from '@/lib/grounded'
import { cleanUserText, readPdf, sessionIdFrom } from '@/lib/upload'
import { saveAnalysis } from '@/lib/supabase'
import type { Report } from '@/lib/report'

export const maxDuration = 300

const MAX_ROLES = 3

export async function POST(request: NextRequest) {
  try {
    const form = await request.formData()
    const pdf = await readPdf(form.get('file'))
    if ('error' in pdf) return pdf.error

    const roles = form
      .getAll('roles')
      .map((r) => cleanUserText(r, 120))
      .filter((r) => r.length > 1)
      .slice(0, MAX_ROLES)
    if (roles.length === 0) {
      return NextResponse.json({ error: 'Add at least one role you want to apply for.' }, { status: 400 })
    }
    const location = cleanUserText(form.get('location'), 80)

    // One independent, fully researched analysis per role, run in parallel.
    const results = await Promise.allSettled(
      roles.map((role) =>
        runGroundedAnalysis({
          pdfBase64: pdf.base64,
          maxSearches: 8,
          task: `The candidate wants to apply for this role:

<target_role>${role}</target_role>
${location ? `<target_role>Location / market: ${location}</target_role>\n` : ''}
There is no job description. Build the requirement list from current evidence:
1. Search for several current job postings for this role${location ? ' in this market' : ''}, plus O*NET or BLS where relevant, to learn what employers actually ask for today.
2. Derive 8-14 requirements. Importance follows how often a requirement appears across the postings you found (most = must_have, many = important, some = nice_to_have). Every requirement must list in source_urls the URLs from your search results that support it.
3. Classify each requirement against the CV using the rubric.
4. Write 3-5 strengths, 3-5 weaknesses, and a gap plan ordered by severity with real resources.
5. market: 2-4 insights about current demand, pay or hiring trends for this role, each with its source URL.`,
        }),
      ),
    )

    const reports: Report[] = []
    const failed: string[] = []
    results.forEach((r, i) => {
      if (r.status === 'fulfilled') reports.push(r.value)
      else {
        console.error(`target-roles error for "${roles[i]}":`, r.reason)
        failed.push(roles[i])
      }
    })

    if (reports.length === 0) {
      const first = results[0]
      const message =
        first.status === 'rejected' && first.reason instanceof AnalysisError
          ? first.reason.message
          : 'Something went wrong. Please try again.'
      return NextResponse.json({ error: message }, { status: 500 })
    }

    await saveAnalysis({
      sessionId: sessionIdFrom(form),
      fileName: pdf.name,
      mode: 'target-roles',
      jobDescriptionProvided: false,
      score: reports[0].is_cv ? Math.max(...reports.map((r) => r.score.value)) : null,
      text: JSON.stringify(reports),
    })

    return NextResponse.json({ reports, failed })
  } catch (error) {
    console.error('target-roles error:', error)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
