import { CirclePlay } from 'lucide-react'
import type { Metadata } from 'next'
import { SectionBanner } from '@/components/layout/section-banner'
import { LessonList } from '@/components/media/lesson-list'
import { Reveal } from '@/components/motion/reveal'
import { EmptyList } from '@/components/states/list-states'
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
        <SectionBanner
          image="/brand/teacher-explain.jpg"
          alt="الأستاذ عصام الزيني بجانب المجهر في معمل الأحياء"
          imagePosition="object-[34%_16%]"
        >
          <div className="flex items-start gap-3.5">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#a3e635] text-[#091714]">
              <CirclePlay aria-hidden size={23} strokeWidth={2.1} />
            </span>
            <div>
              <p className="text-xs font-bold text-[#a3e635]">٠١ — الفيديوهات</p>
              <h1 className="type-page mt-0.5 text-white">فيديوهات الشرح</h1>
              <p className="mt-1.5 text-sm leading-relaxed text-white/80">دروس الأحياء مشروحة بالرسم والبيانات خطوة بخطوة مع الأستاذ عصام الزيني.</p>
            </div>
          </div>
          <div className="mt-5">
            <span className="inline-flex rounded-full border border-white/20 bg-white/8 px-4 py-1.5 text-xs font-bold text-white">
              {formatCount(videos.length, 'lesson')}
            </span>
          </div>
        </SectionBanner>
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
