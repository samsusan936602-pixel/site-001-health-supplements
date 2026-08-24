import { NextResponse } from 'next/server';
import { AUTH_COOKIE_NAME, SESSION_TTL_MS } from '@/lib/auth/config';
import { safeReturnPath, verifyCode } from '@/lib/auth/service';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const body = await request.json() as { email?: unknown; code?: unknown; returnTo?: unknown };
    if (typeof body.email !== 'string' || typeof body.code !== 'string') throw new Error('Invalid code.');
    const session = verifyCode({ email: body.email, code: body.code });
    if (!session) return NextResponse.json({ error: 'That code is invalid or has expired.' }, { status: 400, headers: { 'Cache-Control': 'no-store' } });

    const response = NextResponse.json({ ok: true, returnTo: safeReturnPath(body.returnTo) }, { headers: { 'Cache-Control': 'no-store' } });
    response.cookies.set(AUTH_COOKIE_NAME, session.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: SESSION_TTL_MS / 1000,
    });
    return response;
  } catch {
    return NextResponse.json({ error: 'That code is invalid or has expired.' }, { status: 400, headers: { 'Cache-Control': 'no-store' } });
  }
}
