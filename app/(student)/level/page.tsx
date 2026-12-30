import { Gauge } from 'lucide-react'
import type { Metadata } from 'next'
import { AnimatedNumber } from '@/components/motion/animated-number'
import { Reveal } from '@/components/motion/reveal'
import { PlateFigure, type PointerSpec } from '@/components/pointer/plate-figure'
import { assetPath } from '@/lib/asset'
import { nav } from '@/lib/copy'
import { plates } from '@/lib/data/plates'
import { formatCount, formatNumber } from '@/lib/format'
import { requireStudent } from '@/lib/session'

export const metadata: Metadata = { title: nav.level.label, description: 'تقدمك في المستوى مرسومًا على الخلية الحيوانية.' }

export default async function LevelPage() {
  const student = await requireStudent()
  const { structures } = plates['animal-cell']
  const written = Math.floor(student.levelProgress * structures.length + 1e-9)
  const pointers: PointerSpec[] = structures.map(({ id, order }) => ({
    id,
    state: order <= written ? 'labelled' : order === written + 1 ? 'indicated' : 'silent',
  }))
  const complete = written === structures.length
  const pct = Math.round(Math.min(1, Math.max(0, student.levelProgress)) * 100)

  return (
    <div className="page-width py-6 lg:py-10">
      <Reveal>
        <section className="relative overflow-hidden rounded-[24px] bg-[#091714] p-6 text-white shadow-float sm:p-8 lg:p-10">
          <img
            src={assetPath('/brand/level-progress-hero.jpg')}
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 size-full object-cover opacity-45"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#091714]/95 via-[#091714]/75 to-[#091714]/45"
          />
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <span className="grid size-13 shrink-0 place-items-center rounded-2xl bg-[#a3e635] text-[#091714]">
                <Gauge aria-hidden size={25} strokeWidth={2.1} />
              </span>
              <div>
                <p className="text-xs font-bold text-[#a3e635]">تقدمك الدراسي</p>
                <h1 className="type-page mt-0.5 text-white">المستوى {formatNumber(student.level)}</h1>
                <p className="mt-1 text-sm text-white/80">
                  {formatCount(student.points, 'point')} — كلما تقدمت ظهرت بيانات أكثر على الرسم.
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-white/15 bg-black/40 px-6 py-4 backdrop-blur-sm">
              <span className="block text-[11px] font-semibold text-white/70">اكتمال اللوحة</span>
              <span className="font-display text-4xl font-extrabold text-[#a3e635] tabular-nums">{pct}%</span>
            </div>
          </div>

          <div className="relative z-10 mt-6 h-2.5 overflow-hidden rounded-full bg-white/15">
            <div className="grow-bar h-full rounded-full bg-[#a3e635]" style={{ width: `${pct}%` }} />
          </div>
        </section>
      </Reveal>

      <div className="mt-6 grid gap-6 xl:grid-cols-12 xl:items-start">
        <Reveal className="xl:col-span-4" delay={50}>
          <div className="bio-card p-6">
            <p className="text-xs font-bold text-carmine">إحصاءاتك الحالية</p>
            <p className="type-numeral mt-2 text-ink"><AnimatedNumber value={student.level} /></p>
            <p className="mt-2 text-lg font-bold text-carmine">{formatCount(student.points, 'point')}</p>

            <div className="mt-6 border-t border-line pt-5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>البيانات الظاهرة</span>
                <bdi dir="ltr" className="tabular-nums text-carmine">{written} / {structures.length}</bdi>
              </div>
              <p className="mt-3 text-sm font-bold text-ink">
                {complete
                  ? 'اكتملت بيانات هذا المستوى.'
                  : written
                    ? `ظهرت ${formatCount(written, 'label')} من ${formatNumber(structures.length)}.`
                    : `لم يظهر أي بيان من ${formatNumber(structures.length)} بعد.`}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                استكمل مشاهدة دروس الشرح والحل لرفع مستواك وفتح باقي البيانات العلمية تلقائيًا.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal className="bio-card p-4 sm:p-7 xl:col-span-8" delay={80}>
          <div className="mb-4 flex items-center justify-between border-b border-line pb-3 text-xs font-bold">
            <span className="text-ink">لوحة — الخلية الحيوانية التفاعلية</span>
            <bdi dir="ltr" className="rounded-full bg-carmine-soft px-3 py-1 text-carmine tabular-nums">{written} / {structures.length}</bdi>
          </div>
          <div className="plate-surface rounded-2xl bg-glass p-2 sm:p-4">
            <PlateFigure plate="animal-cell" pointers={pointers} layout="both" mode="highlight" reveal preload />
          </div>
        </Reveal>
      </div>
    </div>
  )
}
