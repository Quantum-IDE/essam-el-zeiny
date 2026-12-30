import type { VideoKind, WatchStatus } from '@/lib/types'

export const siteName = 'عصام الزيني'

/** The platform currently serves only the third-secondary grade. */
export const platformGradeSlug = 'sec-3'

export const nav = {
  home: { href: '/home', label: 'الرئيسية' },
  explain: { href: '/explain', label: 'الشرح' },
  solve: { href: '/solve', label: 'الحل' },
  library: { href: '/library', label: 'المكتبة' },
  immune: { href: '/immune', label: 'الجهاز المناعي' },
  profile: { href: '/profile', label: 'ملفي' },
  level: { href: '/level', label: 'مستواي' },
  login: { href: '/login', label: 'تسجيل الدخول' },
} as const

export const statusLabel: Record<WatchStatus, string> = {
  'not-started': 'لم يبدأ',
  watching: 'قيد المشاهدة',
  done: 'اكتمل',
}

export const upcomingLabel = 'قيد الإعداد'
export const retryLabel = 'حاول مرة أخرى'
export const clearSearchLabel = 'امسح البحث'

export const videoHref = ({ kind, slug }: { kind: VideoKind; slug: string }) => `/${kind}/${slug}`
