const LOCALE = 'ar-EG-u-nu-arab'

const integer = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 0 })
const twoDigits = new Intl.NumberFormat(LOCALE, { minimumIntegerDigits: 2, useGrouping: false })
const oneDecimal = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 1 })
const plural = new Intl.PluralRules('ar-EG')
const day = new Intl.DateTimeFormat(LOCALE, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Africa/Cairo' })

export const formatNumber = (value: number) => integer.format(value)

export function formatClock(seconds: number): string {
  const total = Math.max(0, Math.round(seconds))
  const hours = Math.floor(total / 3600)
  const rest = [Math.floor(total / 60) % 60, total % 60].map((n) => twoDigits.format(n)).join(':')
  return hours ? `${integer.format(hours)}:${rest}` : rest
}

export const formatDay = (iso: string) => day.format(new Date(iso))

export function formatSize(bytes: number): string {
  const megabytes = bytes / 1024 / 1024
  return megabytes >= 1 ? `${oneDecimal.format(megabytes)} ميجابايت` : `${integer.format(bytes / 1024)} كيلوبايت`
}

type Noun = { one: string; two: string; few: string; many: string; other: string }

const nouns = {
  point: { one: 'نقطة واحدة', two: 'نقطتان', few: 'نقاط', many: 'نقطة', other: 'نقطة' },
  page: { one: 'صفحة واحدة', two: 'صفحتان', few: 'صفحات', many: 'صفحة', other: 'صفحة' },
  label: { one: 'بيان واحد', two: 'بيانان', few: 'بيانات', many: 'بيانًا', other: 'بيان' },
  lesson: { one: 'درس واحد', two: 'درسان', few: 'دروس', many: 'درسًا', other: 'درس' },
  file: { one: 'ملف واحد', two: 'ملفان', few: 'ملفات', many: 'ملفًا', other: 'ملف' },
} satisfies Record<string, Noun>

export function formatCount(value: number, noun: keyof typeof nouns): string {
  const forms: Noun = nouns[noun]
  const rule = plural.select(value)
  if (rule === 'one' || rule === 'two') return forms[rule]
  return `${integer.format(value)} ${rule === 'zero' ? forms.other : forms[rule]}`
}
