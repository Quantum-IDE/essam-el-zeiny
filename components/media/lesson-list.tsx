'use client'

import { useState } from 'react'
import { PlateFigure } from '@/components/pointer/plate-figure'
import { formatCount } from '@/lib/format'
import type { Unit, Video } from '@/lib/types'
import { LessonRow } from './lesson-row'

export function LessonList({ units, videos }: { units: Unit[]; videos: Video[] }) {
  const current = videos.find((v) => v.status === 'watching') ?? videos.find((v) => v.status === 'not-started') ?? videos[0]
  const [pointed, setPointed] = useState(current)
  const shown = videos.find((v) => v.slug === pointed.slug) ?? current

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:order-2 lg:col-span-4">
        <div className="bio-card p-5 lg:sticky lg:top-8">
          <div className="mb-3 flex items-center justify-between border-b border-line/70 pb-2.5 text-xs font-bold">
            <span className="text-ink">الرسم المرتبط</span>
            <span className="truncate rounded-full bg-glass px-2.5 py-0.5 text-ink-soft">{shown.unit.name}</span>
          </div>
          <div className="rounded-xl bg-glass/70 p-2">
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

      <div className="flex flex-col gap-10 lg:order-1 lg:col-span-8">
        {units.map((unit) => {
          const lessons = videos.filter((v) => v.unit.slug === unit.slug)
          if (!lessons.length) return null
          return (
            <section key={unit.slug} aria-labelledby={unit.slug}>
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 id={unit.slug} className="type-section text-ink">
                  {unit.name}
                </h2>
                <span className="rounded-full bg-ground-deep px-3 py-1 text-xs font-bold text-ink-soft">
                  {formatCount(lessons.length, 'lesson')}
                </span>
              </div>
              <ul className="flex flex-col gap-3">
                {lessons.map((video) => (
                  <li key={video.slug}>
                    <LessonRow video={video} onPoint={() => setPointed(video)} />
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}
