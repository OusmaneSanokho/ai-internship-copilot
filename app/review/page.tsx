import type { Metadata } from 'next'
import PageIntro from '@/components/PageIntro'
import Scribble from '@/components/Scribble'
import ReviewTool from './ReviewTool'

export const metadata: Metadata = { title: 'CV Roadmap' }

export default function ReviewPage() {
  return (
    <main>
      <PageIntro
        n="03"
        kicker="CV Roadmap"
        title={
          <>
            Drop your CV. Get a <Scribble>
              <em className="text-signal">plan</em>
            </Scribble>.
          </>
        }
      >
        A full review of your CV with strengths, weaknesses, skills to add, projects to build, interview questions and a
        four-week roadmap.
      </PageIntro>
      <ReviewTool />
    </main>
  )
}
