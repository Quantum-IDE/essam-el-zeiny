import { PlateImage } from '@/components/plates/plate-image'

export default function Loading() {
  return (
    <div role="status" className="appear-late mx-auto max-w-[880px] px-9 py-8">
      <span className="sr-only">جارٍ التحميل…</span>
      <PlateImage plate="animal-cell" contour />
    </div>
  )
}
