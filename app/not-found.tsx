import type { Metadata } from 'next'
import Link from 'next/link'
import { Wordmark } from '@/components/layout/wordmark'
import { PlateFigure } from '@/components/pointer/plate-figure'
import { buttonClass } from '@/components/ui/button'
import { nav } from '@/lib/copy'
import { plates } from '@/lib/data/plates'

export const metadata: Metadata = { title: 'صفحة غير موجودة' }

export default function NotFound() {
  return (
    <main className="page-width overflow-x-clip py-4">
      <Wordmark href="/" />
      <div className="mt-8 grid items-center gap-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <h1 className="type-page">هذه الصفحة غير موجودة.</h1>
          <Link href={nav.home.href} className={buttonClass('primary', 'mt-6')}>ارجع إلى الرئيسية</Link>
        </div>
        <PlateFigure
          plate="lymph-node"
          pointers={plates['lymph-node'].structures.map(({ id, order }) => ({ id, state: order === 4 ? 'indicated' : 'silent' }))}
          layout="single"
          hideKey
          className="mx-auto w-full max-w-[640px] md:col-span-7"
        />
      </div>
    </main>
  )
}
