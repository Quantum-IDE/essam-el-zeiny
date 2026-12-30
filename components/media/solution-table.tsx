import { ArrowDown, ArrowUp } from 'lucide-react'
import Link from 'next/link'
import { Mixed } from '@/components/text'
import { videoHref } from '@/lib/copy'
import { formatClock } from '@/lib/format'
import { hrefWith } from '@/lib/search'
import type { Video } from '@/lib/types'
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

export function SolutionTable({ videos, params }: { videos: Video[]; params: { q: string; unit: string; sort: string; dir: string } }) {
  const sort = columns.find((c) => c.key === params.sort)?.key
  const descending = params.dir === 'desc'
  const rows = sort ? [...videos].sort((a, b) => compare[sort](a, b) * (descending ? -1 : 1)) : videos
  const sortHref = (key: SortKey) => hrefWith('/solve', { ...params, sort: key, dir: sort === key && !descending ? 'desc' : '' })

  return (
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
                    <Link
                      href={sortHref(key)}
                      scroll={false}
                      className="flex h-12 items-center gap-1.5 px-4 text-xs font-bold text-ink hover:underline"
                    >
                      {label}
                      {active && <Arrow aria-hidden size={14} strokeWidth={2} className="text-carmine" />}
                    </Link>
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
          <li key={video.slug} className="relative flex items-center gap-3 px-4 py-4">
            <div className="min-w-0 flex-1">
              <Link href={videoHref(video)} className="block font-bold leading-snug text-ink after:absolute after:inset-0">
                <Mixed>{video.title}</Mixed>
              </Link>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-soft">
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
  )
}
