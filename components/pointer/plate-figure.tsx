'use client'

import { useState } from 'react'
import { PlateImage } from '@/components/plates/plate-image'
import { plates } from '@/lib/data/plates'
import { formatNumber } from '@/lib/format'
import type { PlateId, PointerState, Rect, Structure } from '@/lib/types'
import { cn } from '@/lib/utils'
import { arrange, hiddenLine, toPercent, type Side, type Slot } from './geometry'
import { BlankRule, PointerNumber } from './pointer-parts'

export type PointerSpec = { id: string; state: PointerState; anchor?: number }

/**
 * both: labels in both margins from 1024px, in one margin from 768px
 * single: labels in the right margin from 768px
 * top: labels above a strip
 * inset: labels over the drawing, for video posters
 * key: numbers on the drawing and names below, at every width
 * All except inset fall back to numbers plus key on phones.
 */
type Layout = 'both' | 'single' | 'top' | 'inset' | 'key'

/** highlight: written names can be selected. write: selecting a number also writes its name. */
type Mode = 'static' | 'highlight' | 'write'

type Item = { structure: Structure; state: PointerState; target: readonly [number, number]; side: Side; index: number }

type Props = {
  plate: PlateId
  view?: Rect
  pointers: PointerSpec[]
  layout: Layout
  mode?: Mode
  reveal?: boolean
  preload?: boolean
  hideKey?: boolean
  className?: string
  keyClassName?: string
  caption?: string
}

const gutters: Record<Layout, string> = {
  both: 'px-9 @[560px]:pe-0 @[560px]:ps-[216px] @[820px]:px-[216px]',
  single: 'px-9 @[560px]:pe-0 @[560px]:ps-[204px]',
  top: 'pt-14 @[560px]:pt-20',
  inset: '',
  key: 'px-9',
}

export function PlateFigure({
  plate: plateId,
  view,
  pointers,
  layout,
  mode = 'static',
  reveal = false,
  preload = false,
  hideKey = false,
  className,
  keyClassName,
  caption,
}: Props) {
  const plate = plates[plateId]
  const frame = view ?? plate.viewBox
  const [written, setWritten] = useState<ReadonlySet<string>>(new Set())
  const [selected, setSelected] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const active = hovered ?? selected

  const items: Item[] = pointers.flatMap((spec, index) => {
    const structure = plate.structures.find((s) => s.id === spec.id)
    if (!structure) return []
    const target = toPercent(structure.anchors[spec.anchor ?? 0] ?? structure.anchors[0], frame)
    let state = spec.state
    if (active && state === 'indicated') state = 'silent'
    if (mode === 'write' && written.has(spec.id)) state = 'labelled'
    if (active === spec.id) state = 'indicated'
    return [{ structure, state, target, side: structure.side, index }]
  })

  const canSelect = (item: Item) => mode === 'write' || (mode === 'highlight' && pointers[item.index]?.state === 'labelled')
  const nameOf = (item: Item) =>
    item.state === 'labelled' || (item.state === 'indicated' && active === item.structure.id) ? item.structure.name : null

  const labelFor = (item: Item) => {
    const number = `البيان ${formatNumber(item.structure.order)}`
    const name = nameOf(item)
    if (name) return `${number}: ${name}`
    return item.state === 'indicated' ? `${number}، التالي، غير مكتوب` : `${number}، غير مكتوب`
  }

  const handlers = (item: Item) => {
    const id = item.structure.id
    return {
      onMouseEnter: () => setHovered(id),
      onMouseLeave: () => setHovered(null),
      onFocus: (event: React.FocusEvent) => event.target.matches(':focus-visible') && setHovered(id),
      onBlur: () => setHovered(null),
      onClick: () => {
        setSelected(id)
        if (mode === 'write') setWritten((current) => new Set(current).add(id))
      },
    }
  }

  const named = items.filter((item) => nameOf(item)).map((item) => item.structure.name)
  const alt = named.length ? `${plate.title}: ${named.join('، ')}` : `${plate.title}: رسم مرقّم بلا أسماء`

  const phoneSide = (item: Item): Side => (item.target[0] < 50 ? 'left' : 'right')
  const phone = arrange(
    items.map((item) => ({ ...item, side: layout === 'top' ? ('top' as const) : phoneSide(item) })),
    { gap: 15, outset: layout === 'top' ? 12 : 2, lead: 5 },
  )
  const oneMargin = arrange(items.map((item) => ({ ...item, side: 'right' as const })), { gap: 13, outset: 5, lead: 6, range: [3, 97] })

  const layers: { slots: Slot<Item>[]; className: string; names: boolean }[] =
    layout === 'inset'
      ? [{ slots: arrange(items.map((item) => ({ ...item, side: 'right' as const })), { gap: 24, outset: -7, lead: 34, range: [14, 78] }), className: '', names: true }]
      : [
          { slots: phone, className: layout === 'key' ? '' : '@[560px]:hidden', names: false },
          ...(layout === 'both'
            ? [
                { slots: oneMargin, className: 'hidden @[560px]:block @[820px]:hidden', names: true },
                { slots: arrange(items, { gap: 11, outset: 5, lead: 7 }), className: 'hidden @[820px]:block', names: true },
              ]
            : []),
          ...(layout === 'single' ? [{ slots: oneMargin, className: 'hidden @[560px]:block', names: true }] : []),
          ...(layout === 'top'
            ? [{ slots: arrange(items.map((item) => ({ ...item, side: 'top' as const })), { gap: 0, outset: 8, lead: 0 }), className: 'hidden @[560px]:block', names: true }]
            : []),
        ]

  const outline = active ? plate.outlines[active] : undefined

  return (
    <figure
      className={cn('@container w-full', className)}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return
        setSelected(null)
        setHovered(null)
      }}
    >
      <div className={gutters[layout]}>
        <div className="relative" dir="ltr">
          <PlateImage plate={plateId} view={view} alt={alt} preload={preload} />
          {outline && (
            <svg aria-hidden className="pointer-events-none absolute inset-0 size-full" viewBox={frame.join(' ')} fill="none">
              <path d={outline} className="stroke-ink" strokeWidth="9" vectorEffect="non-scaling-stroke" />
              <path d={outline} className="stroke-picric" strokeWidth="4.5" vectorEffect="non-scaling-stroke" />
            </svg>
          )}
          {layers.map((layer, i) => (
            <PointerLayer
              key={i}
              {...layer}
              reveal={reveal}
              inset={layout === 'inset'}
              nameOf={nameOf}
              labelFor={labelFor}
              handlers={(item) => (canSelect(item) ? handlers(item) : null)}
            />
          ))}
        </div>
      </div>
      {caption && <p className="type-small mt-3 px-2 text-ink-soft @[560px]:px-0">{caption}</p>}
      {layout !== 'inset' && !hideKey && (
        <ol className={cn('mt-4 grid gap-x-4 px-2 @[380px]:grid-cols-2', layout !== 'key' && '@[560px]:hidden', keyClassName)}>
          {items
            .filter((item) => layout !== 'top' || nameOf(item))
            .sort((a, b) => a.structure.order - b.structure.order)
            .map((item) => {
              const content = (
                <>
                  <PointerNumber order={item.structure.order} state={item.state} />
                  {nameOf(item) ?? <BlankRule strong={item.state === 'indicated'} />}
                </>
              )
              return (
                <li key={item.index}>
                  {canSelect(item) ? (
                    <button type="button" aria-label={labelFor(item)} aria-pressed={active === item.structure.id} className="type-label flex min-h-12 w-full items-center gap-2 text-start" {...handlers(item)}>
                      {content}
                    </button>
                  ) : (
                    <span className="type-label flex min-h-12 items-center gap-2">
                      <span className="sr-only">{labelFor(item)}</span>
                      <span aria-hidden className="contents">
                        {content}
                      </span>
                    </span>
                  )}
                </li>
              )
            })}
        </ol>
      )}
      {mode !== 'static' && (
        <p className="sr-only" aria-live="polite">
          {selected ? plate.structures.find((s) => s.id === selected)?.name : ''}
        </p>
      )}
    </figure>
  )
}

function PointerLayer({
  slots,
  className,
  names,
  reveal,
  inset,
  nameOf,
  labelFor,
  handlers,
}: {
  slots: Slot<Item>[]
  className: string
  names: boolean
  reveal: boolean
  inset: boolean
  nameOf: (item: Item) => string | null
  labelFor: (item: Item) => string
  handlers: (item: Item) => React.DOMAttributes<HTMLElement> | null
}) {
  const ordered = [...slots].sort((a, b) => a.structure.order - b.structure.order)
  const delay = (i: number) => ({ '--delay': `${Math.min(i * 60, 280)}ms` }) as React.CSSProperties

  return (
    <div className={className}>
      {ordered.map((item, i) => {
        const strong = item.state === 'indicated'
        const d = `M${item.slot.join(' ')}L${item.bend.join(' ')}L${item.target.join(' ')}`
        return (
          <svg
            key={item.index}
            aria-hidden
            data-pointer={item.structure.order}
            className={cn('pointer-events-none absolute inset-0 size-full overflow-visible', reveal && 'reveal-line')}
            style={{ ...delay(i), '--line-from': hiddenLine(item) } as React.CSSProperties}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            fill="none"
          >
            <path d={d} stroke="var(--ground)" strokeWidth={strong ? 6.5 : 4.5} vectorEffect="non-scaling-stroke" />
            <path
              d={d}
              stroke={strong ? 'var(--pointer-strong)' : 'var(--pointer)'}
              strokeWidth={strong ? 2.5 : 1.5}
              strokeDasharray={item.state === 'upcoming' ? '4 5' : undefined}
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        )
      })}
      {ordered.map((item, i) => (
        <span
          key={item.index}
          aria-hidden
          className="pointer-events-none absolute size-0"
          style={{ left: `${item.target[0]}%`, top: `${item.target[1]}%` }}
        >
          <span
            style={delay(i)}
            className={cn('absolute -top-[5.5px] -left-[5.5px] box-content size-[7px] rounded-full border-2 border-(--ground) bg-(--pointer-strong)', reveal && 'reveal-dot')}
          />
        </span>
      ))}
      {ordered.map((item, i) => {
        const name = nameOf(item)
        const events = handlers(item)
        const top = item.side === 'top'
        const content = (
          <>
            <PointerNumber order={item.structure.order} state={item.state} />
            {names && (
              <span
                dir="rtl"
                className={cn(
                  'type-label max-w-[142px] text-start',
                  top && 'text-center whitespace-nowrap',
                  inset && name && 'bg-ink px-2 py-1 text-lit',
                )}
              >
                {name ? <span className="appear-fast block">{name}</span> : !top && !inset && <BlankRule strong={item.state === 'indicated'} />}
              </span>
            )}
          </>
        )
        const style: React.CSSProperties = {
          ...delay(i),
          top: `${item.slot[1]}%`,
          ...(top
            ? { left: `${item.slot[0]}%`, transform: 'translate(-50%, calc(-100% + 22px))' }
            : item.side === 'right' && !inset
              ? { left: `${item.slot[0]}%`, transform: 'translate(-22px, -50%)' }
              : { right: `${100 - item.slot[0]}%`, transform: 'translate(22px, -50%)' }),
        }
        const shared = cn(
          'absolute flex items-center gap-1',
          top && 'flex-col-reverse gap-0',
          (item.side === 'left' || inset) && !top && 'flex-row-reverse',
          reveal && 'reveal-name',
        )
        if (!events) {
          return (
            <span key={item.index} className={shared} style={style}>
              {names ? <span className="sr-only">{labelFor(item)}</span> : null}
              <span aria-hidden className="contents">
                {content}
              </span>
            </span>
          )
        }
        return (
          <button
            key={item.index}
            type="button"
            className={cn(shared, 'min-h-11')}
            style={style}
            {...(names
              ? { 'aria-label': labelFor(item), 'aria-pressed': item.state === 'indicated' }
              : { tabIndex: -1, 'aria-hidden': true })}
            {...events}
          >
            {content}
          </button>
        )
      })}
    </div>
  )
}
