import { CirclePlay } from 'lucide-react'
import type { Metadata } from 'next'
import { LessonList } from '@/components/media/lesson-list'
import { Reveal } from '@/components/motion/reveal'
import { EmptyList } from '@/components/states/list-states'
import { assetPath } from '@/lib/asset'
import { platformGradeSlug } from '@/lib/copy'
import { getUnits, getVideos } from '@/lib/data'
import { formatCount } from '@/lib/format'
import { requireStudent } from '@/lib/session'

export const metadata: Metadata = { title: 'فيديوهات الشرح', description: 'دروس الأحياء مرتبة حسب الوحدة.' }

export default async function ExplainPage() {
  const student = await requireStudent()
  const units = await getUnits(platformGradeSlug)
  const videos = await getVideos(student.id, 'explain', { grade: platformGradeSlug })

  return (
    <div className="page-width py-6 lg:py-10">
      <Reveal>
        <section className="relative overflow-hidden rounded-[24px] bg-[#091714] p-6 text-white shadow-float sm:p-8 lg:min-h-[190px] lg:p-10">
          <img
            src={assetPath('/brand/teacher-explain.jpg')}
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
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#a3e635] text-[#091714]">
                <CirclePlay aria-hidden size={23} strokeWidth={2.1} />
              </span>
              <div>
                <p className="text-xs font-bold text-[#a3e635]">٠١ — الفيديوهات</p>
                <h1 className="type-page mt-0.5 text-white">فيديوهات الشرح</h1>
                <p className="mt-1 text-sm text-white/80">دروس الأحياء مشروحة بالرسم والبيانات خطوة بخطوة.</p>
              </div>
            </div>
            <span className="rounded-full border border-white/20 bg-black/35 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
              {formatCount(videos.length, 'lesson')}
            </span>
          </div>
        </section>
      </Reveal>

      <div className="mt-6">
        {videos.length ? (
          <LessonList units={units} videos={videos} />
        ) : (
          <EmptyList>لا توجد فيديوهات هنا بعد.</EmptyList>
        )}
      </div>
    </div>
  )
}
