import Image from 'next/image'
import { assetPath } from '@/lib/asset'
import { plates } from '@/lib/data/plates'

const { pore } = plates.stoma.outlines
const layer = 'absolute inset-0 size-full object-cover'

/** The stoma of the login page. It opens once, after a successful login. */
export function StomaDoor({ open }: { open: boolean }) {
  return (
    <div data-open={open} role="img" aria-label="ثغر في ورقة نبات تحيط به خليتان حارستان" className="absolute inset-0">
      <Image src={assetPath('/plates/stoma-epidermis.svg')} alt="" width={1000} height={1000} unoptimized preload className={layer} />
      <Image src={assetPath('/plates/stoma-guards.svg')} alt="" width={1000} height={1000} unoptimized preload className={`${layer} stoma-guards`} />
      <svg aria-hidden viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" className={`${layer} stoma-pore`}>
        <path d={pore} className="fill-ink stroke-ink" strokeWidth="24" vectorEffect="non-scaling-stroke" />
        <path d={pore} className="fill-ink stroke-rose" strokeWidth="16" vectorEffect="non-scaling-stroke" />
        <path d={pore} className="fill-ink stroke-ink" strokeWidth="4" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}
