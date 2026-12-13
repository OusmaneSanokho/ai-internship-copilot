import { NextRequest, NextResponse } from 'next/server'
import { AnalysisError, runGroundedAnalysis } from '@/lib/grounded'
import { cleanUserText, readPdf, sessionIdFrom } from '@/lib/upload'
import { saveAnalysis } from '@/lib/supabase'

// Web research plus analysis can take a minute or two.
export const maxDuration = 300

export async function POST(request: NextRequest) {
  try {
    const form = await request.formData()
    const pdf = await readPdf(form.get('file'))
    if ('error' in pdf) return pdf.error

    const jobDescription = cleanUserText(form.get('jobDescription'), 8000)
    if (jobDescription.length < 80) {
      return NextResponse.json(
        { error: 'Please paste the full job description (at least a few sentences).' },
        { status: 400 },
      )
    }

    const task = `Compare this CV against the job description below.

<job_description>
${jobDescription}
</job_description>

Steps:
1. Extract the requirements from the job description. Its wording sets importance ("required", "must" = must_have; "preferred", "plus", "bonus" = nice_to_have; everything else = important). For these requirements, source_urls may stay empty: the job description itself is the source.
2. Classify each requirement against the CV using the rubric.
3. Search the web (a few targeted searches) for current market context on this role and for the best learning resources for each gap.
4. Write 3-5 strengths and 3-5 weaknesses specific to this CV versus this job, and a gap plan ordered by severity.`

    const report = await runGroundedAnalysis({ pdfBase64: pdf.base64, task, maxSearches: 6 })

    await saveAnalysis({
      sessionId: sessionIdFrom(form),
      fileName: pdf.name,
      mode: 'job-match',
      jobDescriptionProvided: true,
      score: report.is_cv ? report.score.value : null,
      text: JSON.stringify(report),
    })

    return NextResponse.json({ report })
  } catch (error) {
    console.error('job-match error:', error)
    const message = error instanceof AnalysisError ? error.message : 'Something went wrong. Please try again.'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
