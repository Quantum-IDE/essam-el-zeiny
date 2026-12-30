import Image from 'next/image'
import Link from 'next/link'
import { assetPath } from '@/lib/asset'
import { siteName } from '@/lib/copy'
import { cn } from '@/lib/utils'

export function Wordmark({ href, className, dark }: { href: string; className?: string; dark?: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex min-h-11 items-center gap-2.5 font-display text-[17px] font-bold transition-opacity hover:opacity-85 sm:text-[19px] md:text-[21px]',
        dark ? 'text-white' : 'text-ink',
        className,
      )}
      aria-label={`منصة ${siteName}`}
    >
      <Image
        src={assetPath('/brand/logo-emblem.png')}
        alt=""
        width={38}
        height={38}
        unoptimized
        className="size-9 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 md:size-10"
      />
      <span className="flex flex-col justify-center gap-1 py-0.5">
        <span className="leading-[1.3] whitespace-nowrap">{siteName}</span>
        <span className={cn('hidden font-sans text-[10.5px] leading-[1.35] font-medium whitespace-nowrap sm:block', dark ? 'text-on-ink-soft' : 'text-ink-soft')}>
          أحياء · ثالث ثانوي
        </span>
      </span>
    </Link>
  )
}
