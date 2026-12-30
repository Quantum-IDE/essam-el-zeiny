import Link from 'next/link'
import { hrefWith } from '@/lib/search'
import type { Unit } from '@/lib/types'
import { cn } from '@/lib/utils'

export function UnitFilter({ path, units, params }: { path: string; units: Unit[]; params: Record<string, string> }) {
  return (
    <nav aria-label="تصفية حسب الوحدة">
      <ul className="flex flex-wrap gap-2">
        {[{ slug: '', name: 'كل الوحدات' }, ...units].map(({ slug, name }) => {
          const current = (params.unit ?? '') === slug
          return (
            <li key={slug}>
              <Link
                href={hrefWith(path, { ...params, unit: slug })}
                scroll={false}
                aria-current={current ? 'true' : undefined}
                className={cn(
                  'pressable inline-flex min-h-9 items-center border px-3.5 text-sm font-medium transition-colors',
                  current
                    ? 'border-ink bg-ink font-bold text-lit'
                    : 'border-line bg-transparent text-ink-soft hover:border-ink hover:text-ink',
                )}
              >
                {name}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
