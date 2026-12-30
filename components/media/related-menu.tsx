'use client'

import { Menu } from '@base-ui/react/menu'
import { EllipsisVertical } from 'lucide-react'
import Link from 'next/link'

export function RelatedMenu({ href, title }: { href: string; title: string }) {
  return (
    <Menu.Root>
      <Menu.Trigger aria-label={`خيارات ${title}`} className="pressable relative z-10 grid size-11 place-items-center rounded-control hover:bg-glass data-[popup-open]:bg-glass">
        <EllipsisVertical aria-hidden size={20} strokeWidth={1.75} />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={4} className="z-50">
          <Menu.Popup dir="rtl" className="float-panel ground-lit rounded-control p-2 shadow-float outline-none">
            <Menu.LinkItem render={<Link href={href} />} className="type-ui flex min-h-11 items-center rounded-control px-3 outline-none data-[highlighted]:bg-glass">
              شاهد الشرح المرتبط
            </Menu.LinkItem>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
