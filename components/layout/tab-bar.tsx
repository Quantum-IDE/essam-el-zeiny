'use client'

import { BookOpen, CirclePlay, House, ListChecks } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { nav } from '@/lib/copy'
import { cn } from '@/lib/utils'

const tabs = [
  { ...nav.home, Icon: House },
  { ...nav.explain, Icon: CirclePlay },
  { ...nav.solve, Icon: ListChecks },
  { ...nav.library, Icon: BookOpen },
]

export function TabBar() {
  const pathname = usePathname()
  return (
    <nav aria-label="الأقسام" className="tab-bar ground-lit fixed inset-x-0 bottom-0 z-30 border-t border-line pb-[env(safe-area-inset-bottom)] md:hidden">
      <ul className="grid grid-cols-4">
        {tabs.map(({ href, label, Icon }) => {
          const current = pathname.startsWith(href)
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={current ? 'page' : undefined}
                className={cn('type-small relative flex h-16 flex-col items-center justify-center gap-0.5 font-medium', current ? 'font-bold text-ink' : 'text-ink-soft')}
              >
                {current && <span aria-hidden className="absolute top-0 h-[3px] w-10 bg-ink" />}
                <Icon aria-hidden size={20} strokeWidth={current ? 2.25 : 1.75} />
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
