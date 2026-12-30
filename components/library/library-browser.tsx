'use client'

import { Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { FileRow } from '@/components/library/file-row'
import { Mixed } from '@/components/text'
import { matches } from '@/lib/search'
import type { Category, LibraryFile } from '@/lib/types'
import { cn } from '@/lib/utils'

export function LibraryBrowser({ categories, files }: { categories: Category[]; files: LibraryFile[] }) {
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  const filtered = useMemo(
    () =>
      files.filter(
        (f) =>
          (!selectedCategory || f.category.slug === selectedCategory) &&
          matches(`${f.title} ${f.category.name}`, query),
      ),
    [files, query, selectedCategory],
  )

  const strata = useMemo(
    () =>
      categories
        .map((category) => ({
          category,
          files: filtered.filter((f) => f.category.slug === category.slug),
        }))
        .filter((s) => s.files.length),
    [categories, filtered],
  )

  return (
    <div className="flex flex-col gap-6">
      <div className="bio-card flex flex-col gap-3.5 p-4 sm:p-5">
        <label className="relative block w-full md:max-w-96">
          <span className="sr-only">ابحث باسم الملف</span>
          <Search
            aria-hidden
            size={17}
            strokeWidth={1.85}
            className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-ink-soft"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث باسم الكتاب أو المذكرة..."
            className="type-ui h-11 w-full rounded-xl border border-line bg-glass/60 ps-10 pe-10 outline-none transition-colors placeholder:text-ink-muted hover:border-ink/60 focus:border-surface-dark focus:bg-lit"
          />
          {query && (
            <button
              type="button"
              aria-label="مسح البحث"
              onClick={() => setQuery('')}
              className="absolute end-1.5 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-ink-soft hover:bg-ground-deep hover:text-ink"
            >
              <X aria-hidden size={15} />
            </button>
          )}
        </label>

        <div
          role="group"
          aria-label="تصفية حسب التصنيف"
          className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-0.5"
        >
          <button
            type="button"
            aria-pressed={!selectedCategory}
            onClick={() => setSelectedCategory('')}
            className={cn(
              'pressable shrink-0 rounded-full border px-4 py-1.5 text-xs font-bold transition-colors',
              !selectedCategory
                ? 'border-surface-dark bg-surface-dark text-white'
                : 'border-line bg-lit text-ink-soft hover:border-ink hover:text-ink',
            )}
          >
            الكل ({files.length})
          </button>
          {categories.map((cat) => {
            const active = selectedCategory === cat.slug
            const count = files.filter((f) => f.category.slug === cat.slug).length
            return (
              <button
                key={cat.slug}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(active ? '' : cat.slug)}
                className={cn(
                  'pressable shrink-0 rounded-full border px-4 py-1.5 text-xs font-bold transition-colors whitespace-nowrap',
                  active
                    ? 'border-carmine bg-carmine text-white'
                    : 'border-line bg-lit text-ink-soft hover:border-ink hover:text-ink',
                )}
              >
                {cat.name} ({count})
              </button>
            )
          })}
        </div>
      </div>

      {strata.length ? (
        <div className="flex flex-col gap-9">
          {strata.map(({ category, files: shelf }) => (
            <section key={category.slug} aria-labelledby={category.slug}>
              <div className="mb-4 flex items-baseline justify-between border-b-2 border-ink pb-2">
                <h2 id={category.slug} className="type-section text-ink">
                  <Mixed>{category.name}</Mixed>
                </h2>
                <span className="text-xs font-bold text-ink-soft">{shelf.length} ملف</span>
              </div>
              <ul className={cn('grid gap-3.5 sm:gap-4', shelf.length > 1 && 'md:grid-cols-2')}>
                {shelf.map((file) => (
                  <li key={file.slug}>
                    <FileRow file={file} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <div className="bio-card flex flex-col items-center justify-center gap-3 p-8 text-center">
          <p className="text-base font-bold text-ink">لا توجد ملفات مطابقة لبحثك.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setSelectedCategory('')
            }}
            className="pressable rounded-full border border-line bg-glass px-5 py-2 text-xs font-bold text-ink hover:border-ink"
          >
            إظهار كل الملفات
          </button>
        </div>
      )}
    </div>
  )
}
