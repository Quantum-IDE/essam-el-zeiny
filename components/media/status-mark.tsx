import { statusLabel } from '@/lib/copy'
import type { WatchStatus } from '@/lib/types'
import { cn } from '@/lib/utils'

export function StatusMark({ status, className }: { status: WatchStatus; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 text-xs font-semibold whitespace-nowrap',
        status === 'done' ? 'text-ink' : status === 'watching' ? 'text-carmine' : 'text-ink-muted',
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          'size-2 shrink-0 rounded-full',
          status === 'done' ? 'bg-ink' : status === 'watching' ? 'bg-carmine' : 'border border-ink-muted bg-transparent',
        )}
      />
      {statusLabel[status]}
    </span>
  )
}
