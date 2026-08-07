import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { jwtVerify } from 'jose'

const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'dev-secret-change-in-production-min-32-chars!!'
)

const COOKIE_NAME = 'admin_token'

function unauthorized(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/api/admin')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  return NextResponse.redirect(new URL('/admin/login', request.url))
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname === '/admin/login' || pathname === '/api/admin/login') {
    return NextResponse.next()
  }

  const token = request.cookies.get(COOKIE_NAME)?.value

  if (!token) {
    return unauthorized(request)
  }

  try {
    await jwtVerify(token, SECRET)
    return NextResponse.next()
  } catch {
    return unauthorized(request)
  }
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
}
