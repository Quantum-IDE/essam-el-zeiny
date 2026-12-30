'use client'

import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

type Theme = 'light' | 'dark'

export function ThemeToggle({
  variant = 'icon',
  darkSurface = false,
  className,
}: {
  variant?: 'icon' | 'row'
  darkSurface?: boolean
  className?: string
}) {
  const [theme, setTheme] = useState<Theme>('light')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme')
    setTheme(current === 'dark' ? 'dark' : 'light')
    setMounted(true)
  }, [])

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Ignore storage errors
    }
  }

  const isDark = mounted ? theme === 'dark' : false
  const label = isDark ? 'الوضع الفاتح' : 'الوضع المظلم'

  if (variant === 'row') {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-label={`التبديل إلى ${label}`}
        className={cn(
          'pressable flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-3 text-sm font-medium transition-colors',
          darkSurface
            ? 'text-on-ink-soft hover:bg-white/8 hover:text-white'
            : 'text-ink-soft hover:bg-ground-deep hover:text-ink',
          className,
        )}
      >
        <span className="flex items-center gap-3">
          {isDark ? <Sun aria-hidden size={18} strokeWidth={1.85} /> : <Moon aria-hidden size={18} strokeWidth={1.85} />}
          <span>{label}</span>
        </span>
        <span
          aria-hidden
          className={cn(
            'relative h-5 w-9 rounded-full transition-colors',
            isDark ? 'bg-picric' : 'bg-white/20',
          )}
        >
          <span
            className={cn(
              'absolute top-0.5 size-4 rounded-full bg-white shadow-xs transition-all',
              isDark ? 'end-0.5' : 'start-0.5',
            )}
          />
        </span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`التبديل إلى ${label}`}
      title={label}
      className={cn(
        'pressable grid size-10 shrink-0 place-items-center rounded-xl border transition-colors',
        darkSurface
          ? 'border-white/20 bg-white/8 text-white hover:bg-white/16'
          : 'border-line bg-lit text-ink hover:border-ink',
        className,
      )}
    >
      {isDark ? <Sun aria-hidden size={18} strokeWidth={1.85} /> : <Moon aria-hidden size={18} strokeWidth={1.85} />}
    </button>
  )
}
