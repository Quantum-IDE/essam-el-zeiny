import { NextResponse, type NextRequest } from 'next/server'
import { DEMO_COOKIE } from '@/lib/demo-cookie'

/** Demo navigation only: sends visitors without a sample session to the login page. */
export function proxy(request: NextRequest) {
  if (request.cookies.has(DEMO_COOKIE)) return NextResponse.next()
  return NextResponse.redirect(new URL('/login', request.url))
}

export const config = {
  matcher: ['/home', '/explain/:path*', '/solve/:path*', '/library/:path*', '/immune', '/profile', '/level'],
}
