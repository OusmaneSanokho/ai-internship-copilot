import type { Metadata } from 'next'
import PageIntro from '@/components/PageIntro'
import Scribble from '@/components/Scribble'
import TargetRolesTool from './TargetRolesTool'

export const metadata: Metadata = { title: 'Target Roles' }

export default function TargetRolesPage() {
  return (
    <main>
      <PageIntro
        n="02"
        kicker="Target Roles"
        title={
          <>
            No job post yet? Aim at the <Scribble>
              <em className="text-signal">roles</em>
            </Scribble> you want.
          </>
        }
      >
        Name up to three roles. We research what employers are asking for in current postings, show you the sources, and score
        your CV against that evidence so you know what to fix first.
      </PageIntro>
      <TargetRolesTool />
    </main>
  )
}
