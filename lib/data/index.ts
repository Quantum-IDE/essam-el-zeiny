import type { Category, Grade, LibraryFile, Student, Unit, Video, VideoKind } from '@/lib/types'
import { matches } from '@/lib/search'
import { categories, files, grades, students, units, videos } from './sample'

// The only entry point to data. Replace these bodies with API calls; pages will not change.

export async function getStudent(id: string): Promise<Student | null> {
  return students[id]?.student ?? null
}

export async function getGrades(): Promise<Grade[]> {
  return grades
}

export async function getUnits(grade?: string): Promise<Unit[]> {
  return grade ? units.filter((u) => u.grade.slug === grade) : units
}

function withProgress(record: (typeof videos)[number], studentId: string): Video {
  const watch = students[studentId]?.history.watched.find((w) => w.slug === record.slug)
  return { ...record, status: watch?.status ?? 'not-started', progressSeconds: watch?.progressSeconds ?? 0 }
}

export async function getVideos(
  studentId: string,
  kind: VideoKind,
  { query = '', unit, grade }: { query?: string; unit?: string; grade?: string } = {},
): Promise<Video[]> {
  return videos
    .filter(
      (v) =>
        v.kind === kind &&
        (!unit || v.unit.slug === unit) &&
        (!grade || v.unit.grade.slug === grade) &&
        matches(`${v.title} ${v.unit.name} ${v.unit.grade.name}`, query),
    )
    .map((v) => withProgress(v, studentId))
}

export async function getVideo(studentId: string, kind: VideoKind, slug: string): Promise<Video | null> {
  const record = videos.find((v) => v.kind === kind && v.slug === slug)
  return record ? withProgress(record, studentId) : null
}

export async function getRelatedVideo(studentId: string, video: Video): Promise<Video | null> {
  const record = videos.find((v) => v.slug === video.relatedSlug)
  return record ? withProgress(record, studentId) : null
}

export async function getFollowingVideo(studentId: string, video: Video): Promise<Video | null> {
  const series = videos.filter((v) => v.kind === video.kind)
  const following = series[series.findIndex((v) => v.slug === video.slug) + 1]
  return following ? withProgress(following, studentId) : null
}

export async function getRecentVideos(studentId: string, limit: number): Promise<Video[]> {
  const watched = students[studentId]?.history.watched ?? []
  return watched
    .slice(0, limit)
    .flatMap((w) => videos.filter((v) => v.slug === w.slug))
    .map((v) => withProgress(v, studentId))
}

export async function getCategories(): Promise<Category[]> {
  return categories
}

export async function getFiles(query = ''): Promise<LibraryFile[]> {
  return files.filter((f) => matches(f.title, query))
}

export async function getFile(slug: string): Promise<LibraryFile | null> {
  return files.find((f) => f.slug === slug) ?? null
}

export async function getLastFile(studentId: string): Promise<LibraryFile | null> {
  const slug = students[studentId]?.history.lastFileSlug
  return slug ? getFile(slug) : null
}
