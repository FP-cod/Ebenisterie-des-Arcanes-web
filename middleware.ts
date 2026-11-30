import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Route admin discrète
  if (pathname.startsWith('/accès-privé')) {
    const token = request.cookies.get('admin-token')?.value;
    if (!token) {
      const loginUrl = new URL('/accès-privé/connexion', request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/accès-privé/:path*'],
};