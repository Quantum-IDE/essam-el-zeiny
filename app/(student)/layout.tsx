import type { Metadata } from 'next'
import { OfflineBar } from '@/components/layout/offline-bar'
import { StudentShell } from '@/components/layout/student-shell'
import { SkipLink } from '@/components/layout/skip-link'
import { TabBar } from '@/components/layout/tab-bar'
import { requireStudent } from '@/lib/session'

export const metadata: Metadata = { robots: { index: false, follow: false } }

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const student = await requireStudent()
  return (
    <>
      <SkipLink />
      <OfflineBar />
      <StudentShell student={{ name: student.name, firstName: student.firstName, email: student.email, gradeName: student.grade.name }}>
        <main id="main" className="pb-[calc(64px+env(safe-area-inset-bottom))] md:pb-0">{children}</main>
      </StudentShell>
      <TabBar />
    </>
  )
}
