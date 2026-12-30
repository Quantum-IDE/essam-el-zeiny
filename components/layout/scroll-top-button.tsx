'use client'

import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const SHOW_AFTER = 600

/** Floating frosted return-to-top control. */
export function ScrollTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      aria-label="ارجع للأعلى"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={() =>
        scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
      }
      className={cn(
        'pressable fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] left-5 z-50 grid size-12 place-items-center rounded-full border-2 border-[#a3e635]/60 bg-[#0d221d] text-white shadow-[0_10px_28px_-6px_rgba(0,0,0,0.6)] backdrop-blur-md transition-[opacity,translate,background-color,border-color] duration-300 hover:border-white/70 hover:bg-carmine md:bottom-6',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0',
      )}
    >
      <ArrowUp aria-hidden size={20} strokeWidth={2.5} />
    </button>
  )
}
