'use client'

import { Menu } from '@base-ui/react/menu'
import { ArrowRight, EllipsisVertical, File, Maximize, ZoomIn, ZoomOut } from 'lucide-react'
import Link from 'next/link'
import { Mixed } from '@/components/text'
import { nav } from '@/lib/copy'
import { formatNumber } from '@/lib/format'
import type { LibraryFile } from '@/lib/types'

// These tools belong to the document renderer that will arrive with real files.
const tools = [
  { label: 'تكبير', Icon: ZoomIn },
  { label: 'تصغير', Icon: ZoomOut },
  { label: 'ملء الشاشة', Icon: Maximize },
]

const toolClass = 'grid size-11 cursor-not-allowed place-items-center rounded-control text-line'

export function FileViewer({ file }: { file: LibraryFile }) {
  return (
    <div className="flex min-h-[calc(100dvh-120px)] flex-col md:min-h-[calc(100dvh-72px)]">
      <div role="toolbar" aria-label="أدوات القراءة" className="ground-lit sticky top-14 z-20 flex h-14 items-center gap-2 border-b border-line px-2 md:px-6 lg:top-0">
        <Link href={nav.library.href} aria-label="ارجع إلى المكتبة" className="grid size-11 shrink-0 place-items-center rounded-control hover:bg-glass">
          <ArrowRight aria-hidden size={20} strokeWidth={1.75} />
        </Link>
        <h1 className="type-ui min-w-0 flex-1 truncate font-semibold"><Mixed>{file.title}</Mixed></h1>
        <p className="type-small shrink-0 text-ink-soft">
          {file.source ? formatNumber(file.pages) : <><span aria-hidden>— من </span><span className="sr-only">الصفحة غير متاحة، العدد </span>{formatNumber(file.pages)}</>}
        </p>
        {!file.source && (
          <>
            <div className="hidden items-center gap-2 md:flex">
              {tools.map(({ label, Icon }) => (
                <button key={label} type="button" disabled aria-label={`${label}، غير متاح قبل إضافة الملف`} className={toolClass}><Icon aria-hidden size={20} strokeWidth={1.75} /></button>
              ))}
            </div>
            <Menu.Root>
              <Menu.Trigger aria-label="أدوات أخرى" className="grid size-11 shrink-0 place-items-center rounded-control hover:bg-glass md:hidden">
                <EllipsisVertical aria-hidden size={20} strokeWidth={1.75} />
              </Menu.Trigger>
              <Menu.Portal>
                <Menu.Positioner align="end" sideOffset={4} className="z-50">
                  <Menu.Popup dir="rtl" className="float-panel ground-lit w-56 rounded-control p-2 shadow-float outline-none">
                    {tools.map(({ label, Icon }) => (
                      <Menu.Item key={label} disabled className="type-ui flex min-h-11 items-center gap-3 rounded-control px-3 text-line outline-none data-[highlighted]:bg-glass">
                        <Icon aria-hidden size={20} strokeWidth={1.75} />{label}
                      </Menu.Item>
                    ))}
                    <p className="type-small px-3 pt-2 text-ink-soft">تعمل بعد إضافة الملف</p>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.Root>
          </>
        )}
      </div>
      <div className="grid flex-1 place-items-center bg-ink-soft p-5 md:p-10">
        {file.source ? (
          <iframe src={file.source} title={file.title} className="size-full min-h-[70vh] bg-lit" />
        ) : (
          <div className="ground-lit flex aspect-[210/297] w-full max-w-[560px] flex-col items-center justify-center gap-3 p-6 text-center">
            <File aria-hidden size={20} strokeWidth={1.75} />
            <p>سيُضاف الملف هنا</p>
          </div>
        )}
      </div>
    </div>
  )
}
