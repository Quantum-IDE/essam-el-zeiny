'use client'

import { useEffect, useRef, useState } from 'react'
import { formatNumber } from '@/lib/format'

const DURATION_MS = 900

/** Counts up to `value` in Arabic-Indic numerals the first time it scrolls into view. */
export function AnimatedNumber({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frame = requestAnimationFrame(() => setCurrent(value))
      return () => cancelAnimationFrame(frame)
    }
    let frame = 0
    const run = () => {
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION_MS)
        setCurrent(Math.round(value * (1 - Math.pow(1 - t, 3))))
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            run()
            observer.disconnect()
          }
        },
        { threshold: 0.4 },
      )
      observer.observe(el)
      return () => {
        observer.disconnect()
        cancelAnimationFrame(frame)
      }
    }
    run()
    return () => cancelAnimationFrame(frame)
  }, [value])

  return (
    <span ref={ref} className={className} aria-label={formatNumber(value)}>
      <span aria-hidden>{formatNumber(current)}</span>
    </span>
  )
}
