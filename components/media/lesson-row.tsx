import { ArrowLeft, Clock3 } from 'lucide-react'
import Link from 'next/link'
import { Mixed } from '@/components/text'
import { videoHref } from '@/lib/copy'
import { formatClock, formatNumber } from '@/lib/format'
import type { Video } from '@/lib/types'
import { StatusMark } from './status-mark'

export function LessonRow({ video, lead, onPoint }: { video: Video; lead?: string; onPoint?: () => void }) {
  return (
    <Link
      href={videoHref(video)}
      onMouseEnter={onPoint}
      onFocus={onPoint}
      className="bio-card group flex min-h-[76px] items-center gap-3 px-3.5 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover sm:gap-4 sm:px-5 sm:py-4"
    >
      <span
        className={
          lead
            ? 'inline-flex h-10 shrink-0 items-center justify-center rounded-xl bg-glass px-3 text-xs font-bold text-ink whitespace-nowrap transition-colors group-hover:bg-surface-dark group-hover:text-white'
            : 'grid size-11 shrink-0 place-items-center rounded-xl bg-glass font-display text-base font-bold text-ink tabular-nums transition-colors group-hover:bg-surface-dark group-hover:text-white md:w-13'
        }
      >
        {lead ?? formatNumber(video.order)}
      </span>

      <span className="min-w-0 flex-1">
        <span className="type-item block text-ink">
          <Mixed>{video.title}</Mixed>
        </span>
        {lead && (
          <span className="mt-0.5 block truncate text-xs text-ink-soft">
            <Mixed>{video.unit.name}</Mixed>
          </span>
        )}
      </span>

      <span className="flex shrink-0 flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-4">
        <bdi className="inline-flex items-center gap-1 rounded-full bg-glass px-2.5 py-1 text-xs font-medium text-ink-soft tabular-nums">
          <Clock3 aria-hidden size={13} strokeWidth={1.85} />
          {formatClock(video.durationSeconds)}
        </bdi>
        <StatusMark status={video.status} />
        <ArrowLeft aria-hidden size={16} className="hidden text-ink-soft transition-transform group-hover:-translate-x-1 group-hover:text-ink sm:block" />
      </span>
    </Link>
  )
}
