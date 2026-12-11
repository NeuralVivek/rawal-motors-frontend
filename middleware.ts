import { NextRequest, NextResponse } from 'next/server';

const trailingSlashPaths = new Set([
  '/scrap-sell',
  '/car-scrap-buyers-in-gurugram',
  '/scrap-car-buyers-near-me',
  '/accident-car-scrap-buyers',
]);

const redirectPaths = new Map([
  ['/car-scrap-buyers-in-delhi', '/scrap-sell/'],
]);

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const redirectPath = redirectPaths.get(normalizedPath);

  if (redirectPath) {
    const destination = new URL(request.url);
    destination.pathname = redirectPath;
    return NextResponse.redirect(destination, 301);
  }

  const canonicalPath = trailingSlashPaths.has(normalizedPath)
    ? `${normalizedPath}/`
    : normalizedPath;

  if (pathname !== canonicalPath) {
    const destination = new URL(request.url);
    destination.pathname = canonicalPath;
    return NextResponse.redirect(destination, trailingSlashPaths.has(normalizedPath) ? 301 : 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api/|_next/|uploads/|favicon.ico).*)'],
};
