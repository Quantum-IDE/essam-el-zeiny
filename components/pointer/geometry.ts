import type { Point, Rect } from '@/lib/types'

export type Side = 'left' | 'right' | 'top'

export type Slot<T> = T & {
  side: Side
  /** All coordinates are percentages of the plate, so they hold at any size. */
  target: Point
  slot: Point
  bend: Point
}

export const toPercent = ([x, y]: Point, [vx, vy, vw, vh]: Rect): Point => [
  ((x - vx) / vw) * 100,
  ((y - vy) / vh) * 100,
]

/** Keeps the vertical order of the targets and moves neighbours just far enough apart. */
function spread(values: number[], gap: number, min: number, max: number): number[] {
  const step = Math.min(gap, (max - min) / Math.max(1, values.length - 1))
  const out = [...values]
  for (let i = 0; i < out.length; i++) out[i] = Math.max(out[i], i ? out[i - 1] + step : min)
  for (let i = out.length - 1; i >= 0; i--) out[i] = Math.min(out[i], i < out.length - 1 ? out[i + 1] - step : max)
  return out
}

export function arrange<T extends { target: Point; side: Side }>(
  items: T[],
  { gap, outset, lead, range = [4, 96] }: { gap: number; outset: number; lead: number; range?: Point },
): Slot<T>[] {
  return (['left', 'right', 'top'] as const).flatMap((side) => {
    const group = items.filter((item) => item.side === side).sort((a, b) => a.target[1] - b.target[1])
    if (side === 'top') {
      return group.map((item) => {
        const slot: Point = [item.target[0], -outset]
        return { ...item, slot, bend: slot }
      })
    }
    const rows = spread(group.map((item) => item.target[1]), gap, ...range)
    return group.map((item, i) => {
      const x = side === 'right' ? 100 + outset : -outset
      const slot: Point = [x, rows[i]]
      return { ...item, slot, bend: [side === 'right' ? x - lead : x + lead, rows[i]] as Point }
    })
  })
}

/** Start of the line reveal: everything hidden except the side of the dot. */
export function hiddenLine({ side, target: [x, y] }: { side: Side; target: Point }): string {
  if (side === 'top') return `inset(${y}% -40% -40% -40%)`
  return side === 'right' ? `inset(-40% ${100 - x}% -40% -40%)` : `inset(-40% -40% -40% ${x}%)`
}
