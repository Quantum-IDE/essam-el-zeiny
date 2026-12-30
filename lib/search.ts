/** Ignores diacritics, tatweel and letter case, and treats the alef forms as equal. */
export function normalize(text: string): string {
  return text
    .replace(/[\u064B-\u0655\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}

export function matches(text: string, query: string): boolean {
  const haystack = normalize(text)
  return normalize(query)
    .split(' ')
    .every((word) => haystack.includes(word))
}

export type SearchParams = Promise<Record<string, string | string[] | undefined>>

export async function readParams<K extends string>(params: SearchParams, keys: readonly K[]): Promise<Record<K, string>> {
  const all = await params
  return Object.fromEntries(
    keys.map((key) => {
      const value = all[key]
      return [key, (Array.isArray(value) ? value[0] : value) ?? '']
    }),
  ) as Record<K, string>
}

export function hrefWith(path: string, params: Record<string, string>): string {
  const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value))
  return query.size ? `${path}?${query}` : path
}
