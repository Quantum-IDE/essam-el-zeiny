import type { ReactNode } from 'react'
import { assetPath } from '@/lib/asset'
import { cn } from '@/lib/utils'

type Tone = 'bio' | 'carmine'

const tones: Record<Tone, { shell: string; fadeDesktop: string; fadeMobile: string; border: string }> = {
  bio: {
    shell: 'bg-[#091714]',
    fadeDesktop: 'lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#091714]',
    fadeMobile: 'bg-gradient-to-t from-[#091714] via-[#091714]/25 to-transparent lg:hidden',
    border: 'border-[#a3e635]/20',
  },
  carmine: {
    shell: 'bg-[#2a0910]',
    fadeDesktop: 'lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#2a0910]',
    fadeMobile: 'bg-gradient-to-t from-[#2a0910] via-[#2a0910]/25 to-transparent lg:hidden',
    border: 'border-white/15',
  },
}

/**
 * Editorial RTL banner that keeps the teacher portrait 100% crisp, uncropped,
 * and completely separated from headline text on mobile, tablet, and desktop.
 */
export function SectionBanner({
  image,
  alt,
  tone = 'bio',
  imagePosition = 'object-[28%_18%]',
  children,
  className,
}: {
  image: string
  alt: string
  tone?: Tone
  imagePosition?: string
  children: ReactNode
  className?: string
}) {
  const palette = tones[tone]

  return (
    <section
      className={cn(
        'relative overflow-hidden rounded-[24px] border text-white shadow-float lg:grid lg:min-h-[260px] lg:grid-cols-12 lg:items-stretch',
        palette.shell,
        palette.border,
        className,
      )}
    >
      {/* Text Column (Right in RTL) */}
      <div className="relative z-10 order-2 flex flex-col justify-center p-5 sm:p-8 lg:order-1 lg:col-span-7 lg:pe-6 lg:ps-10">
        {children}
      </div>

      {/* Crisp Unobscured Teacher Portrait Column (Left in RTL, Top on Mobile) */}
      <div className="relative order-1 aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9] lg:order-2 lg:col-span-5 lg:aspect-auto lg:min-h-full">
        <img
          src={assetPath(image)}
          alt={alt}
          className={cn(
            'size-full object-cover transition-transform duration-500',
            imagePosition,
          )}
        />
        {/* Subtle inner seam blend toward the text side (never dims the face) */}
        <div aria-hidden className={cn('pointer-events-none absolute inset-0', palette.fadeDesktop)} />
        <div aria-hidden className={cn('pointer-events-none absolute inset-0', palette.fadeMobile)} />
      </div>
    </section>
  )
}
