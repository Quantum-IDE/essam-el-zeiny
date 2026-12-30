import { PlateImage } from '@/components/plates/plate-image'
import type { PlateId, Rect } from '@/lib/types'

/** Still outlines that match the final layout. They appear only after 200ms. */
export function LoadingPage({ plate, view, rows, compact = false }: { plate: PlateId; view?: Rect; rows: number; compact?: boolean }) {
  return (
    <div role="status" className="appear-late page-width py-10">
      <span className="sr-only">جارٍ التحميل…</span>
      <div aria-hidden className={compact ? 'flex flex-col gap-8' : 'grid gap-8 lg:grid-cols-12'}>
        <div className={compact ? 'overflow-hidden md:h-[180px]' : 'lg:order-2 lg:col-span-4'}>
          <PlateImage plate={plate} view={view} contour />
        </div>
        <div className="flex flex-col lg:order-1 lg:col-span-8">
          <div className="mb-8 h-12 w-56 border-b-2 border-line" />
          {Array.from({ length: rows }, (_, i) => (
            <div key={i} className={`flex items-end border-b border-line/40 pb-5 ${compact ? 'h-14' : 'h-[76px]'}`}>
              <div className="w-2/5 border-b-[1.5px] border-line" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
