import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('edunexus_access_token')?.value;

    // Notify backend to revoke active database session
    if (token) {
      try {
        const apiBaseUrl =
          process.env.API_URL || process.env.API_BASE_URL || 'http://localhost:4000';
        const normalizedBaseUrl = apiBaseUrl.endsWith('/') ? apiBaseUrl : `${apiBaseUrl}/`;
        await fetch(new URL('api/v1/auth/logout', normalizedBaseUrl), {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
      } catch {
        // Backend offline or unreachable; proceed with client cookie cleanup
      }
    }

    // Clear all session cookies
    cookieStore.delete('edunexus_access_token');
    cookieStore.delete('edunexus_refresh_token');
    cookieStore.delete('edunexus_session');

    return NextResponse.json({ success: true, message: 'Logged out successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Logout failed' }, { status: 500 });
  }
}
