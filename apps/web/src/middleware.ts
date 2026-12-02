import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = request.cookies.get('edunexus_session')?.value;
  const tokenCookie = request.cookies.get('edunexus_access_token')?.value;

  const isAuthPage =
    pathname === '/login' ||
    pathname === '/forgot-password' ||
    pathname === '/reset-password';

  const isProtected =
    pathname.startsWith('/admin') ||
    pathname.startsWith('/teacher') ||
    pathname.startsWith('/student') ||
    pathname.startsWith('/parent') ||
    pathname.startsWith('/portal') ||
    pathname.startsWith('/settings') ||
    pathname === '/profile';

  if (!isProtected && !isAuthPage) {
    return NextResponse.next();
  }

  let session: { userId: string; roles: string[] } | null = null;
  if (sessionCookie) {
    try {
      session = JSON.parse(sessionCookie);
    } catch {
      session = null;
    }
  }

  const isAuthenticated = Boolean(session || tokenCookie);

  // 1. If user is authenticated and attempts to visit login/auth pages, redirect to dashboard
  if (isAuthPage && isAuthenticated && session?.roles) {
    const roles = session.roles;
    if (
      roles.includes('SUPER_ADMIN') ||
      roles.includes('SCHOOL_ADMIN') ||
      roles.includes('PRINCIPAL') ||
      roles.includes('VICE_PRINCIPAL') ||
      roles.includes('ACADEMIC_COORDINATOR') ||
      roles.includes('ACCOUNTANT')
    ) {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
    if (roles.includes('TEACHER') || roles.includes('CLASS_TEACHER')) {
      return NextResponse.redirect(new URL('/teacher', request.url));
    }
    if (roles.includes('PARENT')) {
      return NextResponse.redirect(new URL('/parent', request.url));
    }
    if (roles.includes('STUDENT')) {
      return NextResponse.redirect(new URL('/student', request.url));
    }
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // 2. If attempting to access protected route without valid session, issue server-side 307
  if (isProtected && !isAuthenticated) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 3. Granular Role-Based Access Control (RBAC) at Edge
  if (isProtected && session?.roles) {
    const roles = session.roles;

    // Teacher suite access check
    if (pathname.startsWith('/teacher')) {
      const isTeacher = roles.some((r) =>
        ['TEACHER', 'CLASS_TEACHER', 'SUPER_ADMIN', 'SCHOOL_ADMIN', 'PRINCIPAL'].includes(r),
      );
      if (!isTeacher) {
        return NextResponse.redirect(new URL('/403', request.url));
      }
    }

    // Parent suite access check
    if (pathname.startsWith('/parent')) {
      const isParent = roles.some((r) =>
        ['PARENT', 'SUPER_ADMIN', 'SCHOOL_ADMIN', 'PRINCIPAL'].includes(r),
      );
      if (!isParent) {
        return NextResponse.redirect(new URL('/403', request.url));
      }
    }

    // Student suite access check
    if (pathname.startsWith('/student')) {
      const isStudent = roles.some((r) =>
        ['STUDENT', 'SUPER_ADMIN', 'SCHOOL_ADMIN', 'PRINCIPAL'].includes(r),
      );
      if (!isStudent) {
        return NextResponse.redirect(new URL('/403', request.url));
      }
    }

    // Admin suite access check
    if (pathname.startsWith('/admin')) {
      const isAdmin = roles.some((r) =>
        [
          'SUPER_ADMIN',
          'SCHOOL_ADMIN',
          'PRINCIPAL',
          'VICE_PRINCIPAL',
          'ACADEMIC_COORDINATOR',
          'ACCOUNTANT',
        ].includes(r),
      );
      if (!isAdmin) {
        return NextResponse.redirect(new URL('/403', request.url));
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  runtime: 'nodejs',
  matcher: [
    '/login',
    '/forgot-password',
    '/reset-password',
    '/admin/:path*',
    '/teacher/:path*',
    '/student/:path*',
    '/parent/:path*',
    '/portal/:path*',
    '/settings/:path*',
    '/profile',
  ],
};
