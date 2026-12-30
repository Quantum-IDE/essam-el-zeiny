import Link from 'next/link'
import { MessagePointer } from '@/components/pointer/pointer-parts'
import { buttonClass } from '@/components/ui/button'
import { clearSearchLabel } from '@/lib/copy'

export function EmptyList({ children }: { children: string }) {
  return (
    <MessagePointer state="silent" className="py-12">
      <span aria-hidden className="mb-3 block w-32 border-b-[1.5px] border-line pt-[0.9em]" />
      <p>{children}</p>
    </MessagePointer>
  )
}

export function NoResults({ message, query, clearHref }: { message: string; query: string; clearHref: string }) {
  return (
    <div className="flex flex-col items-start gap-4 py-12" role="status">
      <p>
        {message}
        <span className="block text-ink-soft">بحثت عن «<bdi>{query}</bdi>».</span>
      </p>
      <Link href={clearHref} className={buttonClass('outline')}>{clearSearchLabel}</Link>
    </div>
  )
}
