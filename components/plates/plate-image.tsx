import Image from 'next/image'
import { assetPath } from '@/lib/asset'
import { plates } from '@/lib/data/plates'
import type { PlateId, Rect } from '@/lib/types'
import { cn } from '@/lib/utils'

/** Shows a whole plate, or the part of it inside `view`. One cached file serves every crop. */
export function PlateImage({
  plate,
  view,
  alt = '',
  contour = false,
  preload = false,
  className,
}: {
  plate: PlateId
  view?: Rect
  alt?: string
  contour?: boolean
  preload?: boolean
  className?: string
}) {
  const [px, py, pw, ph] = plates[plate].viewBox
  const [x, y, w, h] = view ?? plates[plate].viewBox
  return (
    <div dir="ltr" className={cn('relative w-full', view && 'overflow-hidden', className)} style={{ aspectRatio: `${w} / ${h}` }}>
      <Image
        src={assetPath(`/plates/${plate}${contour ? '-contour' : ''}.svg`)}
        alt={alt}
        width={pw}
        height={ph}
        unoptimized
        preload={preload}
        fetchPriority={preload ? 'high' : undefined}
        draggable={false}
        className="absolute h-auto max-w-none"
        style={{ width: `${(pw / w) * 100}%`, left: `${((px - x) / w) * 100}%`, top: `${((py - y) / h) * 100}%` }}
      />
    </div>
  )
}
