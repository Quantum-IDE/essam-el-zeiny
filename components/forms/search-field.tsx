'use client'

import { Search } from 'lucide-react'
import Form from 'next/form'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useTransition } from 'react'
import { hrefWith } from '@/lib/search'

export function SearchField({ path, label, params }: { path: string; label: string; params: Record<string, string> }) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const input = useRef<HTMLInputElement>(null)
  const { q = '', ...others } = params

  useEffect(() => {
    if (input.current && input.current !== document.activeElement) input.current.value = q
  }, [q])
  useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <Form action={path} replace scroll={false} role="search" className="w-full md:max-w-80">
      <label className="relative block">
        <span className="sr-only">{label}</span>
        <Search aria-hidden size={17} strokeWidth={1.75} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-ink-soft" />
        <input
          ref={input}
          type="search"
          name="q"
          defaultValue={q}
          placeholder={label}
          aria-busy={pending}
          onChange={(event) => {
            const value = event.target.value
            clearTimeout(timer.current)
            timer.current = setTimeout(() => startTransition(() => router.replace(hrefWith(path, { ...others, q: value.trim() }), { scroll: false })), 250)
          }}
          className="type-ui h-11 w-full rounded-control border border-line bg-lit ps-10 pe-3 outline-none transition-colors placeholder:text-ink-muted hover:border-ink focus:border-ink"
        />
      </label>
      {Object.entries(others).map(([name, value]) => value && <input key={name} type="hidden" name={name} value={value} />)}
    </Form>
  )
}
