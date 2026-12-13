import type { Metadata } from 'next'
import PageIntro from '@/components/PageIntro'
import Scribble from '@/components/Scribble'
import JobMatchTool from './JobMatchTool'

export const metadata: Metadata = { title: 'Job Match' }

export default function JobMatchPage() {
  return (
    <main>
      <PageIntro
        n="01"
        kicker="Job Match"
        title={
          <>
            Does your CV fit <Scribble>
              <em className="text-signal">this</em>
            </Scribble> job?
          </>
        }
      >
        Paste a job description and upload your CV. Every requirement is checked against a quote from your CV, scored with a fixed
        rubric, and turned into a plan with real, current resources.
      </PageIntro>
      <JobMatchTool />
    </main>
  )
}
