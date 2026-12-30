'use client'

import {
  BookOpen,
  CirclePlay,
  Dna,
  Gauge,
  House,
  ListChecks,
  LogOut,
  Menu,
  UserRound,
  X,
  type LucideIcon,
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState, useTransition, type ReactNode } from 'react'
import { endDemoSession } from '@/app/actions'
import { nav } from '@/lib/copy'
import { cn } from '@/lib/utils'
import { StudentMenu } from './student-menu'
import { ThemeToggle } from './theme-toggle'
import { Wordmark } from './wordmark'

type StudentInfo = { name: string; firstName: string; email: string; gradeName: string }

type NavItem = { href: string; label: string; Icon: LucideIcon; badge?: string }

const groups: { title: string; items: NavItem[] }[] = [
  {
    title: 'المحتوى',
    items: [
      { ...nav.home, Icon: House },
      { ...nav.explain, Icon: CirclePlay },
      { ...nav.solve, Icon: ListChecks },
      { ...nav.library, Icon: BookOpen },
    ],
  },
  {
    title: 'استكشف',
    items: [{ ...nav.immune, Icon: Dna, badge: 'قريبًا' }],
  },
  {
    title: 'حسابي',
    items: [
      { ...nav.profile, Icon: UserRound },
      { ...nav.level, Icon: Gauge },
    ],
  },
]

export function StudentShell({ student, children }: { student: StudentInfo; children: ReactNode }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.body.style.overflow = 'hidden'
    addEventListener('keydown', close)
    return () => {
      document.body.style.overflow = ''
      removeEventListener('keydown', close)
    }
  }, [open])

  return (
    <div className="min-h-dvh md:grid md:grid-cols-[232px_minmax(0,1fr)] lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="ground-ink sticky top-0 hidden h-dvh flex-col overflow-y-auto p-5 md:flex">
        <Wordmark href={nav.home.href} dark />
        <SidebarContent student={student} />
      </aside>

      <div className="min-w-0">
        <header className="glass-bar sticky top-0 z-30 flex h-16 items-center gap-3 px-4 md:hidden">
          <button
            type="button"
            aria-label="فتح القائمة"
            onClick={() => setOpen(true)}
            className="pressable grid size-10 shrink-0 place-items-center rounded-xl border border-ink/15 bg-lit text-ink shadow-xs"
          >
            <Menu aria-hidden size={20} strokeWidth={1.85} />
          </button>
          <Wordmark href={nav.home.href} />
          <div className="ms-auto flex items-center gap-2">
            <ThemeToggle />
            <StudentMenu name={student.name} />
          </div>
        </header>
        {children}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="القائمة">
          <button
            type="button"
            aria-label="إغلاق القائمة"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-obsidian/55 backdrop-blur-xs"
          />
          <div className="ground-ink absolute inset-y-0 start-0 flex w-78 max-w-[85vw] flex-col overflow-y-auto p-5 shadow-float">
            <div className="flex items-center justify-between">
              <Wordmark href={nav.home.href} dark />
              <button
                type="button"
                aria-label="إغلاق القائمة"
                onClick={() => setOpen(false)}
                className="pressable grid size-10 shrink-0 place-items-center rounded-xl border border-white/20 text-lit hover:bg-white/10"
              >
                <X aria-hidden size={20} strokeWidth={1.85} />
              </button>
            </div>
            <SidebarContent student={student} onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </div>
  )
}

function SidebarContent({ student, onNavigate }: { student: StudentInfo; onNavigate?: () => void }) {
  const pathname = usePathname()
  const [leaving, startLeaving] = useTransition()

  return (
    <div className="mt-6 flex flex-1 flex-col gap-6">
      {/* Warm solid student chip */}
      <div className="flex items-center gap-3 rounded-2xl bg-white/8 p-3.5 ring-1 ring-white/10">
        <span
          aria-hidden
          className="grid size-10 shrink-0 place-items-center rounded-xl bg-carmine font-display text-base font-bold text-white"
        >
          {student.firstName.charAt(0)}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-bold text-white">{student.name}</span>
          <span className="block truncate text-xs text-white/70">{student.gradeName}</span>
        </span>
      </div>

      <nav aria-label="التنقل الرئيسي" className="flex flex-col gap-5">
        {groups.map(({ title, items }) => (
          <div key={title}>
            <p className="mb-2 px-3 text-[11px] font-semibold text-on-ink-soft/70">{title}</p>
            <ul className="flex flex-col gap-1">
              {items.map(({ href, label, Icon, badge }) => {
                const current = pathname.startsWith(href)
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={onNavigate}
                      aria-current={current ? 'page' : undefined}
                      className={cn(
                        'pressable flex min-h-11 items-center gap-3 rounded-xl px-3 text-[14.5px] transition-colors',
                        current
                          ? 'bg-white font-bold text-[#0f1d1a] shadow-card'
                          : 'font-medium text-white/75 hover:bg-white/10 hover:text-white',
                      )}
                    >
                      <Icon aria-hidden size={18} strokeWidth={current ? 2.15 : 1.75} className="shrink-0" />
                      <span className="truncate">{label}</span>
                      {badge && (
                        <span
                          className={cn(
                            'ms-auto rounded-full px-2 py-0.5 text-[10.5px] font-bold',
                            current ? 'bg-[#f1eee7] text-[#13201d]' : 'bg-white/15 text-white',
                          )}
                        >
                          {badge}
                        </span>
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-1 border-t border-white/12 pt-4">
        <ThemeToggle variant="row" darkSurface />
        <button
          type="button"
          disabled={leaving}
          onClick={() => startLeaving(() => endDemoSession())}
          className="pressable flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-50"
        >
          <LogOut aria-hidden size={17} strokeWidth={1.75} />
          {leaving ? 'جارٍ الخروج…' : 'تسجيل الخروج'}
        </button>
      </div>
    </div>
  )
}
