export type Point = readonly [x: number, y: number]
export type Rect = readonly [x: number, y: number, width: number, height: number]

export type PlateId = 'lymph-node' | 'stoma' | 'leaf-section' | 'animal-cell' | 'antibody'

export type Structure = {
  id: string
  order: number
  name: string
  /** Coordinates inside the plate viewBox. The first is the default target. */
  anchors: readonly [Point, ...Point[]]
  side: 'left' | 'right'
}

export type Plate = {
  id: PlateId
  title: string
  viewBox: Rect
  structures: readonly Structure[]
  outlines: Record<string, string>
}

export type PlateCrop = {
  plate: PlateId
  view: Rect
  structures: readonly { id: string; anchor?: number }[]
}

export type PointerState = 'silent' | 'indicated' | 'labelled' | 'upcoming'

export type WatchStatus = 'not-started' | 'watching' | 'done'

export type Grade = { slug: string; name: string; short: string }

export type Unit = { slug: string; name: string; grade: Grade; isSample: true }

export type VideoKind = 'explain' | 'solve'

export type Video = {
  slug: string
  kind: VideoKind
  title: string
  unit: Unit
  order: number
  durationSeconds: number
  status: WatchStatus
  progressSeconds: number
  source: string | null
  captions: string | null
  crop: PlateCrop
  relatedSlug: string | null
  isSample: true
}

export type Category = { slug: string; name: string }

export type LibraryFile = {
  slug: string
  title: string
  category: Category
  pages: number
  sizeBytes: number
  source: string | null
  cover: 'carmine' | 'ink' | 'line' | 'lit'
  isSample: true
}

export type Student = {
  id: string
  name: string
  firstName: string
  username: string
  email: string
  grade: Grade
  level: number
  points: number
  /** 0 to 1, supplied by the data. The interface never calculates it. */
  levelProgress: number
  lastActivity: string | null
  isSample: true
}
