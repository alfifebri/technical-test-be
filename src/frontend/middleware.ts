import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(req: NextRequest) {
  const token = req.cookies.get('fb_token')?.value || req.headers.get('authorization')

  // Kalau belum login dan bukan di halaman login
  if (!token && !req.nextUrl.pathname.startsWith('/login')) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  // Kalau udah login tapi masih di /login, redirect ke /products
  if (token && req.nextUrl.pathname === '/login') {
    return NextResponse.redirect(new URL('/products', req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/', '/login', '/products/:path*'],
}
