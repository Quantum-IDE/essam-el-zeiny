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
        'group inline-flex min-h-11 items-center gap-2.5 font-display text-[19px] leading-none font-bold tracking-tight transition-opacity hover:opacity-85 md:text-[22px]',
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
      <span className="flex flex-col">
        <span className="whitespace-nowrap">{siteName}</span>
        <span className={cn('hidden text-[10.5px] font-medium sm:block', dark ? 'text-on-ink-soft' : 'text-ink-soft')}>
          أحياء · ثالث ثانوي
        </span>
      </span>
    </Link>
  )
}
