'use client'

import { Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { PlateFigure } from '@/components/pointer/plate-figure'
import { formatCount } from '@/lib/format'
import { matches } from '@/lib/search'
import type { Unit, Video } from '@/lib/types'
import { cn } from '@/lib/utils'
import { LessonRow } from './lesson-row'

export function LessonList({ units, videos }: { units: Unit[]; videos: Video[] }) {
  const defaultCurrent =
    videos.find((v) => v.status === 'watching') ??
    videos.find((v) => v.status === 'not-started') ??
    videos[0]
  const [pointed, setPointed] = useState(defaultCurrent)
  const [query, setQuery] = useState('')
  const [selectedUnit, setSelectedUnit] = useState('')

  const filtered = useMemo(
    () =>
      videos.filter(
        (v) =>
          (!selectedUnit || v.unit.slug === selectedUnit) &&
          matches(`${v.title} ${v.unit.name} ${v.unit.grade.name}`, query),
      ),
    [videos, query, selectedUnit],
  )

  const shown = filtered.find((v) => v.slug === pointed?.slug) ?? filtered[0] ?? defaultCurrent

  return (
    <div className="flex flex-col gap-6">
      {/* Instant Search + Swipeable Unit Filter Pills */}
      <div className="bio-card flex flex-col gap-3.5 p-4 sm:p-5">
        <label className="relative block w-full md:max-w-96">
          <span className="sr-only">ابحث عن درس</span>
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
            placeholder="ابحث باسم الدرس أو الوحدة..."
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
          aria-label="تصفية حسب الوحدة"
          className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-0.5"
        >
          <button
            type="button"
            aria-pressed={!selectedUnit}
            onClick={() => setSelectedUnit('')}
            className={cn(
              'pressable shrink-0 rounded-full border px-4 py-1.5 text-xs font-bold transition-colors',
              !selectedUnit
                ? 'border-surface-dark bg-surface-dark text-white'
                : 'border-line bg-lit text-ink-soft hover:border-ink hover:text-ink',
            )}
          >
            الكل ({videos.length})
          </button>
          {units.map((unit) => {
            const active = selectedUnit === unit.slug
            const count = videos.filter((v) => v.unit.slug === unit.slug).length
            return (
              <button
                key={unit.slug}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedUnit(active ? '' : unit.slug)}
                className={cn(
                  'pressable shrink-0 rounded-full border px-4 py-1.5 text-xs font-bold transition-colors whitespace-nowrap',
                  active
                    ? 'border-carmine bg-carmine text-white'
                    : 'border-line bg-lit text-ink-soft hover:border-ink hover:text-ink',
                )}
              >
                {unit.name} ({count})
              </button>
            )
          })}
        </div>
      </div>

      {/* Lessons first on mobile, side-by-side preview diagram on desktop */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-9 lg:col-span-8">
          {filtered.length ? (
            units.map((unit) => {
              const lessons = filtered.filter((v) => v.unit.slug === unit.slug)
              if (!lessons.length) return null
              return (
                <section key={unit.slug} aria-labelledby={unit.slug}>
                  <div className="mb-3.5 flex items-center justify-between gap-3">
                    <h2 id={unit.slug} className="type-section text-ink">
                      {unit.name}
                    </h2>
                    <span className="shrink-0 rounded-full bg-ground-deep px-3 py-1 text-xs font-bold text-ink-soft">
                      {formatCount(lessons.length, 'lesson')}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-2.5 sm:gap-3">
                    {lessons.map((video) => (
                      <li key={video.slug}>
                        <LessonRow video={video} onPoint={() => setPointed(video)} />
                      </li>
                    ))}
                  </ul>
                </section>
              )
            })
          ) : (
            <div className="bio-card flex flex-col items-center justify-center gap-3 p-8 text-center">
              <p className="text-base font-bold text-ink">لا توجد دروس مطابقة لبحثك.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setSelectedUnit('')
                }}
                className="pressable rounded-full border border-line bg-glass px-5 py-2 text-xs font-bold text-ink hover:border-ink"
              >
                إظهار كل الدروس
              </button>
            </div>
          )}
        </div>

        {shown && (
          <div className="lg:col-span-4">
            <div className="bio-card p-4 sm:p-5 lg:sticky lg:top-8">
              <div className="mb-3 flex items-center justify-between gap-2 border-b border-line/70 pb-2.5 text-xs font-bold">
                <span className="shrink-0 text-ink">الرسم المرتبط</span>
                <span className="truncate rounded-full bg-glass px-2.5 py-0.5 text-ink-soft">{shown.unit.name}</span>
              </div>
              <div className="plate-surface rounded-xl bg-glass/70 p-2">
                <PlateFigure
                  key={shown.slug}
                  plate={shown.crop.plate}
                  view={shown.crop.view}
                  pointers={shown.crop.structures.map((s) => ({ ...s, state: 'labelled' as const }))}
                  layout="key"
                  className="appear-fast mx-auto w-full max-w-[320px] lg:max-w-none"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
