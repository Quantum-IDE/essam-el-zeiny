import { DEMO_COOKIE } from '@/lib/demo-cookie'

const demoStudents = ['new', 'complete']

/** Client-side demo session for static hosting (GitHub Pages). */
export async function startDemoSession(username: string): Promise<{ ok: boolean }> {
  const name = String(username).trim().toLowerCase()
  if (!name || name === 'error') return { ok: false }
  const id = demoStudents.includes(name) ? name : 'default'
  if (typeof document !== 'undefined') {
    document.cookie = `${DEMO_COOKIE}=${id}; path=/; SameSite=Lax`
  }
  return { ok: true }
}

export async function endDemoSession(): Promise<void> {
  if (typeof document !== 'undefined') {
    document.cookie = `${DEMO_COOKIE}=; path=/; max-age=0; SameSite=Lax`
    const base = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
    window.location.href = `${base}/`
  }
}
