import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Reveal } from '@/components/motion/reveal'
import { Mixed } from '@/components/text'
import { nav } from '@/lib/copy'
import { getFollowingVideo, getRelatedVideo, getVideo } from '@/lib/data'
import { formatClock } from '@/lib/format'
import { requireStudent } from '@/lib/session'
import type { VideoKind } from '@/lib/types'
import { LessonRow } from './lesson-row'
import { StatusMark } from './status-mark'
import { VideoPlayer } from './video-player'

const wording = {
  explain: { back: 'كل الشرح', next: 'الدرس التالي', related: 'حل هذا الدرس' },
  solve: { back: 'كل الحلول', next: 'الحل التالي', related: 'شرح هذا الحل' },
}

export async function WatchPage({ kind, slug }: { kind: VideoKind; slug: string }) {
  const student = await requireStudent()
  const video = await getVideo(student.id, kind, slug)
  if (!video) notFound()
  const [related, following] = await Promise.all([getRelatedVideo(student.id, video), getFollowingVideo(student.id, video)])
  const words = wording[kind]

  return (
    <>
      {/* On phones this wrapper disappears so the player can stay sticky down the whole page. */}
      <div className="ground-ink contents lg:block">
        <div className="contents lg:page-width lg:grid lg:grid-cols-12 lg:gap-x-6 lg:py-8">
          <div className="ground-ink z-20 lg:order-2 lg:col-span-9 portrait:sticky portrait:top-16 portrait:lg:static">
            <VideoPlayer key={video.slug} video={video} />
          </div>
          <div className="ground-ink flex flex-col px-5 py-6 md:px-10 lg:order-1 lg:col-span-3 lg:p-0">
            <Link href={nav[kind].href} className="type-ui -mt-2 flex min-h-11 items-center gap-2 self-start text-on-ink-soft hover:text-white hover:underline">
              <ArrowRight aria-hidden size={20} strokeWidth={1.75} />
              {words.back}
            </Link>
            <h1 className="type-section mt-2"><Mixed>{video.title}</Mixed></h1>
            <p className="mt-1 text-on-ink-soft">{video.unit.name}</p>
            <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1">
              <StatusMark status={video.status} />
              {video.status === 'watching' && (
                <span className="type-small">توقفت عند <bdi>{formatClock(video.progressSeconds)}</bdi> من <bdi>{formatClock(video.durationSeconds)}</bdi></span>
              )}
            </p>
            <p className="type-small mt-4 text-on-ink-soft">النقاط تُحتسب من مشاهدة الفيديو</p>
          </div>
        </div>
      </div>
      <Reveal className="page-width py-8 lg:py-12">
        {following && (
          <section aria-labelledby="following">
            <h2 id="following" className="type-section flex items-center gap-3">
              <span aria-hidden className="h-8 w-1.5 shrink-0 bg-carmine" />
              {words.next}
            </h2>
            <div className="mt-4">
              <LessonRow video={following} lead={nav[kind].label} />
            </div>
          </section>
        )}
        {related && (
          <section aria-labelledby="related" className="mt-10">
            <h2 id="related" className="type-section flex items-center gap-3">
              <span aria-hidden className="h-8 w-1.5 shrink-0 bg-ink" />
              {words.related}
            </h2>
            <div className="mt-4">
              <LessonRow video={related} lead={nav[related.kind].label} />
            </div>
          </section>
        )}
      </Reveal>
    </>
  )
}
