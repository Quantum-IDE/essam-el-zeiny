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
    <div className="page-width py-6 lg:py-10">
      <Reveal>
        <section className="overflow-hidden rounded-[24px] border border-[#a3e635]/20 bg-[#091714] text-white shadow-float lg:grid lg:grid-cols-12 lg:items-center">
          <div className="order-2 p-6 sm:p-8 lg:order-1 lg:col-span-6 lg:p-10">
            <span className="inline-block rounded-full bg-carmine px-3.5 py-1 text-xs font-bold text-white">
              {upcomingLabel}
            </span>
            <h1 className="type-page mt-4 text-white">{nav.immune.label}</h1>
            <p className="mt-3 max-w-[32em] text-sm leading-relaxed text-white/80 sm:text-base">
              النموذج ثلاثي الأبعاد للجهاز المناعي قيد الإعداد لعرض الأجسام المضادة (IgG) والخلايا الليمفاوية بتفاصيل تفاعلية كاملة مع شرح الأستاذ عصام الزيني.
            </p>
          </div>
          <div className="relative order-1 aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9] lg:order-2 lg:col-span-6 lg:aspect-auto lg:h-full lg:min-h-[300px]">
            <img
              src={assetPath('/brand/teacher-immune.jpg')}
              alt="الأستاذ عصام الزيني أمام نموذج الأجسام المضادة والخلايا المناعية"
              className="size-full object-cover object-[28%_18%]"
            />
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091714] via-[#091714]/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#091714]" />
          </div>
        </section>
      </Reveal>

      <Reveal className="mt-6" delay={80}>
        <div className="plate-surface overflow-hidden rounded-[24px] border border-line bg-lit p-4 shadow-float sm:p-6">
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
  )
}
