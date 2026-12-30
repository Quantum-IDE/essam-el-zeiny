'use client'

import { useEffect, useRef } from 'react'

/** Subtle interactive cellular constellation network inside the hero banner. */
export function BioHeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const isCoarsePointer = matchMedia('(pointer: coarse)').matches
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let frame = 0
    let inView = true
    const mouse = { x: -1000, y: -1000 }

    const nodeCount = isCoarsePointer ? 16 : 24
    const nodes = Array.from({ length: nodeCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00028,
      vy: (Math.random() - 0.5) * 0.00028,
      r: i % 5 === 0 ? 3 : 1.7,
      color: i % 4 === 0 ? '#a3e635' : i % 3 === 0 ? '#e11d58' : '#7dd3c8',
    }))

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }

    const onLeave = () => {
      mouse.x = -1000
      mouse.y = -1000
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })
    if (!isCoarsePointer) {
      canvas.parentElement?.addEventListener('mousemove', onMove, { passive: true })
      canvas.parentElement?.addEventListener('mouseleave', onLeave)
    }

    const draw = () => {
      if (!inView) {
        frame = 0
        return
      }
      ctx.clearRect(0, 0, width, height)

      for (const n of nodes) {
        if (!reduced) {
          n.x += n.vx
          n.y += n.vy
          if (n.x < 0 || n.x > 1) n.vx *= -1
          if (n.y < 0 || n.y > 1) n.vy *= -1
        }
      }

      // Draw faint biological connections
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        const ax = a.x * width
        const ay = a.y * height
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const bx = b.x * width
          const by = b.y * height
          const dist = Math.hypot(ax - bx, ay - by)
          if (dist < 140) {
            ctx.strokeStyle = `rgba(180, 224, 218, ${(1 - dist / 140) * 0.14})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(ax, ay)
            ctx.lineTo(bx, by)
            ctx.stroke()
          }
        }

        // Mouse attraction line (desktop only)
        if (!isCoarsePointer) {
          const mDist = Math.hypot(ax - mouse.x, ay - mouse.y)
          if (mDist < 170) {
            ctx.strokeStyle = `rgba(163, 230, 53, ${(1 - mDist / 170) * 0.35})`
            ctx.lineWidth = 1.2
            ctx.beginPath()
            ctx.moveTo(ax, ay)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.stroke()
          }
        }

        ctx.fillStyle = a.color
        ctx.globalAlpha = 0.72
        ctx.beginPath()
        ctx.arc(ax, ay, a.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.globalAlpha = 1
      }

      if (!reduced && !isCoarsePointer) frame = requestAnimationFrame(draw)
    }

    const observer =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              const visible = entries.some((entry) => entry.isIntersecting)
              inView = visible
              if (visible && !frame && !reduced && !isCoarsePointer) {
                frame = requestAnimationFrame(draw)
              }
            },
            { threshold: 0.01 },
          )
        : null
    observer?.observe(canvas)

    draw()

    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
      window.removeEventListener('resize', resize)
      canvas.parentElement?.removeEventListener('mousemove', onMove)
      canvas.parentElement?.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 size-full"
    />
  )
}
