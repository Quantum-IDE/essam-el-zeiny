import { formatNumber } from '@/lib/format'
import type { PointerState } from '@/lib/types'
import { cn } from '@/lib/utils'

const numberStyle: Record<PointerState, string> = {
  silent: 'border-(--pointer) bg-(--ground)',
  indicated: 'border-ink bg-picric text-ink',
  labelled: 'border-(--pointer-strong) bg-(--pointer-strong) text-(--pointer-on-strong)',
  upcoming: 'border-dashed border-(--pointer) bg-(--ground)',
}

export function PointerNumber({ order, state }: { order: number; state: PointerState }) {
  return (
    <span className="grid size-11 shrink-0 place-items-center" aria-hidden>
      <span
        className={cn(
          'grid size-8 place-items-center rounded-full border-[1.5px] font-sans text-[15px] leading-none font-bold tabular-nums',
          numberStyle[state],
        )}
      >
        {formatNumber(order)}
      </span>
    </span>
  )
}

export function BlankRule({ strong }: { strong?: boolean }) {
  return <span aria-hidden className={cn('block w-14 border-b-[1.5px] border-(--pointer)', strong && 'border-b-[2.5px] border-(--pointer-strong)')} />
}

/** A dot, a short line and a message in the reading direction, attached to where content will appear. */
export function MessagePointer({
  state,
  children,
  className,
}: {
  state: 'silent' | 'upcoming' | 'error'
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex items-start gap-3', className)}>
      <span aria-hidden className={cn('flex h-[1.8em] shrink-0 items-center', state === 'error' && 'text-carmine')}>
        <span className="size-[7px] rounded-full bg-current" />
        <span className={cn('w-12 border-b-[1.5px] border-current', state === 'upcoming' && 'border-dashed')} />
      </span>
      <div>{children}</div>
    </div>
  )
}
