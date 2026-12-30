import { BookOpen } from 'lucide-react'
import type { Metadata } from 'next'
import { FileRow } from '@/components/library/file-row'
import { Reveal } from '@/components/motion/reveal'
import { LeafStrip } from '@/components/plates/leaf-strip'
import { PointerNumber } from '@/components/pointer/pointer-parts'
import { EmptyList } from '@/components/states/list-states'
import { Mixed } from '@/components/text'
import { assetPath } from '@/lib/asset'
import { nav } from '@/lib/copy'
import { getCategories, getFiles } from '@/lib/data'
import { plates } from '@/lib/data/plates'
import { requireStudent } from '@/lib/session'
import { cn } from '@/lib/utils'

export const metadata: Metadata = { title: nav.library.label, description: 'الكتب وملفات PDF.' }

export default async function LibraryPage() {
  await requireStudent()
  const [categories, files] = await Promise.all([getCategories(), getFiles()])
  const strata = categories
    .map((category) => ({ category, files: files.filter((f) => f.category.slug === category.slug) }))
    .filter((stratum) => stratum.files.length)

  return (
    <div className="page-width py-6 lg:py-10">
      <Reveal>
        <section className="relative overflow-hidden rounded-[24px] bg-[#240a0f] p-6 text-white shadow-float sm:p-8">
          <img
            src={assetPath('/brand/library-banner.jpg')}
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 size-full object-cover opacity-45"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#3a0d16]/95 via-[#3a0d16]/75 to-[#1d070b]/55"
          />
          <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="flex items-start gap-3.5">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-carmine">
                <BookOpen aria-hidden size={23} strokeWidth={2} />
              </span>
              <div>
                <p className="text-xs font-bold text-white/80">٠٣ — المراجع</p>
                <h1 className="type-page mt-0.5 text-white">{nav.library.label}</h1>
                <p className="mt-1 text-sm text-white/80">كتب ومذكرات PDF مصنفة في مكان واحد للقراءة والتحميل.</p>
              </div>
            </div>
            <span className="w-fit rounded-full border border-white/25 bg-black/30 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
              {files.length} ملف
            </span>
          </div>
        </section>
      </Reveal>

      <Reveal className="bio-card mt-6 p-3 sm:p-5" delay={60}>
        <div className="plate-surface rounded-2xl bg-glass p-2 sm:p-3">
          <LeafStrip labelled />
        </div>
        <ol aria-hidden className="type-label flex flex-wrap gap-x-4 gap-y-1 px-2 pt-3 md:hidden">
          {plates['leaf-section'].structures.map((s) => (
            <li key={s.id} className="flex items-center">
              <PointerNumber order={s.order} state="labelled" />
              {s.name}
            </li>
          ))}
        </ol>
      </Reveal>

      <div className="mt-8 flex flex-col gap-10">
        {strata.map(({ category, files: shelf }, i) => (
          <Reveal key={category.slug} delay={i * 60}>
            <section aria-labelledby={category.slug}>
              <div className="mb-4 flex items-baseline justify-between border-b-2 border-ink pb-2">
                <h2 id={category.slug} className="type-section text-ink">
                  <Mixed>{category.name}</Mixed>
                </h2>
                <span className="text-xs font-bold text-ink-soft">{shelf.length} ملف</span>
              </div>
              <ul className={cn('grid gap-4', shelf.length > 1 && 'md:grid-cols-2')}>
                {shelf.map((file) => (
                  <li key={file.slug}>
                    <FileRow file={file} />
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}

        {!strata.length && (
          <div className="bio-card p-6">
            <EmptyList>لا توجد ملفات هنا بعد.</EmptyList>
          </div>
        )}
      </div>
    </div>
  )
}
