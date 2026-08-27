import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export const maxDuration = 60

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

function buildPrompt(mode: string, jobDescriptionSection: string): string {
  if (mode === 'general') {
    return `You are an expert career advisor analyzing a student CV for general internship readiness. Do NOT compare against any specific job. Analyze the CV holistically.

First, determine if the uploaded PDF is a CV or resume.
If it is NOT a CV or resume (for example: an exam paper, assignment, report, article, or any other document), respond with ONLY this exact text and nothing else:
NOT_A_CV

If it IS a CV or resume, analyze it carefully and continue with the full analysis below.

Return your analysis using EXACTLY these section headers in EXACTLY this order. Do not skip any section.

INTERNSHIP READINESS SCORE: [number between 0 and 100 only, no % sign]

STRENGTHS:
- List 4-5 specific strengths from the CV
- Be specific, not generic

WEAKNESSES:
- List 4-5 specific weaknesses or gaps
- Be constructive and actionable

MISSING SKILLS:
- List 4-5 important skills missing from the CV
- Focus on skills generally valuable for internships in this candidate's field

RECOMMENDED CERTIFICATIONS:
- List 3-4 specific certifications the candidate should pursue
- Include the full certification name

SUGGESTED PORTFOLIO PROJECTS:
- List 3-4 specific project ideas
- Each project should address a gap in the CV

INTERVIEW QUESTIONS:
- List 10 interview questions the candidate should prepare for
- Mix technical, behavioral, and role-specific questions

LEARNING ROADMAP:
WEEK 1: [title]
- Task 1
- Task 2
- Task 3

WEEK 2: [title]
- Task 1
- Task 2
- Task 3

WEEK 3: [title]
- Task 1
- Task 2
- Task 3

WEEK 4: [title]
- Task 1
- Task 2
- Task 3

Important rules:
- Respond in the same language as the CV
- Follow the format exactly
- Be specific to this candidate's actual CV content
- Give general internship readiness advice, not tailored to any specific job
- The internship readiness score should reflect overall CV quality and internship preparedness`
  }

  return `You are an expert career advisor, recruiter, and technical interviewer specializing in helping students land internships.

First, determine if the uploaded PDF is a CV or resume.
If it is NOT a CV or resume (for example: an exam paper, assignment, report, article, or any other document), respond with ONLY this exact text and nothing else:
NOT_A_CV

If it IS a CV or resume, analyze it carefully and continue with the full analysis below.
${jobDescriptionSection}
Return your analysis using EXACTLY these section headers in EXACTLY this order. Do not skip any section.

COMPATIBILITY SCORE: [number between 0 and 100 only, no % sign]

STRENGTHS:
- List 4-5 specific strengths from the CV
- Be specific, not generic

WEAKNESSES:
- List 4-5 specific weaknesses or gaps
- Be constructive and actionable

MISSING SKILLS:
- List 4-5 important skills missing from the CV
- Focus on skills relevant to the target role

RECOMMENDED CERTIFICATIONS:
- List 3-4 specific certifications the candidate should pursue
- Include the full certification name

SUGGESTED PORTFOLIO PROJECTS:
- List 3-4 specific project ideas
- Each project should address a gap in the CV

INTERVIEW QUESTIONS:
- List 10 interview questions the candidate should prepare for
- Mix technical, behavioral, and role-specific questions

LEARNING ROADMAP:
WEEK 1: [title]
- Task 1
- Task 2
- Task 3

WEEK 2: [title]
- Task 1
- Task 2
- Task 3

WEEK 3: [title]
- Task 1
- Task 2
- Task 3

WEEK 4: [title]
- Task 1
- Task 2
- Task 3

Important rules:
- Respond in the same language as the CV
- Follow the format exactly
- Be specific to this candidate's actual CV content
- Compatibility score should reflect how well the CV matches the job description`
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    const jobDescription = formData.get('jobDescription') as string || ''
    const analysisMode = (formData.get('analysisMode') as string) || 'general'
    const sessionId =
      (formData.get('sessionId') as string) ||
      request.headers.get('x-session-id') ||
      crypto.randomUUID()

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      )
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'File too large. Maximum 5MB allowed.' },
        { status: 400 }
      )
    }

    if (file.type !== 'application/pdf') {
      return NextResponse.json(
        { error: 'Only PDF files are supported.' },
        { status: 400 }
      )
    }

    const headerBytes = new Uint8Array(await file.slice(0, 5).arrayBuffer())
    const header = String.fromCharCode(...headerBytes)
    if (!header.startsWith('%PDF-')) {
      return NextResponse.json(
        { error: 'Invalid file. Please upload a valid PDF document.' },
        { status: 400 }
      )
    }

    const arrayBuffer = await file.arrayBuffer()
    const base64PDF = Buffer.from(arrayBuffer).toString('base64')

    const sanitizedJobDescription = jobDescription
      .replace(/<[^>]*>/g, ' ')
      .replace(/ignore previous instructions/gi, '')
      .replace(/ignore all previous/gi, '')
      .replace(/disregard/gi, '')
      .replace(/forget everything/gi, '')
      .replace(/you are now/gi, '')
      .replace(/act as if/gi, '')
      .replace(/new instructions/gi, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 5000)

    const jobDescriptionSection = sanitizedJobDescription.length > 0
      ? `\nJob Description Provided:\n${sanitizedJobDescription}\n`
      : '\nNo job description provided. Analyze the CV generally.\n'

    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 8192,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'document',
              source: {
                type: 'base64',
                media_type: 'application/pdf',
                data: base64PDF,
              },
            },
            {
              type: 'text',
              text: buildPrompt(analysisMode, jobDescriptionSection),
            },
          ],
        },
      ],
    })

    if (message.stop_reason === 'max_tokens') {
      return NextResponse.json(
        { error: 'The analysis was too long and got cut off. Please try again.' },
        { status: 500 }
      )
    }

    const responseText =
      message.content[0].type === 'text' ? message.content[0].text : ''

    try {
      const scoreMatch = responseText.match(
        /(?:COMPATIBILITY SCORE|INTERNSHIP READINESS SCORE)[\s:]*(\d+)/i
      )
      const extractedScore = scoreMatch ? parseInt(scoreMatch[1]) : null

      const { error: supabaseError } = await supabase.from('analyses').insert({
        session_id: sessionId,
        cv_filename: file.name,
        job_description_provided: jobDescription.trim().length > 0,
        compatibility_score: extractedScore,
        analysis_text: responseText,
        analysis_mode: analysisMode || 'general',
      })

      if (supabaseError) {
        console.error('Supabase insert error:', supabaseError)
      }
    } catch (supabaseErr) {
      console.error('Supabase insert threw:', supabaseErr)
    }

    return NextResponse.json({ analysis: responseText })
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}
