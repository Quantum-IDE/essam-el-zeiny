import { BookOpen } from 'lucide-react'
import type { Metadata } from 'next'
import { SectionBanner } from '@/components/layout/section-banner'
import { LibraryBrowser } from '@/components/library/library-browser'
import { Reveal } from '@/components/motion/reveal'
import { LeafStrip } from '@/components/plates/leaf-strip'
import { PointerNumber } from '@/components/pointer/pointer-parts'
import { nav } from '@/lib/copy'
import { getCategories, getFiles } from '@/lib/data'
import { plates } from '@/lib/data/plates'
import { requireStudent } from '@/lib/session'

export const metadata: Metadata = { title: nav.library.label, description: 'الكتب وملفات PDF.' }

export default async function LibraryPage() {
  await requireStudent()
  const [categories, files] = await Promise.all([getCategories(), getFiles()])

  return (
    <div className="page-width py-6 lg:py-10">
      <Reveal>
        <SectionBanner
          image="/brand/teacher-library.jpg"
          alt="الأستاذ عصام الزيني أمام مكتبة الكتب والمراجع"
          tone="carmine"
          imagePosition="object-[30%_16%]"
        >
          <div className="flex items-start gap-3.5">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-carmine">
              <BookOpen aria-hidden size={22} strokeWidth={2} />
            </span>
            <div>
              <p className="text-xs font-bold text-white/80">٠٣ — المراجع</p>
              <h1 className="type-page mt-0.5 text-white">{nav.library.label}</h1>
              <p className="mt-1.5 text-sm leading-relaxed text-white/85">كتب ومذكرات PDF مصنفة في مكان واحد للقراءة والتحميل.</p>
            </div>
          </div>
          <div className="mt-5">
            <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold text-white">
              {files.length} ملف
            </span>
          </div>
        </SectionBanner>
      </Reveal>

      <Reveal className="bio-card mt-5 p-3 sm:p-5" delay={60}>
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

      <Reveal className="mt-6" delay={80}>
        <LibraryBrowser categories={categories} files={files} />
      </Reveal>
    </div>
  )
}
