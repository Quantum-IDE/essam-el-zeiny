import { ArrowLeft, BookOpen, CirclePlay, Dna, Gauge, ListChecks } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { AnimatedNumber } from '@/components/motion/animated-number'
import { Reveal } from '@/components/motion/reveal'
import { buttonClass } from '@/components/ui/button'
import { assetPath } from '@/lib/asset'
import { nav, platformGradeSlug, upcomingLabel } from '@/lib/copy'
import { getFiles, getVideos } from '@/lib/data'
import { formatCount, formatDay } from '@/lib/format'
import { requireStudent } from '@/lib/session'

export const metadata: Metadata = { title: nav.home.label, description: 'بياناتك ومعلومات عن المنصة.' }

export default async function HomePage() {
  const student = await requireStudent()
  const [explain, solve, files] = await Promise.all([
    getVideos(student.id, 'explain', { grade: platformGradeSlug }),
    getVideos(student.id, 'solve', { grade: platformGradeSlug }),
    getFiles(),
  ])
  const lastActivity = student.lastActivity ? formatDay(student.lastActivity) : 'لا يوجد نشاط بعد'
  const progressPct = Math.round(Math.min(1, Math.max(0, student.levelProgress)) * 100)

  return (
    <div className="page-width py-6 lg:py-10">
      {/* ── Cinematic Bio-Lab Welcome Banner ── */}
      <Reveal>
        <section className="relative overflow-hidden rounded-[24px] bg-[#091714] p-6 text-white shadow-float sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8 lg:p-10">
          <img
            src={assetPath('/brand/teacher-welcome.jpg')}
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 size-full object-cover object-[22%_20%] opacity-60"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#091714]/95 via-[#091714]/70 to-[#091714]/15"
          />

          <div className="relative z-10">
            <p className="inline-block rounded-full border border-[#a3e635]/40 bg-[#0d221d]/80 px-3.5 py-1 text-xs font-bold text-[#a3e635] backdrop-blur-sm">
              {student.grade.name}
            </p>
            <h1 className="type-page mt-3 text-white">أهلًا يا {student.firstName}</h1>
            <p className="mt-2 max-w-[38em] text-sm leading-relaxed text-white/80 sm:text-base">
              تابع دروس الشرح بالرسم، راجع الحلول المنظمة، وافتح ملفات المكتبة من مكان واحد مصمم عشان تذاكر بتركيز.
            </p>
          </div>
          <div className="relative z-10 mt-6 flex flex-wrap items-center gap-3 lg:mt-0">
            <div className="rounded-2xl border border-white/15 bg-black/35 px-5 py-3 backdrop-blur-sm">
              <span className="block text-[11px] font-semibold text-white/70">المستوى الحالي</span>
              <span className="font-display text-3xl font-extrabold text-[#a3e635] tabular-nums">
                <AnimatedNumber value={student.level} />
              </span>
            </div>
            <Link
              href={nav.explain.href}
              className="pressable inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#a3e635] px-7 text-sm font-extrabold text-[#091714] shadow-float transition-transform hover:-translate-y-0.5 sm:w-auto"
            >
              ابدأ المذاكرة
              <ArrowLeft aria-hidden size={17} strokeWidth={2.4} />
            </Link>
          </div>
        </section>
      </Reveal>

      {/* ── 3 Photographic KPI Cards ── */}
      <Reveal delay={60} className="mt-6">
        <ul className="grid gap-4 sm:grid-cols-3">
          <li>
            <Link
              href={nav.explain.href}
              className="group relative flex h-full min-h-[168px] flex-col justify-between overflow-hidden rounded-[20px] bg-[#0c1a17] p-6 text-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-float"
            >
              <img
                src={assetPath('/brand/explain-studio.jpg')}
                alt=""
                aria-hidden
                className="pointer-events-none absolute inset-0 size-full object-cover opacity-45 transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091714]/95 via-[#091714]/65 to-[#091714]/45"
              />
              <div className="relative flex items-start justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-[#a3e635] text-[#091714]">
                  <CirclePlay aria-hidden size={21} strokeWidth={2} />
                </span>
                <span className="font-display text-4xl font-extrabold text-white tabular-nums">
                  <AnimatedNumber value={explain.length} />
                </span>
              </div>
              <div className="relative mt-6 flex items-end justify-between">
                <div>
                  <span className="block text-base font-bold text-white">فيديو شرح</span>
                  <span className="text-xs text-white/75">الدروس بالرسم التفاعلي</span>
                </div>
                <ArrowLeft aria-hidden size={17} className="text-[#a3e635] transition-transform group-hover:-translate-x-1" />
              </div>
            </Link>
          </li>

          <li>
            <Link
              href={nav.solve.href}
              className="group relative flex h-full min-h-[168px] flex-col justify-between overflow-hidden rounded-[20px] bg-[#091714] p-6 text-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-float"
            >
              <img
                src={assetPath('/brand/solve-quiz-hero.jpg')}
                alt=""
                aria-hidden
                className="pointer-events-none absolute inset-0 size-full object-cover opacity-45 transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091714]/95 via-[#091714]/65 to-[#091714]/40"
              />
              <div className="relative flex items-start justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-picric text-obsidian">
                  <ListChecks aria-hidden size={21} strokeWidth={2} />
                </span>
                <span className="font-display text-4xl font-extrabold text-white tabular-nums">
                  <AnimatedNumber value={solve.length} />
                </span>
              </div>
              <div className="relative mt-6 flex items-end justify-between">
                <div>
                  <span className="block text-base font-bold text-white">فيديو حل</span>
                  <span className="text-xs text-white/75">تمارين ومراجعة منظمة</span>
                </div>
                <ArrowLeft aria-hidden size={17} className="text-[#a3e635] transition-transform group-hover:-translate-x-1" />
              </div>
            </Link>
          </li>

          <li>
            <Link
              href={nav.library.href}
              className="group relative flex h-full min-h-[168px] flex-col justify-between overflow-hidden rounded-[20px] bg-[#240a0f] p-6 text-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-float"
            >
              <img
                src={assetPath('/brand/library-banner.jpg')}
                alt=""
                aria-hidden
                className="pointer-events-none absolute inset-0 size-full object-cover opacity-45 transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3a0d16]/95 via-[#3a0d16]/65 to-[#1d070b]/45"
              />
              <div className="relative flex items-start justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-white text-carmine">
                  <BookOpen aria-hidden size={21} strokeWidth={1.9} />
                </span>
                <span className="font-display text-4xl font-extrabold text-white tabular-nums">
                  <AnimatedNumber value={files.length} />
                </span>
              </div>
              <div className="relative mt-6 flex items-end justify-between">
                <div>
                  <span className="block text-base font-bold text-white">ملف في المكتبة</span>
                  <span className="text-xs text-white/80">كتب وملخصات PDF</span>
                </div>
                <ArrowLeft aria-hidden size={17} className="text-white transition-transform group-hover:-translate-x-1" />
              </div>
            </Link>
          </li>
        </ul>
      </Reveal>

      {/* ── Lower Split: Student Dossier + Photographic Quick Sections ── */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-4" delay={100}>
          <section aria-labelledby="student-info" className="bio-card flex h-full flex-col overflow-hidden p-0">
            <div className="relative h-28 overflow-hidden bg-[#091714]">
              <img
                src={assetPath('/brand/level-progress-hero.jpg')}
                alt=""
                aria-hidden
                className="pointer-events-none size-full object-cover opacity-75"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091714]/90 to-transparent"
              />
              <span className="absolute start-4 top-3 rounded-full bg-black/45 px-3 py-1 text-[11px] font-bold text-[#a3e635] backdrop-blur-sm">
                ملف الطالب
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 pt-0">
              <div>
                <div className="flex items-start gap-3.5 border-b border-line/60 pb-5">
                  <span
                    aria-hidden
                    className="relative z-10 -mt-7 grid size-14 shrink-0 place-items-center rounded-2xl border-4 border-lit bg-carmine font-display text-xl font-bold text-white shadow-card"
                  >
                    {student.firstName.charAt(0)}
                  </span>
                  <div className="min-w-0 pt-3">
                    <h2 id="student-info" className="type-item truncate text-ink">{student.name}</h2>
                    <p className="text-xs text-ink-soft">{student.grade.name}</p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-glass p-4">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>تقدم المستوى {student.level}</span>
                    <span className="tabular-nums text-carmine">{progressPct}%</span>
                  </div>
                  <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-ground-deep">
                    <div className="grow-bar h-full rounded-full bg-carmine" style={{ width: `${progressPct}%` }} />
                  </div>
                  <p className="mt-2 text-xs text-ink-soft">{formatCount(student.points, 'point')}</p>
                </div>

                <dl className="mt-5 space-y-3 text-sm">
                  <div>
                    <dt className="text-xs text-ink-soft">اسم المستخدم</dt>
                    <dd className="font-semibold text-ink"><bdi lang="en">{student.username}</bdi></dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-soft">البريد الإلكتروني</dt>
                    <dd className="break-all font-semibold text-ink"><bdi dir="ltr">{student.email}</bdi></dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-soft">آخر نشاط</dt>
                    <dd className="font-semibold text-ink">{lastActivity}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                <Link href={nav.level.href} className={buttonClass('bio', 'w-full')}>
                  <Gauge aria-hidden size={17} />
                  اعرض مستواي
                </Link>
                <Link href={nav.profile.href} className={buttonClass('outline', 'w-full')}>
                  الملف الكامل
                </Link>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal className="lg:col-span-8" delay={140}>
          <section aria-labelledby="platform-info" className="bio-card h-full p-6">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <h2 id="platform-info" className="type-section text-ink">أقسام المنصة</h2>
                <p className="mt-1 text-sm text-ink-soft">كل قسم بصورته الخاصة — اضغط وابدأ مباشرة.</p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <PhotoCard
                href={nav.explain.href}
                title={nav.explain.label}
                description="الرسم وعليه بياناته تُكتب أمامك بوضوح"
                image="/brand/explain-studio.jpg"
                Icon={CirclePlay}
                iconClass="bg-[#a3e635] text-[#091714]"
              />
              <PhotoCard
                href={nav.solve.href}
                title={nav.solve.label}
                description="الرسم نفسه بالأرقام فقط، ثم تراجع إجابتك"
                image="/brand/solve-quiz-hero.jpg"
                Icon={ListChecks}
                iconClass="bg-picric text-obsidian"
              />
              <PhotoCard
                href={nav.library.href}
                title={nav.library.label}
                description="الكتب وملفات PDF تفتحها وتقرأ منها مباشرة"
                image="/brand/library-banner.jpg"
                Icon={BookOpen}
                iconClass="bg-white text-carmine"
                tint="from-[#3a0d16]/92 via-[#3a0d16]/55 to-[#1d070b]/35"
              />
              <PhotoCard
                href={nav.immune.href}
                title="الجهاز المناعي 3D"
                description={upcomingLabel}
                image="/brand/immune-3d-hero.jpg"
                Icon={Dna}
                iconClass="bg-carmine text-white"
              />
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <PhotoCard
                href={nav.explain.href}
                title="التنسيق الهرموني"
                description="الغدد والهرمونات والإشارات الخلوية"
                image="/brand/hormone-unit-card.jpg"
                Icon={CirclePlay}
                iconClass="bg-white/90 text-[#091714]"
                compact
              />
              <PhotoCard
                href={nav.explain.href}
                title="DNA وتخليق البروتين"
                description="البيولوجيا الجزيئية خطوة بخطوة"
                image="/brand/dna-unit-card.jpg"
                Icon={Dna}
                iconClass="bg-[#a3e635] text-[#091714]"
                compact
              />
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  )
}

function PhotoCard({
  href,
  title,
  description,
  image,
  Icon,
  iconClass,
  tint = 'from-[#091714]/92 via-[#091714]/55 to-[#091714]/30',
  compact,
}: {
  href: string
  title: string
  description: string
  image: string
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number; 'aria-hidden'?: boolean | undefined }>
  iconClass: string
  tint?: string
  compact?: boolean
}) {
  return (
    <Link
      href={href}
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-[#091714] p-5 text-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-float ${compact ? 'min-h-[136px]' : 'min-h-[168px]'}`}
    >
      <img
        src={assetPath(image)}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
      />
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${tint}`}
      />
      <div className="relative flex items-start justify-between">
        <span className={`grid size-10 place-items-center rounded-xl ${iconClass}`}>
          <Icon aria-hidden size={19} strokeWidth={2} />
        </span>
        <ArrowLeft
          aria-hidden
          size={17}
          className="text-white/80 transition-transform group-hover:-translate-x-1 group-hover:text-[#a3e635]"
        />
      </div>
      <div className="relative mt-6">
        <h3 className="type-item text-white">{title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-white/80">{description}</p>
      </div>
    </Link>
  )
}
