import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { accessToken, refreshToken, user } = body;

    if (!user || !user.roles) {
      return NextResponse.json({ error: 'Invalid user payload' }, { status: 400 });
    }

    const cookieStore = await cookies();

    // Store access token in HTTP-only cookie
    if (accessToken) {
      cookieStore.set('edunexus_access_token', accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 15, // 15 minutes
      });
    }

    // Store refresh token in HTTP-only cookie
    if (refreshToken) {
      cookieStore.set('edunexus_refresh_token', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7, // 7 days
      });
    }

    // Store user session info for Edge middleware & UI access
    cookieStore.set(
      'edunexus_session',
      JSON.stringify({
        userId: user.id || user.userId || 'usr-demo',
        schoolId: user.schoolId || 'school-menelik',
        username: user.username || 'user',
        roles: Array.isArray(user.roles) ? user.roles : [user.role || 'STUDENT'],
      }),
      {
        httpOnly: false,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7, // 7 days
      },
    );

    return NextResponse.json({ success: true, user });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to establish session' }, { status: 500 });
  }
}
