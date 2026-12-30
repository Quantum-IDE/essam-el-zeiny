// Draws the five plates and writes public/plates/*.svg plus lib/data/plate-geometry.json.
// Colours are read from app/globals.css so the drawings share the interface tokens.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const css = readFileSync(`${root}/app/globals.css`, 'utf8')
const C = Object.fromEntries(
  [...css.matchAll(/--color-([a-z-]+):\s*(#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]),
)

const OUTER = 5
const INNER = 2.5

function random(seed) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const f = (n) => String(Math.round(n * 10) / 10)
const p = ([x, y]) => `${f(x)} ${f(y)}`

function segments(pts, closed) {
  const n = pts.length
  const at = (i) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))])
  return Array.from({ length: closed ? n : n - 1 }, (_, i) => {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    return [
      b,
      [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6],
      [c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6],
      c,
    ]
  })
}

function smooth(pts, closed = true) {
  const body = segments(pts, closed).map(([, a, b, c]) => `C${p(a)} ${p(b)} ${p(c)}`)
  return `M${p(pts[0])}${body.join('')}${closed ? 'Z' : ''}`
}

function sample(pts, closed = true, steps = 10) {
  return segments(pts, closed).flatMap(([a, b, c, d]) =>
    Array.from({ length: steps }, (_, i) => {
      const t = i / steps
      const u = 1 - t
      return [0, 1].map(
        (k) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k],
      )
    }),
  )
}

function normal(poly, i, reach = 3) {
  const n = poly.length
  const a = poly[(i - reach + n) % n]
  const b = poly[(i + reach) % n]
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
  return [-(b[1] - a[1]) / len, (b[0] - a[0]) / len]
}

/** Moves a clockwise outline inwards by `d`. */
function inset(pts, d, every = 5) {
  const poly = sample(pts)
  return poly
    .map((q, i) => {
      const n = normal(poly, i, 6)
      return [q[0] + n[0] * d, q[1] + n[1] * d]
    })
    .filter((_, i) => i % every === 0)
}

const turn = ([x, y], deg, [cx, cy] = [0, 0]) => {
  const r = (deg * Math.PI) / 180
  const [dx, dy] = [x - cx, y - cy]
  return [cx + dx * Math.cos(r) - dy * Math.sin(r), cy + dx * Math.sin(r) + dy * Math.cos(r)]
}

function blob(cx, cy, rx, ry, { n = 10, wobble = 0.06, rot = 0, rand }) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2
    const k = 1 + (rand() - 0.5) * 2 * wobble
    return turn([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k], rot, [cx, cy])
  })
}

function contains(poly, [x, y]) {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]
    const [xj, yj] = poly[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}

const path = (d, attrs) =>
  `<path d="${d}" ${Object.entries(attrs)
    .map(([k, v]) => `${k}="${v}"`)
    .join(' ')}/>`
const fill = (d, color) => path(d, { fill: color })
const stroke = (d, color, width) =>
  path(d, { fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
const dots = (pts, color, size) => stroke(pts.map((q) => `M${p(q)}h.1`).join(''), color, size)
const group = (id, ...content) => `<g id="${id}">${content.flat(3).join('')}</g>`

let clipId = 0
/** One base colour, one hard-edged darker shape, and a contour that thickens on the shaded side. */
function volume(pts, base, dark, { shift = [-12, -14], width = OUTER, light, weight = 0.6 } = {}) {
  const d = typeof pts === 'string' ? pts : smooth(pts)
  const id = `c${clipId++}`
  const move = (x, y, inner) => `<g transform="translate(${f(x)} ${f(y)})">${inner}</g>`
  return [
    move(width * weight, width * weight, `<path d="${d}" fill="${C.ink}" stroke="${C.ink}" stroke-width="${width}"/>`),
    `<clipPath id="${id}"><path d="${d}"/></clipPath>`,
    fill(d, dark),
    `<g clip-path="url(#${id})">${move(shift[0], shift[1], fill(d, base))}${light ?? ''}</g>`,
    stroke(d, C.ink, width),
  ]
}

/** Tubes that share one contour where they meet. */
function tubes(ds, color, size, edge = INNER * 2) {
  const all = ds.join('')
  return [stroke(all, C.ink, size + edge), stroke(all, color, size)]
}

function scatter(rand, count, [x, y, w, h], ok) {
  const out = []
  for (let i = 0; i < count * 6 && out.length < count; i++) {
    const q = [x + rand() * w, y + rand() * h]
    if (ok(q)) out.push(q)
  }
  return out
}

const near = (a, b, r) => Math.hypot(a[0] - b[0], a[1] - b[1]) < r

// ---------------------------------------------------------------- animal cell

function animalCell() {
  const rand = random(11)
  const body = [
    [150, 330], [262, 158], [450, 66], [680, 98], [872, 52], [1050, 160], [1136, 360], [1106, 560],
    [1152, 740], [1046, 896], [842, 926], [640, 968], [430, 912], [252, 934], [116, 796], [92, 610], [64, 460],
  ]
  const face = inset(body, 36).map(([x, y]) => [x - 5, y - 9])
  const facePoly = sample(inset(face, 16), true, 3)
  const out = {}
  const art = []

  out.membrane = smooth(body)
  art.push(
    group(
      'membrane',
      volume(body, C['rose-deep'], C.carmine, { shift: [-10, -16], width: OUTER + 1 }),
      stroke(smooth(face), C.ink, 17),
      stroke(smooth(face), C.lit, 12),
      stroke(smooth(face), C.ink, INNER),
      fill(smooth(inset(face, 6)), C.rose),
    ),
  )

  const N = [742, 432]
  const organelleZones = [
    [N, 392], [[392, 276], 172], [[226, 516], 108], [[204, 688], 62], [[300, 770], 74], [[424, 770], 98],
    [[968, 812], 125], [[652, 176], 95], [[668, 851], 92], [[930, 190], 90],
  ]
  art.push(
    dots(
      scatter(rand, 190, [90, 80, 1030, 860], (q) => contains(facePoly, q) && !organelleZones.some(([c, r]) => near(q, c, r))),
      C['rose-deep'],
      7,
    ),
  )

  const nucleus = blob(N[0], N[1], 206, 184, { n: 14, wobble: 0.035, rot: -14, rand })
  const nuclearFace = inset(nucleus, 20).map(([x, y]) => [x - 5, y - 6])
  const chromatin = [
    [-120, -88, 52, 24, -38], [18, -138, 60, 18, 4], [126, -66, 26, 50, -24], [118, 78, 46, 22, -48],
    [-40, 132, 58, 16, 8], [-150, 36, 18, 48, -8], [64, -40, 34, 13, 24], [-70, -20, 24, 11, -34], [70, 40, 13, 30, 14],
  ].map(([x, y, rx, ry, rot]) => fill(smooth(blob(N[0] + x, N[1] + y, rx, ry, { n: 9, wobble: 0.2, rot, rand })), C['carmine-deep']))
  out.nucleus = smooth(nucleus)
  art.push(
    group(
      'nucleus',
      volume(nucleus, C['on-carmine-soft'], C.rose, { shift: [-8, -10] }),
      fill(smooth(nuclearFace), C.carmine),
      chromatin,
      stroke(smooth(nuclearFace), C.ink, INNER),
      `<path d="${smooth(inset(nucleus, 10))}" fill="none" stroke="${C.ink}" stroke-width="13" stroke-dasharray="7 47"/>`,
    ),
  )

  const nucleolus = blob(704, 462, 54, 48, { n: 9, wobble: 0.08, rand })
  out.nucleolus = smooth(nucleolus)
  art.push(
    group(
      'nucleolus',
      volume(nucleolus, C['ink-soft'], C.ink, { shift: [-7, -9], width: INNER }),
      dots([[684, 444], [700, 452], [690, 464], [714, 446]], C['on-ink-soft'], 6),
    ),
  )

  const ring = (r, from, to) =>
    Array.from({ length: 15 }, (_, i) => {
      const a = ((from + ((to - from) * i) / 14) * Math.PI) / 180
      const k = r + Math.sin(i * 1.7 + r) * 4
      return [N[0] + Math.cos(a) * k * 1.04, N[1] + Math.sin(a) * k * 0.93]
    })
  const serpentine = [...ring(236, 6, 150), ...ring(282, 143, 17), ...ring(328, 28, 134), ...ring(373, 120, 47)]
  const rerPoly = sample(serpentine, false, 6)
  const ribosomes = rerPoly
    .map((q, i) => {
      if (i % 2 || i < 4 || i > rerPoly.length - 6) return null
      const n = normal(rerPoly, i, 2)
      return [1, -1].map((s) => [q[0] + n[0] * 17 * s, q[1] + n[1] * 17 * s])
    })
    .filter(Boolean)
    .flat()
  const rerBand = [...ring(218, 4, 150), ...ring(392, 122, 44)]
  out.roughEr = smooth(rerBand)
  art.push(
    group('rough-er', tubes([smooth(serpentine, false)], C.teal, 21), stroke(smooth(serpentine, false), C['teal-deep'], 5), dots(ribosomes, C.ink, 9)),
  )

  const settle = ([x, y]) => [992 + (x - 1000) * 0.86, 780 + (y - 790) * 0.86]
  const smoothEr = [
    [[1002, 700], [1020, 728], [1058, 752]], [[1058, 752], [1084, 790], [1066, 836]], [[1058, 752], [1010, 762], [972, 796]],
    [[972, 796], [1020, 812], [1066, 836]], [[972, 796], [930, 784], [890, 806]], [[890, 806], [868, 836], [880, 868]],
    [[880, 868], [920, 862], [952, 876]], [[952, 876], [972, 836], [972, 796]], [[952, 876], [1000, 876], [1066, 836]],
    [[890, 806], [920, 836], [952, 876]],
  ].map((q) => smooth(q.map(settle), false))
  out.smoothEr = smooth([[1002, 688], [1076, 740], [1102, 796], [1078, 850], [1010, 892], [940, 896], [866, 884], [852, 830], [884, 790], [956, 772]].map(settle))
  art.push(group('smooth-er', tubes(smoothEr, C.glass, 17), stroke(smoothEr.join(''), C['on-ink-soft'], 4)))

  const G = [392, 276]
  const cisternae = [0, 1, 2, 3, 4].map((i) => {
    const half = [104, 128, 136, 122, 96][i]
    const y = -64 + i * 31
    return [[-half, y + 34], [-half * 0.55, y + 8], [0, y - 2], [half * 0.55, y + 7], [half, y + 31]].map(([x, yy]) =>
      turn([G[0] + x, G[1] + yy], -24, G),
    )
  })
  const ends = cisternae.flatMap((c) => [c[0], c[4]])
  const vesicles = [[232, 330], [262, 260], [512, 176], [548, 246], [524, 304], [470, 356]]
  out.golgi = smooth(
    [[-128, -44], [-60, -84], [0, -90], [70, -80], [128, -46], [160, 20], [126, 92], [60, 92], [0, 84], [-60, 94], [-128, 104], [-164, 40]].map(([x, y]) =>
      turn([G[0] + x, G[1] + y], -24, G),
    ),
  )
  art.push(
    group(
      'golgi',
      cisternae.map((c) => stroke(smooth(c, false), C.ink, 26)),
      dots(ends, C.ink, 35),
      cisternae.map((c) => stroke(smooth(c, false), C.carmine, 20)),
      dots(ends, C.carmine, 29),
      cisternae.map((c) => stroke(smooth(c.map(([x, y]) => [x - 1, y - 4]), false), C.rose, 4)),
      vesicles.map(([x, y], i) => volume(blob(x, y, 11 + (i % 3) * 3, 11 + (i % 3) * 3, { n: 7, wobble: 0.08, rand }), C.carmine, C['carmine-deep'], { width: INNER, shift: [-4, -4] })),
    ),
  )

  const mito = (cx, cy, half, thick, rot, bend) => {
    const spine = (t) => turn([cx + t * half, cy + bend * (1 - t * t) - bend / 2], rot, [cx, cy])
    const across = (t, s) => {
      const a = spine(t - 0.02)
      const b = spine(t + 0.02)
      const len = Math.hypot(b[0] - a[0], b[1] - a[1])
      const q = spine(t)
      return [q[0] - ((b[1] - a[1]) / len) * s, q[1] + ((b[0] - a[0]) / len) * s]
    }
    const side = [-0.88, -0.6, -0.2, 0.2, 0.6, 0.88]
    const w = (t) => thick * Math.sqrt(1 - Math.abs(t) ** 3.2 * 0.75)
    const shell = [spine(-1.02), ...side.map((t) => across(t, -w(t))), spine(1.03), ...[...side].reverse().map((t) => across(t, w(t)))]
    const folds = Math.round(half / 11)
    const cristae = Array.from({ length: folds }, (_, i) => {
      const t = -0.8 + (1.6 * i) / (folds - 1)
      return across(t, (i % 2 ? 1 : -1) * w(t) * 0.6)
    })
    return {
      outline: smooth(shell),
      art: [
        volume(shell, C.ochre, C['ochre-deep'], { shift: [-7, -9], width: 4 }),
        fill(smooth(inset(shell, 9)), C['ochre-deep']),
        stroke(smooth(inset(shell, 9)), C.ink, INNER),
        tubes([smooth(cristae, false)], C['on-carmine-soft'], 7, 5),
      ],
    }
  }
  const main = mito(226, 516, 92, 44, -66, 14)
  out.mitochondrion = main.outline
  art.push(
    mito(652, 174, 82, 35, 5, -12).art,
    mito(930, 184, 82, 37, 38, 14).art,
    mito(668, 851, 80, 32, -5, 10).art,
    group('mitochondrion', main.art),
  )

  const lysosome = (x, y, r) => {
    const shell = blob(x, y, r, r * 0.94, { n: 9, wobble: 0.05, rand })
    const poly = sample(inset(shell, 12), true, 3)
    return {
      outline: smooth(shell),
      art: [
        volume(shell, C['teal-deep'], C['ink-soft'], { shift: [-7, -8], width: 4 }),
        scatter(rand, Math.round(r / 5), [x - r, y - r, r * 2, r * 2], (q) => contains(poly, q)).map(([a, b]) =>
          fill(smooth(blob(a, b, 6, 4.4, { n: 6, wobble: 0.2, rot: rand() * 180, rand })), C.glass),
        ),
      ],
    }
  }
  const bigLysosome = lysosome(204, 688, 44)
  out.lysosome = bigLysosome.outline
  art.push(lysosome(330, 612, 27).art, lysosome(424, 618, 24).art, group('lysosome', bigLysosome.art))

  const strand = [[238, 800], [262, 768], [296, 772], [318, 742]]
  const ribosome = ([x, y], i) => [
    fill(smooth(blob(x, y, 14, 11, { n: 8, wobble: 0.05, rot: i * 23, rand })), C.ink),
    fill(smooth(blob(x + 2, y - 13, 10.5, 6, { n: 7, wobble: 0.05, rot: i * 23, rand })), C['ink-soft']),
  ]
  out.ribosome = smooth(blob(296, 767, 21, 23, { n: 8, wobble: 0.03, rand }))
  art.push(stroke(smooth(strand, false), C.carmine, INNER), strand.filter((_, i) => i !== 2).map(ribosome), group('ribosome', ribosome(strand[2], 2)))

  const halo = blob(424, 770, 86, 66, { n: 11, wobble: 0.07, rand })
  out.centrosome = smooth(halo)
  const barrel = (cx, cy, rot) => {
    const at = (x, y) => turn([cx + x, cy + y], rot, [cx, cy])
    const wall = [[-46, -21], [0, -22], [46, -21], [53, 0], [46, 21], [0, 22], [-46, 21], [-52, 0]].map(([x, y]) => at(x, y))
    return [
      volume(wall, C.teal, C['teal-deep'], { shift: [-3, -9], width: 4 }),
      [-12, -3, 7, 15].map((y) => stroke(`M${p(at(-45, y))}L${p(at(47, y))}`, C.ink, INNER)),
    ]
  }
  const endOn = ([cx, cy]) => [
    fill(smooth(blob(cx, cy, 34, 33, { n: 12, wobble: 0.02, rand })), C.teal),
    stroke(smooth(blob(cx, cy, 34, 33, { n: 12, wobble: 0.02, rand })), C.ink, 4),
    Array.from({ length: 9 }, (_, i) => {
      const at = (r, d) => turn([cx + r, cy + d], i * 40, [cx, cy])
      return dots([at(18, -5), at(23, 0), at(28, 5)], C.ink, 7)
    }),
  ]
  art.push(group('centrosome', fill(smooth(halo), C['on-carmine-soft']), barrel(396, 792, -24), endOn([468, 744])))

  return { viewBox: [0, 0, 1200, 1000], art, outlines: out }
}

// ---------------------------------------------------------------- lymph node

function lymphNode() {
  const rand = random(29)
  const body = [
    [66, 560], [92, 356], [226, 192], [430, 104], [664, 84], [896, 122], [1092, 224], [1222, 392], [1244, 592],
    [1164, 764], [1004, 852], [866, 822], [776, 726], [684, 668], [584, 688], [502, 776], [366, 852], [206, 824], [100, 712],
  ]
  const outline = sample(body)
  const at = (k) => Math.round(k * 10) % outline.length
  const inward = (k, d) => {
    const i = at(k)
    const n = normal(outline, i, 6)
    return [outline[i][0] + n[0] * d, outline[i][1] + n[1] * d]
  }
  const art = []
  const out = {}

  const vessel = (pts, w, { valves = [], color = C['on-carmine-soft'], dark = C.rose } = {}) => {
    const poly = sample(pts, false, 8)
    const width = (i) => w * (0.86 + 0.2 * Math.abs(Math.sin((i / poly.length) * Math.PI * (valves.length + 1))))
    const wall = (s) =>
      poly
        .map((q, i) => {
          const a = poly[Math.max(0, i - 1)]
          const b = poly[Math.min(poly.length - 1, i + 1)]
          const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
          return [q[0] - ((b[1] - a[1]) / len) * width(i) * s, q[1] + ((b[0] - a[0]) / len) * width(i) * s]
        })
        .filter((_, i) => i % 3 === 0 || i === poly.length - 1)
    const left = wall(1)
    const right = wall(-1)
    const shape = [...left, ...right.reverse()]
    const leaf = valves.map((t) => {
      const i = Math.round(t * (poly.length - 1))
      const a = poly[i]
      const b = poly[Math.min(poly.length - 1, i + 4)]
      const len = Math.hypot(b[0] - a[0], b[1] - a[1])
      const u = [(b[0] - a[0]) / len, (b[1] - a[1]) / len]
      const n = [-u[1], u[0]]
      const reach = w * 0.88
      const flap = (s) =>
        `M${p([a[0] + n[0] * reach * s, a[1] + n[1] * reach * s])}Q${p([a[0] + n[0] * reach * 0.7 * s + u[0] * w * 0.9, a[1] + n[1] * reach * 0.7 * s + u[1] * w * 0.9])} ${p([a[0] + n[0] * 3 * s + u[0] * w, a[1] + n[1] * 3 * s + u[1] * w])}`
      return stroke(flap(1) + flap(-1), C.ink, INNER)
    })
    return { outline: smooth(shape), art: [volume(shape, color, dark, { shift: [-w * 0.3, -w * 0.25], width: OUTER }), leaf] }
  }

  const afferents = [
    { k: 1.7, pts: [[-46, -40], [-86, -96], [-150, -128]] },
    { k: 3.2, pts: [[-22, -62], [-14, -126], [-52, -196]] },
    { k: 5.35, pts: [[22, -60], [12, -120], [44, -200]] },
    { k: 6.55, pts: [[48, -46], [92, -92], [150, -110]] },
    { k: 7.45, pts: [[56, -24], [104, -62], [172, -66]] },
  ].map(({ k, pts }, i) => {
    const [x, y] = inward(k, 26)
    return vessel([...pts.map(([a, b]) => [x + a, y + b]).reverse(), [x, y]], 21 + (i % 2) * 3, { valves: [0.36, 0.68] })
  })
  out.afferent = afferents[3].outline
  art.push(afferents.map((a, i) => (i === 3 ? group('afferent', a.art) : a.art)))

  out.capsule = smooth(body)
  const cortexEdge = inset(body, 42)
  art.push(
    group('capsule', volume(body, C.carmine, C['carmine-deep'], { shift: [-6, -9], width: OUTER + 1 })),
    fill(smooth(inset(body, 21)), C.lit),
    stroke(smooth(inset(body, 21)), C.ink, INNER),
    fill(smooth(cortexEdge), C.teal),
    stroke(smooth(cortexEdge), C.ink, INNER),
  )

  const follicles = [
    [0.15, 118, 58], [1.12, 122, 62], [2.02, 124, 60], [2.92, 122, 66], [3.86, 118, 60], [4.72, 122, 66],
    [5.62, 120, 60], [6.5, 118, 57], [7.42, 116, 57], [8.42, 118, 57], [9.45, 114, 49], [17.3, 112, 52],
  ].map(([k, d, r]) => ({ c: inward(k, d), r }))
  const cortex = sample(cortexEdge, true, 2)

  const paracortex = [
    [262, 590], [290, 450], [402, 336], [560, 292], [690, 282], [850, 304], [984, 372], [1056, 486], [1052, 610], [988, 702],
    [900, 712], [812, 640], [694, 596], [572, 612], [476, 690], [372, 722], [290, 690],
  ]
  const paracortexPoly = sample(paracortex, true, 3)
  art.push(
    dots(scatter(rand, 620, [60, 80, 1190, 780], (q) => contains(cortex, q) && !contains(paracortexPoly, q) && !follicles.some(({ c, r }) => near(q, c, r + 8))), C['teal-deep'], 7),
    group('paracortex', fill(smooth(paracortex), C.rose), stroke(smooth(paracortex), C.ink, INNER)),
  )

  const medulla = [
    [372, 610], [392, 506], [470, 418], [590, 378], [700, 370], [820, 390], [920, 452], [968, 548], [940, 632], [876, 634],
    [800, 566], [742, 580], [724, 660], [690, 706], [640, 706], [606, 664], [588, 588], [520, 592], [448, 662], [396, 668],
  ]
  const medullaPoly = sample(medulla, true, 3)
  art.push(
    dots(scatter(rand, 260, [240, 270, 830, 460], (q) => contains(paracortexPoly, q) && !contains(medullaPoly, q)), C['rose-deep'], 7),
  )
  out.medulla = smooth(medulla)
  const sinuses = [
    [[660, 690], [650, 600], [612, 520], [540, 470], [474, 470]], [[650, 600], [560, 556], [470, 566], [424, 610]],
    [[612, 520], [628, 458], [606, 416]], [[660, 690], [682, 590], [730, 500], [800, 450], [846, 432]],
    [[682, 590], [780, 526], [870, 520], [922, 560]], [[730, 500], [716, 440], [724, 402]], [[540, 470], [516, 436]],
    [[772, 470], [830, 468], [872, 478], [908, 492]], [[560, 556], [500, 520], [446, 528]],
  ].map((q) => smooth(q, false))
  art.push(
    group('medulla', volume(medulla, C.carmine, C['carmine-deep'], { shift: [-8, -12], width: INNER, weight: 0 }), dots(
      scatter(rand, 90, [370, 370, 600, 330], (q) => contains(medullaPoly, q)), C['carmine-deep'], 6,
    ), tubes(sinuses, C.lit, 13, 5)),
  )

  const trabeculae = [0.62, 1.58, 2.48, 3.4, 5.18, 6.06, 6.98, 7.92, 8.94].map((k, i) => {
    const wedge = [inward(k - 0.13, 10), inward(k - 0.05, 60), inward(k + 0.03, i > 5 ? 84 : 104 + (i % 3) * 14), inward(k + 0.07, 60), inward(k + 0.15, 10)]
    return [stroke(smooth(wedge, false), C.ink, 17), stroke(smooth(wedge, false), C.lit, 12), fill(smooth(wedge), C.carmine), stroke(smooth(wedge, false), C.ink, INNER)]
  })
  art.push(trabeculae, stroke(smooth(inset(body, 10)), C.carmine, 17))

  const drawn = follicles.map(({ c, r }, i) => {
    const mantle = blob(c[0], c[1], r, r * 0.93, { n: 11, wobble: 0.05, rot: i * 31, rand })
    const centre = blob(c[0] + (rand() - 0.5) * 10, c[1] + (rand() - 0.5) * 10, r * 0.6, r * 0.55, { n: 9, wobble: 0.07, rot: i * 47, rand })
    const mantlePoly = sample(inset(mantle, 5), true, 3)
    const centrePoly = sample(centre, true, 3)
    return {
      mantle: smooth(mantle),
      centre: smooth(centre),
      mantleArt: [
        volume(mantle, C['teal-deep'], C['ink-soft'], { shift: [-8, -9], width: 4 }),
        dots(scatter(rand, 60, [c[0] - r, c[1] - r, r * 2, r * 2], (q) => contains(mantlePoly, q) && !contains(centrePoly, q)), C.ink, 6),
      ],
      centreArt: [
        volume(centre, C.glass, C['on-ink-soft'], { shift: [-6, -7], width: INNER, weight: 0 }),
        dots(scatter(rand, 14, [c[0] - r, c[1] - r, r * 2, r * 2], (q) => contains(centrePoly, q)), C.teal, 7),
      ],
    }
  })
  out.follicle = drawn[7].mantle
  out.germinal = drawn[8].centre
  drawn.forEach((d, i) =>
    art.push(i === 7 ? group('follicle', d.mantleArt) : d.mantleArt, i === 8 ? group('germinal', d.centreArt) : d.centreArt),
  )

  const efferent = vessel([[664, 640], [662, 740], [636, 840], [646, 930], [676, 1026]], 38, { valves: [0.42, 0.72] })
  out.efferent = efferent.outline
  art.push(group('efferent', efferent.art))

  return { viewBox: [0, -130, 1400, 1180], art, outlines: out }
}

// ---------------------------------------------------------------- leaf section

function leafSection() {
  const rand = random(5)
  const W = 2800
  const art = []
  const out = {}
  const wave = (x, amp = 5) => Math.sin(x / 210) * amp + Math.sin(x / 83 + 1) * amp * 0.4
  const band = (y0, y1, x0 = -20, x1 = W + 20) => {
    const xs = Array.from({ length: Math.ceil((x1 - x0) / 60) + 1 }, (_, i) => Math.min(x1, x0 + i * 60))
    const top = xs.map((x) => p([x, y0 + wave(x)]))
    const bottom = [...xs].reverse().map((x) => p([x, y1 + wave(x)]))
    return `M${top.join('L')}L${bottom.join('L')}Z`
  }
  const cell = (x0, x1, y0, y1, r) => {
    const j = () => (rand() - 0.5) * 5
    const [a, b] = [wave(x0), wave(x1)]
    return [
      [x0 + r, y0 + a + j()], [(x0 + x1) / 2, y0 + (a + b) / 2 - 3 + j()], [x1 - r, y0 + b + j()], [x1, y0 + b + r],
      [x1 + j() * 0.5, (y0 + y1) / 2 + b], [x1, y1 + b - r], [x1 - r, y1 + b + j()], [(x0 + x1) / 2, y1 + (a + b) / 2 + 2 + j()],
      [x0 + r, y1 + a + j()], [x0, y1 + a - r], [x0 + j() * 0.5, (y0 + y1) / 2 + a], [x0, y0 + a + r],
    ]
  }

  art.push(fill(band(40, 462), C['on-carmine-soft']))

  const stomata = [330, 930, 2390]
  const vein = [1640, 322]
  const inVein = ([x, y], pad = 0) => ((x - vein[0]) / (138 + pad)) ** 2 + ((y - vein[1]) / (78 + pad)) ** 2 < 1
  const mesophyll = []
  for (let row = 0; row < 3; row++) {
    for (let x = -30 + (row % 2) * 44; x < W + 60; x += 84 + rand() * 14) {
      const q = [x, 288 + row * 47 + (rand() - 0.5) * 16]
      if (inVein(q, 38) || stomata.some((s) => ((x - s) / 74) ** 2 + ((q[1] - 420) / 88) ** 2 < 1)) continue
      if (row === 1 && rand() < 0.26) continue
      const r = 33 + rand() * 13
      mesophyll.push({ q, shape: blob(q[0], q[1], r * 1.2, r * 0.82, { n: 9, wobble: 0.2, rot: rand() * 180, rand }) })
    }
  }
  const chloroplasts = (poly, count, box) => scatter(rand, count, box, (q) => contains(poly, q))
  const spongy = mesophyll.map(({ q, shape }) => [
    volume(shape, C.teal, C['teal-deep'], { shift: [-6, -7], width: 3.5 }),
    dots(chloroplasts(sample(inset(shape, 11), true, 2), 6, [q[0] - 50, q[1] - 40, 100, 80]), C.ink, 11),
  ])
  art.push(group('spongy', spongy))
  const target = mesophyll.reduce((a, b) => (Math.hypot(b.q[0] - 1370, b.q[1] - 335) < Math.hypot(a.q[0] - 1370, a.q[1] - 335) ? b : a))
  out.spongy = smooth(target.shape)

  const palisade = []
  for (let x = -20; x < W + 20; ) {
    const w = 34 + rand() * 11
    palisade.push(cell(x + 2, x + w - 2, 112, 250 + (rand() - 0.5) * 22, 13))
    x += w
  }
  art.push(
    group('palisade', palisade.map((c) => [
      volume(c, C.teal, C['teal-deep'], { shift: [-6, -4], width: 3.5 }),
      dots(Array.from({ length: 6 }, (_, i) => {
        const y = 134 + i * 19 + rand() * 6
        const mid = (c[0][0] + c[2][0]) / 2
        return [mid + (i % 2 ? 1 : -1) * (5 + rand() * 3), y + wave(mid)]
      }), C.ink, 11),
    ])),
  )
  const palisadeTarget = palisade.reduce((a, b) => (Math.abs(b[1][0] - 1150) < Math.abs(a[1][0] - 1150) ? b : a))
  out.palisade = smooth(palisadeTarget)

  const upper = []
  for (let x = -40; x < W + 20; ) {
    const w = 74 + rand() * 46
    upper.push(cell(x + 1, x + w - 1, 56, 110, 12))
    x += w
  }
  const upperTarget = upper.reduce((a, b) => (Math.abs(b[1][0] - 1890) < Math.abs(a[1][0] - 1890) ? b : a))
  out.upperEpidermis = smooth(upperTarget)
  art.push(
    group('upper-epidermis', upper.map((c) => volume(c, C.rose, C['rose-deep'], { shift: [-7, -8], width: 4 }))),
    group('cuticle', fill(band(36, 53), C.ochre), stroke(band(36, 53), C.ink, 4)),
  )

  const lower = []
  for (let x = -40; x < W + 20; ) {
    const gap = stomata.find((s) => x > s - 150 && x < s + 40)
    if (gap) {
      if (gap - 40 - x > 24) lower.push(cell(x + 1, gap - 41, 412, 456, 10))
      x = gap + 40
      lower.push(cell(x + 1, x + 78, 412, 456, 10))
      x += 79
      continue
    }
    const w = 70 + rand() * 40
    lower.push(cell(x + 1, x + w - 1, 412, 456, 10))
    x += w
  }
  art.push(
    group('lower-epidermis', lower.map((c) => volume(c, C.rose, C['rose-deep'], { shift: [-6, -7], width: 4 }))),
    fill(band(457, 466), C.ochre),
    stroke(band(457, 466), C.ink, 3),
  )
  art.push(
    stomata.map((s) => {
      const y = 434 + wave(s)
      const guard = (d) => blob(s + d * 23, y, 17, 26, { n: 9, wobble: 0.05, rot: d * 12, rand })
      return group(
        s === 930 ? 'stoma' : `stoma-${s}`,
        fill(smooth(blob(s, y + 14, 42, 26, { n: 8, wobble: 0.02, rand })), C.glass),
        fill(`M${s - 10} ${f(y - 32)}h20v66h-20z`, C.glass),
        [-1, 1].map((d) => [volume(guard(d), C.teal, C['teal-deep'], { shift: [-4, -5], width: 4 }), dots([[s + d * 25, y - 10], [s + d * 20, y + 1], [s + d * 27, y + 10]], C.ink, 9)]),
      )
    }),
  )
  out.stoma = smooth(blob(930, 434 + wave(930), 52, 38, { n: 10, wobble: 0.01, rand }))

  const sheath = Array.from({ length: 17 }, (_, i) => {
    const a = (i / 17) * Math.PI * 2
    return blob(vein[0] + Math.cos(a) * 124, vein[1] + Math.sin(a) * 65, 25, 15, { n: 8, wobble: 0.06, rot: (a * 180) / Math.PI + 90, rand })
  })
  const xylem = [[-78, -18, 17], [-44, -30, 20], [-4, -34, 22], [37, -30, 19], [73, -18, 16], [-58, 6, 13], [-24, 0, 15], [14, 0, 16], [49, 3, 13]]
  const phloem = scatter(rand, 60, [vein[0] - 80, vein[1] + 20, 160, 32], (q) => ((q[0] - vein[0]) / 88) ** 2 + ((q[1] - vein[1] - 20) / 32) ** 2 < 1)
  const spaced = phloem.filter((q, i) => !phloem.slice(0, i).some((o) => near(q, o, 13)))
  out.vein = smooth(blob(vein[0], vein[1], 146, 84, { n: 14, wobble: 0.01, rand }))
  art.push(
    group(
      'vein',
      volume(blob(vein[0], vein[1], 140, 80, { n: 14, wobble: 0.01, rand }), C['on-carmine-soft'], C.rose, { shift: [-6, -6], width: 4 }),
      sheath.map((c) => [fill(smooth(c), C.rose), stroke(smooth(c), C.ink, INNER)]),
      xylem.map(([x, y, r]) => {
        const w = blob(vein[0] + x, vein[1] + y, r, r * 0.94, { n: 8, wobble: 0.07, rand })
        return [fill(smooth(w), C.carmine), stroke(smooth(w), C.ink, INNER), fill(smooth(inset(w, r * 0.32)), C.lit)]
      }),
      dots(spaced, C.ink, 15),
      dots(spaced, C.ochre, 11),
    ),
  )
  return { viewBox: [0, 22, 2800, 458], art, outlines: out }
}

// ---------------------------------------------------------------- antibody

function antibody() {
  const rand = random(17)
  const tilt = (q) => turn(q, -11, [500, 640])
  const out = {}
  const arm = (s) => {
    const u = [s * Math.sin(0.82), -Math.cos(0.82)]
    const n = [s * Math.cos(0.82), Math.sin(0.82)]
    const deg = s * 47
    const at = (along, off) => [500 + s * 26 + u[0] * along + n[0] * off, 604 + u[1] * along + n[1] * off]
    return { at, deg }
  }
  const lobe = (c, rx, ry, rot) => blob(c[0], c[1], rx, ry, { n: 12, wobble: 0.055, rot, rand }).map(tilt)
  const strands = (c, rx, ry, rot) =>
    [-0.5, -0.17, 0.17, 0.5].map((k) => {
      const q = [[k * rx - 5, -ry * 0.58], [k * rx + 6, -ry * 0.2], [k * rx - 5, ry * 0.2], [k * rx + 5, ry * 0.58]]
      return smooth(q.map(([x, y]) => tilt(turn([c[0] + x, c[1] + y], rot, c))), false)
    }).join('')
  const chain = (domains, links) => {
    const shapes = domains.map((d) => ({ ...d, pts: lobe(d.c, d.rx, d.ry, d.rot) }))
    const link = links.map((l) => smooth(l.map(tilt), false)).join('')
    return {
      shapes,
      art: [
        stroke(link, C.ink, 44),
        stroke(shapes.map((s) => smooth(s.pts)).join(''), C.ink, 11),
        stroke(link, domains[0].base, 30),
        shapes.map((s) => volume(s.pts, s.base, s.dark, { shift: [-15, -17], width: 5 })),
        shapes.map((s) => stroke(strands(s.c, s.rx, s.ry, s.rot), C.ink, INNER)),
      ],
    }
  }
  const heavyTone = { base: C.lit, dark: C['on-ink-soft'] }
  const lightTone = { base: C.rose, dark: C['rose-deep'] }
  const variable = { base: C.ochre, dark: C['ochre-deep'] }

  const heavy = (s) => {
    const { at, deg } = arm(s)
    return chain(
      [
        { c: [500 + s * 66, 1042], rx: 66, ry: 112, rot: s * -5, ...heavyTone },
        { c: [500 + s * 70, 820], rx: 60, ry: 106, rot: s * 6, ...heavyTone },
        { c: at(158, -58), rx: 56, ry: 100, rot: deg, ...heavyTone },
        { c: at(368, -62), rx: 58, ry: 104, rot: deg - s * 3, ...variable },
      ],
      [[[500 + s * 58, 740], [500 + s * 34, 676], [500 + s * 38, 622], at(82, -46)], [[500 + s * 68, 920], [500 + s * 66, 944]], [at(252, -60), at(270, -60)]],
    )
  }
  const light = (s) => {
    const { at, deg } = arm(s)
    return chain(
      [
        { c: at(172, 64), rx: 54, ry: 98, rot: deg + s * 4, ...lightTone },
        { c: at(376, 60), rx: 56, ry: 100, rot: deg, ...variable },
      ],
      [[at(262, 64), at(284, 62)]],
    )
  }
  const site = (s) => {
    const { at } = arm(s)
    return [at(480, -44), at(486, 0), at(478, 40), at(444, 26), at(424, 0), at(444, -28)].map(tilt)
  }
  const [hl, hr, ll, lr] = [heavy(-1), heavy(1), light(-1), light(1)]
  const bonds = [
    [[466, 664], [534, 664]], [[466, 694], [534, 694]],
    ...[-1, 1].map((s) => [arm(s).at(70, -24), arm(s).at(88, 34)]),
  ].map((b) => smooth(b.map(tilt), false))
  out.heavyChain = smooth(hr.shapes[1].pts)
  out.lightChain = smooth(lr.shapes[0].pts)
  out.variableRegion = smooth(lr.shapes[1].pts)
  out.bindingSite = smooth(site(1))
  const drawSite = (s) => volume(site(s), C['carmine-deep'], C.ink, { shift: [-5, -7], width: 5, weight: 0 })
  return {
    viewBox: [-30, 140, 960, 1060],
    art: [
      group('light-left', ll.art), group('light-chain', lr.art), group('heavy-left', hl.art), group('heavy-chain', hr.art),
      group('hinge-bonds', stroke(bonds.join(''), C.ink, 15), stroke(bonds.join(''), C.ochre, 7)),
      group('binding-left', drawSite(-1)), group('binding-site', drawSite(1)),
    ],
    outlines: out,
  }
}

// ---------------------------------------------------------------- stoma

function stoma() {
  const rand = random(41)
  const sinuous = (from, to, amp, waves) =>
    Array.from({ length: waves * 4 + 1 }, (_, i) => {
      const t = i / (waves * 4)
      const len = Math.hypot(to[0] - from[0], to[1] - from[1])
      const n = [-(to[1] - from[1]) / len, (to[0] - from[0]) / len]
      const a = Math.sin(t * waves * Math.PI * 2) * amp * (i && t < 1 ? 1 : 0) * (0.8 + rand() * 0.4)
      return [from[0] + (to[0] - from[0]) * t + n[0] * a, from[1] + (to[1] - from[1]) * t + n[1] * a]
    })
  const hubs = [[500, 200], [700, 340], [700, 660], [500, 800], [300, 670], [300, 330]]
  const far = [[470, -260], [1210, 120], [1240, 900], [560, 1270], [-240, 930], [-220, 90]]
  const mids = hubs.map((h, i) => [h[0] + (far[i][0] - h[0]) * 0.5, h[1] + (far[i][1] - h[1]) * 0.5])
  const walls = [
    ...hubs.map((h, i) => sinuous(h, far[i], 20, 3)),
    ...mids.map((m, i) => sinuous(m, i % 2 ? [m[0] + (m[0] - 500) * 0.2, m[1] + 480 * Math.sign(m[1] - 500)] : [m[0] + 380 * (i === 0 ? 1 : i === 2 ? 1 : -1), m[1] - 30], 18, 3)),
  ].map((w) => smooth(w, false))
  const nuclei = [[650, 60], [900, 480], [690, 960], [300, 950], [90, 520], [300, 50]].map(([x, y], i) =>
    volume(blob(x, y, 34, 28, { n: 9, wobble: 0.07, rot: i * 40, rand }), C.rose, C['rose-deep'], { shift: [-7, -8], width: 4 }),
  )
  const epidermis = [stroke(walls.join(''), C['carmine-deep'], 26), stroke(walls.join(''), C.rose, 7), nuclei]

  const guard = (s) => {
    const x = (v) => 500 + s * v
    return [
      [x(4), 178], [x(96), 176], [x(192), 252], [x(250), 374], [x(262), 506], [x(246), 640], [x(186), 758], [x(92), 828], [x(4), 824],
      [x(3), 700], [x(8), 500], [x(3), 300],
    ].map(([a, b], i) => [a + (i > 0 && i < 8 ? (rand() - 0.5) * 10 : 0), b])
  }
  const guardArt = (s) => {
    const spots = [[88, 246], [160, 300], [196, 392], [214, 566], [196, 660], [150, 744], [84, 776], [150, 392], [156, 626], [212, 480]]
    return [
      volume(guard(s), C.lit, C['on-ink-soft'], { shift: [-15, -12], width: OUTER + 1 }),
      volume(blob(500 + s * 156, 506, 30, 44, { n: 9, wobble: 0.06, rand }), C.rose, C['rose-deep'], { shift: [-6, -8], width: 4 }),
      spots.map(([dx, y], i) => {
        const c = blob(500 + s * dx, y, 21, 14, { n: 8, wobble: 0.07, rot: s * (i * 37), rand })
        return [fill(smooth(c), C.ink), stroke(`M${p([500 + s * dx - 8, y - 2])}l16 3`, C['on-ink-soft'], INNER)]
      }),
    ]
  }
  const guards = [group('guard-left', guardArt(-1)), group('guard-cell', guardArt(1))]
  const lens = [[500, 262], [548, 330], [582, 420], [592, 502], [580, 590], [546, 676], [500, 742], [454, 676], [420, 590], [408, 502], [418, 420], [452, 330]]
  const pore = smooth(lens)
  const wall = [stroke(pore, C.ink, 34), stroke(pore, C.rose, 24), fill(pore, C.ink), stroke(pore, C.ink, 4)]
  return {
    viewBox: [0, 0, 1000, 1000],
    art: [group('epidermis', epidermis), guards, group('pore', wall)],
    outlines: { pore, guardCell: smooth(guard(1)) },
    layers: { 'stoma-epidermis': epidermis, 'stoma-guards': guards },
  }
}

// ---------------------------------------------------------------- output

const wrap = (viewBox, content) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox.join(' ')}" width="${viewBox[2]}" height="${viewBox[3]}">${content.flat(6).join('')}</svg>\n`

mkdirSync(`${root}/public/plates`, { recursive: true })
const geometry = {}
for (const [id, draw] of Object.entries({
  'animal-cell': animalCell,
  'lymph-node': lymphNode,
  'leaf-section': leafSection,
  antibody,
  stoma,
})) {
  clipId = 0
  const plate = draw()
  writeFileSync(`${root}/public/plates/${id}.svg`, wrap(plate.viewBox, plate.art))
  for (const [name, art] of Object.entries(plate.layers ?? {})) {
    writeFileSync(`${root}/public/plates/${name}.svg`, wrap(plate.viewBox, art))
  }
  const contour = Object.values(plate.outlines).map((d) => stroke(d, C.line, 4))
  writeFileSync(`${root}/public/plates/${id}-contour.svg`, wrap(plate.viewBox, contour))
  geometry[id] = { viewBox: plate.viewBox, outlines: plate.outlines }
}
writeFileSync(`${root}/lib/data/plate-geometry.json`, `${JSON.stringify(geometry)}\n`)

writeFileSync(
  `${root}/app/icon.svg`,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="${C.carmine}"/><g fill="none" stroke="${C.lit}" stroke-width="2.5" stroke-linecap="round"><circle cx="19" cy="16" r="7"/><path d="M12 16H4"/></g><circle cx="19" cy="16" r="2.8" fill="${C.lit}"/></svg>\n`,
)
