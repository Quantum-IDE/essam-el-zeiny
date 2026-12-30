import { assetPath } from '@/lib/asset'
import type { Category, Grade, LibraryFile, Student, Unit, Video, WatchStatus } from '@/lib/types'
import { crops } from './plates'

const grade = (slug: string, name: string, short: string): Grade => ({ slug, name, short })

export const grades: Grade[] = [
  grade('prep-1', 'الصف الأول الإعدادي', 'أولى إعدادي'),
  grade('prep-2', 'الصف الثاني الإعدادي', 'ثانية إعدادي'),
  grade('prep-3', 'الصف الثالث الإعدادي', 'ثالثة إعدادي'),
  grade('sec-1', 'الصف الأول الثانوي', 'أولى ثانوي'),
  grade('sec-2', 'الصف الثاني الثانوي', 'ثانية ثانوي'),
  grade('sec-3', 'الصف الثالث الثانوي', 'ثالثة ثانوي'),
]

const [prep1, prep2, prep3, sec1, sec2, sec3] = grades

const unit = (slug: string, name: string, grade: Grade): Unit => ({ slug, name, grade, isSample: true })

const prep1Cell = unit('prep-1-unit-1', 'الخلية في الكائنات الحية', prep1)
const prep1Body = unit('prep-1-unit-2', 'جسم الإنسان وأجهزته', prep1)
const prep2Repro = unit('prep-2-unit-1', 'التكاثر في الكائنات الحية', prep2)
const prep2Relations = unit('prep-2-unit-2', 'العلاقات بين الكائنات الحية', prep2)
const prep3Nervous = unit('prep-3-unit-1', 'الجهاز العصبي والحركة', prep3)
const prep3Genetics = unit('prep-3-unit-2', 'الوراثة والصفات الوراثية', prep3)
const sec1Intro = unit('sec-1-unit-1', 'مدخل إلى علم الأحياء والخلية', sec1)
const sec1Nutrition = unit('sec-1-unit-2', 'التغذية عند الكائنات الحية', sec1)
const sec1Transport = unit('sec-1-unit-3', 'النقل عند الكائنات الحية', sec1)
const sec3Support = unit('sec-3-unit-1', 'الدعامة والحركة في الإنسان', sec3)
const sec3Reproduction = unit('sec-3-unit-2', 'التكاثر والتناسل', sec3)
const sec3Integration = unit('sec-3-unit-3', 'التكامل بين أجهزة الجسم', sec3)

const [one, two, three] = [
  unit('unit-1', 'الوحدة الأولى', sec2),
  unit('unit-2', 'الوحدة الثانية', sec2),
  unit('unit-3', 'الوحدة الثالثة', sec2),
]
const four = unit('unit-4', 'الوحدة الرابعة', sec2)

export const units: Unit[] = [
  prep1Cell,
  prep1Body,
  prep2Repro,
  prep2Relations,
  prep3Nervous,
  prep3Genetics,
  sec1Intro,
  sec1Nutrition,
  sec1Transport,
  one,
  two,
  three,
  four,
  sec3Support,
  sec3Reproduction,
  sec3Integration,
]

type VideoRecord = Omit<Video, 'status' | 'progressSeconds'>

const video = (
  record: Pick<VideoRecord, 'slug' | 'kind' | 'title' | 'unit' | 'order' | 'durationSeconds' | 'crop'> & Partial<VideoRecord>,
): VideoRecord => ({ source: null, captions: null, relatedSlug: null, isSample: true, ...record })

const minutes = (m: number, s = 0) => m * 60 + s

/** A linked explain/solve pair for the grades beyond the fully seeded second-secondary sample. */
const pair = (base: string, unit: Unit, order: number, title: string, crop: VideoRecord['crop']): VideoRecord[] => [
  video({ slug: `${base}-lesson`, kind: 'explain', title, unit, order, durationSeconds: minutes(34), crop, relatedSlug: `${base}-solution` }),
  video({ slug: `${base}-solution`, kind: 'solve', title: `حل ${title}`, unit, order, durationSeconds: minutes(16), crop, relatedSlug: `${base}-lesson` }),
]

export const videos: VideoRecord[] = [
  video({ slug: 'unit-1-lesson-1', kind: 'explain', title: 'الدرس الأول', unit: one, order: 1, durationSeconds: minutes(41, 5), crop: crops.nucleus, relatedSlug: 'unit-1-solution-1' }),
  video({ slug: 'unit-1-lesson-2', kind: 'explain', title: 'الدرس الثاني: خلايا T-helper والمستضد MHC-II', unit: one, order: 2, durationSeconds: minutes(36, 40), crop: crops.antibody, relatedSlug: 'unit-1-solution-2' }),
  video({ slug: 'unit-1-lesson-3', kind: 'explain', title: 'الدرس الثالث', unit: one, order: 3, durationSeconds: minutes(48, 20), crop: crops.cortex, relatedSlug: 'unit-1-solution-3' }),
  video({ slug: 'unit-1-lesson-4', kind: 'explain', title: 'الدرس الرابع', unit: one, order: 4, durationSeconds: 12, crop: crops.golgi, source: assetPath('/media/sample-clip.mp4') }),
  video({ slug: 'unit-2-lesson-1', kind: 'explain', title: 'الدرس الأول', unit: two, order: 1, durationSeconds: minutes(39, 12), crop: crops.palisade, relatedSlug: 'unit-2-solution-1' }),
  video({ slug: 'unit-2-lesson-2', kind: 'explain', title: 'الدرس الثاني', unit: two, order: 2, durationSeconds: minutes(52, 30), crop: crops.vein, relatedSlug: 'unit-2-solution-2' }),
  video({ slug: 'unit-2-lesson-3', kind: 'explain', title: 'الدرس الثالث: عنوان تجريبي طويل يختبر ظهور العناوين الممتدة على أكثر من سطر في شاشة الهاتف', unit: two, order: 3, durationSeconds: minutes(44), crop: crops.guardCells }),
  video({ slug: 'unit-2-lesson-4', kind: 'explain', title: 'الدرس الرابع', unit: two, order: 4, durationSeconds: minutes(33, 48), crop: crops.stoma }),
  video({ slug: 'unit-3-lesson-1', kind: 'explain', title: 'الدرس الأول', unit: three, order: 1, durationSeconds: minutes(61, 10), crop: crops.reticulum, relatedSlug: 'unit-3-solution-1' }),
  video({ slug: 'unit-3-lesson-2', kind: 'explain', title: 'الدرس الثاني', unit: three, order: 2, durationSeconds: minutes(37, 25), crop: crops.mitochondrion }),
  video({ slug: 'unit-3-lesson-3', kind: 'explain', title: 'الدرس الثالث', unit: three, order: 3, durationSeconds: minutes(42, 50), crop: crops.centrosome }),
  video({ slug: 'unit-3-lesson-4', kind: 'explain', title: 'الدرس الرابع', unit: three, order: 4, durationSeconds: minutes(46, 35), crop: crops.hilum }),

  video({ slug: 'unit-1-solution-1', kind: 'solve', title: 'حل الدرس الأول', unit: one, order: 1, durationSeconds: minutes(18, 24), crop: crops.nucleus, relatedSlug: 'unit-1-lesson-1' }),
  video({ slug: 'unit-1-solution-2', kind: 'solve', title: 'حل الدرس الثاني', unit: one, order: 2, durationSeconds: minutes(22, 10), crop: crops.antibody, relatedSlug: 'unit-1-lesson-2' }),
  video({ slug: 'unit-1-solution-3', kind: 'solve', title: 'حل الدرس الثالث', unit: one, order: 3, durationSeconds: minutes(15, 45), crop: crops.cortex, relatedSlug: 'unit-1-lesson-3' }),
  video({ slug: 'unit-1-solution-4', kind: 'solve', title: 'حل أسئلة الوحدة الأولى', unit: one, order: 4, durationSeconds: minutes(64, 30), crop: crops.golgi }),
  video({ slug: 'unit-2-solution-1', kind: 'solve', title: 'حل الدرس الأول', unit: two, order: 1, durationSeconds: minutes(19, 8), crop: crops.palisade, relatedSlug: 'unit-2-lesson-1' }),
  video({ slug: 'unit-2-solution-2', kind: 'solve', title: 'حل الدرس الثاني', unit: two, order: 2, durationSeconds: minutes(25, 55), crop: crops.vein, relatedSlug: 'unit-2-lesson-2' }),
  video({ slug: 'unit-2-solution-3', kind: 'solve', title: 'حل أسئلة الوحدة الثانية: عنوان تجريبي طويل لاختبار الجدول', unit: two, order: 3, durationSeconds: minutes(58), crop: crops.guardCells }),
  video({ slug: 'unit-3-solution-1', kind: 'solve', title: 'حل الدرس الأول', unit: three, order: 1, durationSeconds: minutes(21, 37), crop: crops.reticulum, relatedSlug: 'unit-3-lesson-1' }),
  video({ slug: 'unit-3-solution-2', kind: 'solve', title: 'حل الدرس الثاني', unit: three, order: 2, durationSeconds: minutes(17, 20), crop: crops.mitochondrion }),
  video({ slug: 'unit-3-solution-3', kind: 'solve', title: 'حل أسئلة الوحدة الثالثة', unit: three, order: 3, durationSeconds: minutes(70, 15), crop: crops.hilum }),

  ...pair('prep-1-cell', prep1Cell, 1, 'الخلية', crops.nucleus),
  ...pair('prep-3-nervous', prep3Nervous, 1, 'الجهاز العصبي', crops.reticulum),
  ...pair('sec-1-cell', sec1Intro, 1, 'الخلية والتركيب الحيوي', crops.golgi),
  ...pair('sec-1-nutrition', sec1Nutrition, 2, 'التغذية وبناء الغذاء', crops.palisade),
  ...pair('sec-3-support', sec3Support, 1, 'الدعامة والحركة', crops.mitochondrion),
  ...pair('sec-3-reproduction', sec3Reproduction, 2, 'التكاثر والتناسل', crops.centrosome),
]

const books: Category = { slug: 'books', name: 'كتب' }
const documents: Category = { slug: 'pdf', name: 'ملفات PDF' }

/** Sample taxonomy: the owner has not confirmed the real categories. */
export const categories: Category[] = [books, documents]

const file = (record: Omit<LibraryFile, 'source' | 'isSample'>): LibraryFile => ({ source: null, isSample: true, ...record })
const megabytes = (n: number) => n * 1024 * 1024

export const files: LibraryFile[] = [
  file({ slug: 'book-unit-1', title: 'كتاب الوحدة الأولى', category: books, pages: 96, sizeBytes: megabytes(14.2), cover: 'carmine' }),
  file({ slug: 'book-unit-2', title: 'كتاب الوحدة الثانية', category: books, pages: 112, sizeBytes: megabytes(17.6), cover: 'ink' }),
  file({ slug: 'book-unit-3', title: 'كتاب الوحدة الثالثة', category: books, pages: 88, sizeBytes: megabytes(12.9), cover: 'line' }),
  file({ slug: 'unit-1-lesson-1', title: 'ملف الدرس الأول', category: documents, pages: 11, sizeBytes: megabytes(2.1), cover: 'lit' }),
  file({ slug: 'unit-1-lesson-2', title: 'ملف الدرس الثاني: خلايا T-helper والمستضد MHC-II', category: documents, pages: 8, sizeBytes: megabytes(1.4), cover: 'carmine' }),
  file({ slug: 'unit-1-questions', title: 'أسئلة الوحدة الأولى', category: documents, pages: 24, sizeBytes: megabytes(3.8), cover: 'ink' }),
  file({ slug: 'unit-2-questions', title: 'أسئلة الوحدة الثانية', category: documents, pages: 2, sizeBytes: 640 * 1024, cover: 'line' }),
  file({ slug: 'long-title', title: 'ملف تجريبي بعنوان طويل يختبر ظهور أسماء الملفات الممتدة على أكثر من سطر', category: documents, pages: 1, sizeBytes: 210 * 1024, cover: 'lit' }),
]

type Watch = { slug: string; status: Exclude<WatchStatus, 'not-started'>; progressSeconds: number }
/** Most recent first. */
type History = { watched: Watch[]; lastFileSlug: string | null }

const done = (slug: string): Watch => ({
  slug,
  status: 'done',
  progressSeconds: videos.find((v) => v.slug === slug)?.durationSeconds ?? 0,
})
const watching = (slug: string, progressSeconds: number): Watch => ({ slug, status: 'watching', progressSeconds })

export const students: Record<string, { student: Student; history: History }> = {
  default: {
    student: { id: 'default', name: 'أحمد شوقي', firstName: 'أحمد', username: 'ahmed.shawky', email: 'ahmed.shawky@example.com', grade: sec3, level: 3, points: 340, levelProgress: 0.6, lastActivity: '2026-12-28T19:40:00Z', isSample: true },
    history: {
      watched: [
        watching('unit-1-lesson-3', minutes(22, 10)),
        done('unit-1-solution-2'),
        done('unit-1-lesson-2'),
        watching('unit-1-solution-3', minutes(4, 30)),
        done('unit-1-solution-1'),
        done('unit-1-lesson-1'),
      ],
      lastFileSlug: 'book-unit-1',
    },
  },
  new: {
    student: { id: 'new', name: 'يوسف', firstName: 'يوسف', username: 'new', email: 'youssef.hassan@example.com', grade: sec1, level: 1, points: 0, levelProgress: 0, lastActivity: null, isSample: true },
    history: { watched: [], lastFileSlug: null },
  },
  complete: {
    student: { id: 'complete', name: 'عبد الرحمن محمد عبد المنعم الشرقاوي', firstName: 'عبد الرحمن', username: 'complete', email: 'abdelrahman.elsherkawy@example.com', grade: sec2, level: 7, points: 1203, levelProgress: 1, lastActivity: '2026-12-29T21:05:00Z', isSample: true },
    history: { watched: [...videos].reverse().map((v) => done(v.slug)), lastFileSlug: 'unit-2-questions' },
  },
}
