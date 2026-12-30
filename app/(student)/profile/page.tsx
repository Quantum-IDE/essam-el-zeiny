import { ArrowLeft, Gauge } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { LessonRow } from '@/components/media/lesson-row'
import { AnimatedNumber } from '@/components/motion/animated-number'
import { Reveal } from '@/components/motion/reveal'
import { EmptyList } from '@/components/states/list-states'
import { buttonClass } from '@/components/ui/button'
import { assetPath } from '@/lib/asset'
import { nav } from '@/lib/copy'
import { getRecentVideos } from '@/lib/data'
import { formatCount, formatDay } from '@/lib/format'
import { requireStudent } from '@/lib/session'

export const metadata: Metadata = { title: nav.profile.label, description: 'بيانات الطالب وآخر ما شاهده.' }

export default async function ProfilePage() {
  const student = await requireStudent()
  const recent = await getRecentVideos(student.id, 5)
  const lastActivity = student.lastActivity ? formatDay(student.lastActivity) : 'لا يوجد نشاط بعد'

  return (
    <div className="page-width py-6 lg:py-10">
      <Reveal>
        <section className="relative overflow-hidden rounded-[24px] bg-[#091714] p-6 text-white shadow-float sm:p-8 lg:p-10">
          <img
            src={assetPath('/brand/dna-unit-card.jpg')}
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 size-full object-cover opacity-40"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#091714]/95 via-[#091714]/75 to-[#091714]/50"
          />
          <div className="relative z-10 flex flex-wrap items-center gap-5">
            <span
              aria-hidden
              className="grid size-16 shrink-0 place-items-center rounded-2xl border-2 border-[#a3e635]/60 bg-carmine font-display text-2xl font-extrabold text-white shadow-float"
            >
              {student.firstName.charAt(0)}
            </span>
            <div>
              <p className="inline-block rounded-full bg-white/10 px-3 py-0.5 text-xs font-semibold text-[#a3e635]">
                {student.grade.name}
              </p>
              <h1 className="type-page mt-1.5 text-white">{student.name}</h1>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal delay={50} className="mt-5">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="bio-card p-5">
            <dt className="text-xs font-semibold text-ink-soft">المستوى</dt>
            <dd className="mt-1 font-display text-4xl font-extrabold text-carmine tabular-nums">
              <AnimatedNumber value={student.level} />
            </dd>
          </div>
          <div className="bio-card p-5">
            <dt className="text-xs font-semibold text-ink-soft">النقاط</dt>
            <dd className="mt-1 font-display text-2xl font-extrabold text-ink">
              {formatCount(student.points, 'point')}
            </dd>
          </div>
          <div className="bio-card p-5">
            <dt className="text-xs font-semibold text-ink-soft">آخر نشاط</dt>
            <dd className="mt-1 text-lg font-bold text-ink">{lastActivity}</dd>
          </div>
        </dl>
      </Reveal>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-4" delay={80}>
          <section aria-labelledby="account" className="bio-card p-6">
            <h2 id="account" className="type-item border-b border-line pb-3 text-ink">بيانات الحساب</h2>
            <dl className="mt-4 divide-y divide-line/60 text-sm">
              <div className="py-3"><dt className="text-xs text-ink-soft">الاسم</dt><dd className="mt-0.5 font-bold text-ink">{student.name}</dd></div>
              <div className="py-3"><dt className="text-xs text-ink-soft">اسم المستخدم</dt><dd className="mt-0.5 font-semibold text-ink"><bdi lang="en">{student.username}</bdi></dd></div>
              <div className="py-3"><dt className="text-xs text-ink-soft">البريد الإلكتروني</dt><dd className="mt-0.5 break-all font-semibold text-ink"><bdi dir="ltr">{student.email}</bdi></dd></div>
              <div className="py-3"><dt className="text-xs text-ink-soft">الصف الدراسي</dt><dd className="mt-0.5 font-semibold text-ink">{student.grade.name}</dd></div>
            </dl>
            <Link href={nav.level.href} className={buttonClass('bio', 'mt-5 w-full')}>
              <Gauge aria-hidden size={17} />
              شاهد مستواي
              <ArrowLeft aria-hidden size={16} />
            </Link>
          </section>
        </Reveal>

        <Reveal className="lg:col-span-8" delay={120}>
          <section aria-labelledby="recent" className="bio-card p-6">
            <h2 id="recent" className="type-section border-b border-line pb-3 text-ink">آخر ما شاهدته</h2>
            {recent.length ? (
              <ul className="mt-3 divide-y divide-line/70">
                {recent.map((video) => (
                  <li key={video.slug}>
                    <LessonRow video={video} lead={nav[video.kind].label} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-4">
                <EmptyList>لم تشاهد أي فيديو بعد.</EmptyList>
              </div>
            )}
          </section>
        </Reveal>
      </div>
    </div>
  )
}
