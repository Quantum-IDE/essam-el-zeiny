import { ListChecks } from 'lucide-react'
import type { Metadata } from 'next'
import { SolutionTable } from '@/components/media/solution-table'
import { Reveal } from '@/components/motion/reveal'
import { PlateFigure } from '@/components/pointer/plate-figure'
import { EmptyList } from '@/components/states/list-states'
import { assetPath } from '@/lib/asset'
import { platformGradeSlug } from '@/lib/copy'
import { getUnits, getVideos } from '@/lib/data'
import { requireStudent } from '@/lib/session'

export const metadata: Metadata = { title: 'فيديوهات الحل', description: 'جدول الحلول حسب الوحدة والمدة والحالة.' }

export default async function SolvePage() {
  const student = await requireStudent()
  const [units, videos] = await Promise.all([
    getUnits(platformGradeSlug),
    getVideos(student.id, 'solve', { grade: platformGradeSlug }),
  ])

  return (
    <div className="page-width py-6 lg:py-10">
      <Reveal>
        <section className="relative overflow-hidden rounded-[24px] bg-[#091714] p-6 text-white shadow-float sm:p-8 lg:min-h-[190px] lg:p-10">
          <img
            src={assetPath('/brand/teacher-solve.jpg')}
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 size-full object-cover object-[20%_22%] opacity-65"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#091714]/95 via-[#091714]/72 to-[#091714]/15"
          />
          <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-picric text-obsidian">
                <ListChecks aria-hidden size={23} strokeWidth={2.1} />
              </span>
              <div>
                <p className="text-xs font-bold text-[#a3e635]">٠٢ — التمارين</p>
                <h1 className="type-page mt-0.5 text-white">فيديوهات الحل</h1>
                <p className="mt-1 text-sm text-white/80">تمارين وحلول مرتبة بالوحدة والمدة ومربوطة بدرس الشرح.</p>
              </div>
            </div>
            <span className="rounded-full border border-white/20 bg-black/35 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
              {videos.length} فيديو
            </span>
          </div>
        </section>
      </Reveal>

      <Reveal className="mt-7" delay={80}>
        <div className="bio-card mb-7 p-4 sm:p-6">
          <div className="plate-surface mx-auto max-w-[780px] rounded-2xl bg-glass p-3">
            <PlateFigure
              plate="lymph-node"
              view={[60, 40, 1180, 340]}
              pointers={[
                { id: 'capsule', state: 'silent' },
                { id: 'germinal', state: 'silent', anchor: 1 },
                { id: 'germinal', state: 'silent', anchor: 2 },
              ]}
              layout="top"
              hideKey
              preload
            />
          </div>
        </div>

        <div className="bio-card overflow-hidden p-2 sm:p-4">
          {videos.length ? (
            <SolutionTable videos={videos} units={units} />
          ) : (
            <EmptyList>لا توجد فيديوهات هنا بعد.</EmptyList>
          )}
        </div>
      </Reveal>
    </div>
  )
}
