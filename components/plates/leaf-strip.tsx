import { PlateFigure } from '@/components/pointer/plate-figure'
import { plates } from '@/lib/data/plates'
import { PlateImage } from './plate-image'

/** The leaf section across the full width, centred and never shorter than 160px or 280px. */
export function LeafStrip({ labelled = false }: { labelled?: boolean }) {
  return (
    <div dir="ltr" className="overflow-x-clip">
      <div className="relative left-1/2 w-[max(100%,978px)] -translate-x-1/2 md:w-[max(100%,1711px)]">
        {labelled ? (
          <PlateFigure
            plate="leaf-section"
            pointers={plates['leaf-section'].structures.map(({ id }) => ({ id, state: 'labelled' }))}
            layout="top"
            hideKey
            preload
          />
        ) : (
          <PlateImage plate="leaf-section" alt={plates['leaf-section'].title} />
        )}
      </div>
    </div>
  )
}
