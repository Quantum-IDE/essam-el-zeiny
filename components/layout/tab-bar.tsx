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
    <nav
      aria-label="الأقسام"
      className="tab-bar fixed inset-x-0 bottom-0 z-30 border-t border-line/80 bg-lit/92 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_28px_-14px_rgba(15,29,26,0.22)] backdrop-blur-xl md:hidden"
    >
      <ul className="grid grid-cols-4 px-1.5 pt-1.5 pb-1">
        {tabs.map(({ href, label, Icon }) => {
          const current = pathname.startsWith(href)
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={current ? 'page' : undefined}
                className={cn(
                  'pressable relative flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[11.5px] leading-tight transition-colors',
                  current ? 'font-bold text-ink' : 'font-medium text-ink-soft hover:text-ink',
                )}
              >
                <span
                  className={cn(
                    'grid h-7 w-12 place-items-center rounded-full transition-all duration-200',
                    current ? 'bg-carmine-soft text-carmine' : 'bg-transparent',
                  )}
                >
                  <Icon aria-hidden size={19} strokeWidth={current ? 2.3 : 1.8} />
                </span>
                <span className="truncate max-w-full">{label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
