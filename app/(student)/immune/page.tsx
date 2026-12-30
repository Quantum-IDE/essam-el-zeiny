import type { Metadata } from 'next'
import { Reveal } from '@/components/motion/reveal'
import { ImmuneStage } from '@/components/plates/immune-stage'
import { PlateFigure } from '@/components/pointer/plate-figure'
import { assetPath } from '@/lib/asset'
import { nav, upcomingLabel } from '@/lib/copy'
import { plates } from '@/lib/data/plates'
import { requireStudent } from '@/lib/session'

export const metadata: Metadata = { title: nav.immune.label, description: 'النموذج ثلاثي الأبعاد للجهاز المناعي قيد الإعداد.' }

export default async function ImmunePage() {
  await requireStudent()
  return (
    <div className="bio-hex-bg relative min-h-[calc(100dvh-60px)] overflow-hidden text-white md:flex md:min-h-dvh md:items-center">
      {/* Subtle full-bleed 3D immune backdrop */}
      <img
        src={assetPath('/brand/teacher-immune.jpg')}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full object-cover object-[22%_20%] opacity-55"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#091714]/92 via-[#091714]/68 to-[#091714]/25"
      />

      <div className="page-width relative z-10 grid items-center gap-10 py-14 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <span className="inline-block rounded-full bg-carmine px-3.5 py-1 text-xs font-bold text-white">
            {upcomingLabel}
          </span>
          <h1 className="type-page mt-4 text-white">{nav.immune.label}</h1>
          <p className="mt-4 max-w-[30em] text-base leading-relaxed text-white/80">
            النموذج ثلاثي الأبعاد للجهاز المناعي قيد الإعداد لعرض الأجسام المضادة (`IgG`) والخلايا الليمفاوية بتفاصيل تفاعلية كاملة.
          </p>
        </Reveal>

        <Reveal className="md:col-span-7" delay={80}>
          <div className="plate-surface overflow-hidden rounded-[24px] bg-lit p-4 shadow-float sm:p-6">
            <ImmuneStage
              description="رسم لجسم مضاد وعليه أسماء أجزائه"
              poster={
                <PlateFigure
                  plate="antibody"
                  pointers={plates.antibody.structures.map(({ id }) => ({ id, state: 'labelled' }))}
                  layout="single"
                  reveal
                  preload
                  className="mx-auto w-full max-w-[580px]"
                />
              }
            />
          </div>
        </Reveal>
      </div>
    </div>
  )
}
