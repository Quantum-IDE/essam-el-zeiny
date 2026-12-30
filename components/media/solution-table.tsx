'use client'

import { ArrowDown, ArrowUp, ArrowUpDown, Search, X } from 'lucide-react'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { Mixed } from '@/components/text'
import { videoHref } from '@/lib/copy'
import { formatClock } from '@/lib/format'
import { matches } from '@/lib/search'
import type { Unit, Video } from '@/lib/types'
import { cn } from '@/lib/utils'
import { RelatedMenu } from './related-menu'
import { StatusMark } from './status-mark'

const columns = [
  { key: 'title', label: 'الحل' },
  { key: 'unit', label: 'الوحدة' },
  { key: 'duration', label: 'المدة' },
  { key: 'status', label: 'الحالة' },
] as const

type SortKey = (typeof columns)[number]['key']

const rank = { 'not-started': 0, watching: 1, done: 2 }
const compare: Record<SortKey, (a: Video, b: Video) => number> = {
  title: (a, b) => a.title.localeCompare(b.title, 'ar'),
  unit: (a, b) => a.unit.slug.localeCompare(b.unit.slug) || a.order - b.order,
  duration: (a, b) => a.durationSeconds - b.durationSeconds,
  status: (a, b) => rank[a.status] - rank[b.status],
}

export function SolutionTable({
  videos,
  units = [],
}: {
  videos: Video[]
  units?: Unit[]
  params?: { q: string; unit: string; sort: string; dir: string }
}) {
  const [query, setQuery] = useState('')
  const [selectedUnit, setSelectedUnit] = useState('')
  const [sort, setSort] = useState<SortKey | ''>('')
  const [descending, setDescending] = useState(false)

  const toggleSort = (key: SortKey) => {
    if (sort === key) {
      setDescending((prev) => !prev)
    } else {
      setSort(key)
      setDescending(false)
    }
  }

  const rows = useMemo(() => {
    const filtered = videos.filter(
      (v) =>
        (!selectedUnit || v.unit.slug === selectedUnit) &&
        matches(`${v.title} ${v.unit.name} ${v.unit.grade.name}`, query),
    )
    if (!sort) return filtered
    return [...filtered].sort((a, b) => compare[sort](a, b) * (descending ? -1 : 1))
  }, [videos, query, selectedUnit, sort, descending])

  const unitList = useMemo(() => {
    if (units.length) return units
    const seen = new Map<string, Unit>()
    for (const v of videos) {
      if (!seen.has(v.unit.slug)) seen.set(v.unit.slug, v.unit)
    }
    return [...seen.values()]
  }, [units, videos])

  return (
    <div className="flex flex-col gap-4">
      {/* Instant Search + Unit Filter Pills + Mobile Sort */}
      <div className="flex flex-col gap-3 px-2 pt-2 sm:px-0 sm:pt-0">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label className="relative block w-full sm:max-w-80">
            <span className="sr-only">ابحث عن حل</span>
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
              placeholder="ابحث باسم الحل..."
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

          {/* Compact mobile sort bar */}
          <div className="flex items-center gap-2 md:hidden">
            <ArrowUpDown aria-hidden size={15} className="shrink-0 text-ink-soft" />
            <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
              {columns.map(({ key, label }) => {
                const active = sort === key
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleSort(key)}
                    className={cn(
                      'inline-flex shrink-0 items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold transition-colors',
                      active
                        ? 'border-surface-dark bg-surface-dark text-white'
                        : 'border-line bg-lit text-ink-soft',
                    )}
                  >
                    {label}
                    {active && (descending ? <ArrowDown aria-hidden size={12} /> : <ArrowUp aria-hidden size={12} />)}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {unitList.length > 1 && (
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
                'pressable shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors',
                !selectedUnit
                  ? 'border-surface-dark bg-surface-dark text-white'
                  : 'border-line bg-lit text-ink-soft hover:border-ink hover:text-ink',
              )}
            >
              الكل ({videos.length})
            </button>
            {unitList.map((unit) => {
              const active = selectedUnit === unit.slug
              const count = videos.filter((v) => v.unit.slug === unit.slug).length
              return (
                <button
                  key={unit.slug}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedUnit(active ? '' : unit.slug)}
                  className={cn(
                    'pressable shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap',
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
        )}
      </div>

      {!rows.length ? (
        <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
          <p className="text-base font-bold text-ink">لا توجد حلول مطابقة لبحثك.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setSelectedUnit('')
            }}
            className="pressable rounded-full border border-line bg-glass px-5 py-2 text-xs font-bold text-ink hover:border-ink"
          >
            إظهار كل الحلول
          </button>
        </div>
      ) : (
        <>
          <div className="hidden overflow-x-auto bg-lit md:block">
            <table className="w-full border-collapse text-start">
              <caption className="sr-only">فيديوهات الحل. يمكن ترتيب الجدول من رؤوس الأعمدة.</caption>
              <thead>
                <tr className="border-b-2 border-ink">
                  {columns.map(({ key, label }) => {
                    const Arrow = descending ? ArrowDown : ArrowUp
                    const active = sort === key
                    return (
                      <th
                        key={key}
                        scope="col"
                        aria-sort={active ? (descending ? 'descending' : 'ascending') : 'none'}
                        className="text-start"
                      >
                        <button
                          type="button"
                          onClick={() => toggleSort(key)}
                          className="flex h-12 items-center gap-1.5 px-4 text-xs font-bold text-ink hover:underline"
                        >
                          {label}
                          {active && <Arrow aria-hidden size={14} strokeWidth={2} className="text-carmine" />}
                        </button>
                      </th>
                    )
                  })}
                  <th scope="col" className="w-14"><span className="sr-only">خيارات</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-b border-line">
                {rows.map((video) => (
                  <tr key={video.slug} className="relative transition-colors hover:bg-ground-deep/50">
                    <th scope="row" className="px-4 py-3.5 text-start font-bold text-ink">
                      <Link href={videoHref(video)} className="after:absolute after:inset-0 hover:underline">
                        <Mixed>{video.title}</Mixed>
                      </Link>
                    </th>
                    <td className="px-4 py-3.5 text-sm text-ink-soft whitespace-nowrap">{video.unit.name}</td>
                    <td className="px-4 py-3.5 text-sm text-ink-soft tabular-nums">
                      <bdi>{formatClock(video.durationSeconds)}</bdi>
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusMark status={video.status} />
                    </td>
                    <td className="px-2">
                      {video.relatedSlug && <RelatedMenu href={videoHref({ kind: 'explain', slug: video.relatedSlug })} title={video.title} />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="divide-y divide-line border-y border-line bg-lit md:hidden">
            {rows.map((video) => (
              <li key={video.slug} className="relative flex items-center gap-3 px-3.5 py-4">
                <div className="min-w-0 flex-1">
                  <Link href={videoHref(video)} className="block font-bold leading-snug text-ink after:absolute after:inset-0">
                    <Mixed>{video.title}</Mixed>
                  </Link>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-soft">
                    <span>{video.unit.name}</span>
                    <bdi className="tabular-nums">{formatClock(video.durationSeconds)}</bdi>
                    <StatusMark status={video.status} />
                  </div>
                </div>
                {video.relatedSlug && <RelatedMenu href={videoHref({ kind: 'explain', slug: video.relatedSlug })} title={video.title} />}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
