import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Mixed } from '@/components/text'
import { formatCount, formatSize } from '@/lib/format'
import type { LibraryFile } from '@/lib/types'
import { cn } from '@/lib/utils'

const covers: Record<LibraryFile['cover'], string> = {
  carmine: 'bg-carmine text-lit',
  ink: 'bg-surface-dark text-lit',
  line: 'bg-ink-soft text-lit',
  lit: 'border border-line bg-glass text-ink',
}

export function FileRow({ file }: { file: LibraryFile }) {
  return (
    <Link
      href={`/library/${file.slug}`}
      className="bio-card group flex items-center gap-5 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover md:p-5"
    >
      <span
        aria-hidden
        className={cn(
          'flex h-26 w-[76px] shrink-0 flex-col justify-between overflow-hidden rounded-xl p-2.5 text-[11.5px] leading-[1.35] font-bold shadow-card transition-transform duration-200 group-hover:-rotate-1 group-hover:scale-105',
          covers[file.cover],
        )}
      >
        <span className="line-clamp-3"><Mixed>{file.title}</Mixed></span>
        <span className="text-[10px] opacity-80">PDF</span>
      </span>

      <span className="min-w-0 flex-1">
        <span className="type-item block text-ink">
          <Mixed>{file.title}</Mixed>
        </span>
        <span className="mt-2 flex flex-wrap items-center gap-2 text-xs text-ink-soft">
          <span className="rounded-full bg-glass px-2.5 py-0.5">{formatCount(file.pages, 'page')}</span>
          <span className="rounded-full bg-glass px-2.5 py-0.5">{formatSize(file.sizeBytes)}</span>
          <bdi lang="en" className="rounded-full bg-carmine-soft px-2.5 py-0.5 font-bold text-carmine">PDF</bdi>
        </span>
      </span>

      <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-glass text-ink transition-colors group-hover:bg-surface-dark group-hover:text-lit">
        <ArrowLeft size={16} strokeWidth={1.85} />
      </span>
    </Link>
  )
}
