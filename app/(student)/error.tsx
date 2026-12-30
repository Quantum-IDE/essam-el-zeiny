'use client'

import { MessagePointer } from '@/components/pointer/pointer-parts'
import { Button } from '@/components/ui/button'
import { retryLabel } from '@/lib/copy'

export default function StudentError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="page-width py-16" role="alert">
      <h1 className="type-page">تعذّر فتح الصفحة</h1>
      <MessagePointer state="error" className="mt-6">
        <p className="text-carmine">لم تصل بيانات هذه الصفحة. حسابك وتقدمك لم يتغيرا.</p>
        <Button className="mt-4" onClick={reset}>{retryLabel}</Button>
      </MessagePointer>
    </div>
  )
}
