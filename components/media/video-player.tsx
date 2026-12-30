'use client'

import { Play } from 'lucide-react'
import { useRef, useState } from 'react'
import { PlateFigure } from '@/components/pointer/plate-figure'
import { MessagePointer } from '@/components/pointer/pointer-parts'
import { Button } from '@/components/ui/button'
import { retryLabel } from '@/lib/copy'
import type { Video } from '@/lib/types'

/** Native controls keep the media timeline left to right. Progress is not saved in this demo. */
export function VideoPlayer({ video }: { video: Video }) {
  const element = useRef<HTMLVideoElement>(null)
  const [failed, setFailed] = useState(false)

  if (!video.source) {
    return (
      <div className="relative mx-auto w-full max-w-[820px]">
        <PlateFigure
          plate={video.crop.plate}
          view={video.crop.view}
          pointers={video.crop.structures.map((s) => ({ ...s, state: video.kind === 'explain' ? 'labelled' : 'silent' }))}
          layout="key"
          hideKey={video.kind === 'solve'}
          keyClassName="px-1 pb-4"
          preload
        />
        <div className="absolute bottom-0 left-0 flex items-center gap-3 bg-ink p-2 ps-4 text-lit md:p-3 md:ps-5">
          <p className="type-ui">سيُضاف الفيديو هنا</p>
          <button type="button" disabled aria-label="تشغيل" className="grid size-11 cursor-not-allowed place-items-center rounded-control border border-on-ink-soft text-on-ink-soft">
            <Play aria-hidden size={20} strokeWidth={1.75} />
          </button>
        </div>
      </div>
    )
  }

  if (failed) {
    return (
      <div className="ground-lit grid aspect-video place-items-center p-5" role="alert">
        <MessagePointer state="error">
          <p className="text-carmine">تعذّر تشغيل الفيديو. تحقق من الاتصال.</p>
          <Button className="mt-4" onClick={() => setFailed(false)}>{retryLabel}</Button>
        </MessagePointer>
      </div>
    )
  }

  return (
    <video
      ref={element}
      dir="ltr"
      className="mx-auto block aspect-video w-full max-w-[980px] bg-ink"
      src={video.source}
      controls
      playsInline
      preload="metadata"
      aria-label={video.title}
      onError={() => setFailed(true)}
      onLoadedMetadata={() => {
        const player = element.current
        if (player && video.status === 'watching' && video.progressSeconds < player.duration) player.currentTime = video.progressSeconds
      }}
    >
      {video.captions && <track kind="captions" srcLang="ar" label="العربية" src={video.captions} default />}
    </video>
  )
}
