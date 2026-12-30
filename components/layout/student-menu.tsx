'use client'

import { Menu } from '@base-ui/react/menu'
import { ChevronDown, Gauge, LogOut, UserRound } from 'lucide-react'
import Link from 'next/link'
import { useTransition } from 'react'
import { endDemoSession } from '@/app/actions'
import { nav } from '@/lib/copy'

const itemClass =
  'type-ui flex min-h-10 w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 text-sm font-medium outline-none transition-colors data-[highlighted]:bg-glass'

export function StudentMenu({ name }: { name: string }) {
  const [leaving, startLeaving] = useTransition()
  return (
    <Menu.Root>
      <Menu.Trigger
        className="pressable flex min-h-10 min-w-10 items-center justify-center gap-2 rounded-xl border border-line-strong/60 bg-lit px-2.5 text-ink shadow-xs hover:border-ink md:border-0 data-[popup-open]:bg-lit"
        aria-label={`قائمة ${name}`}
      >
        <UserRound aria-hidden size={18} strokeWidth={2} className="md:hidden" />
        <span className="hidden max-w-44 truncate text-sm font-semibold md:block">{name}</span>
        <ChevronDown aria-hidden size={16} strokeWidth={2} className="hidden md:block" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={8} className="z-50">
          <Menu.Popup
            dir="rtl"
            className="float-panel w-60 rounded-2xl border border-line/70 bg-lit/95 p-2 shadow-float backdrop-blur-xl outline-none"
          >
            <Menu.LinkItem className={itemClass} render={<Link href={nav.profile.href} />}>
              <UserRound aria-hidden size={16} className="text-bio-deep" />
              {nav.profile.label}
            </Menu.LinkItem>
            <Menu.LinkItem className={itemClass} render={<Link href={nav.level.href} />}>
              <Gauge aria-hidden size={16} className="text-picric-deep" />
              {nav.level.label}
            </Menu.LinkItem>
            <Menu.LinkItem className={`${itemClass} md:hidden`} render={<Link href={nav.immune.href} />}>
              {nav.immune.label}
            </Menu.LinkItem>
            <div className="my-1.5 border-t border-line/60" />
            <Menu.Item
              className={`${itemClass} text-carmine data-[highlighted]:bg-carmine-soft`}
              disabled={leaving}
              closeOnClick={false}
              onClick={() => startLeaving(() => endDemoSession())}
            >
              <LogOut aria-hidden size={16} />
              {leaving ? 'جارٍ الخروج…' : 'تسجيل الخروج'}
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
