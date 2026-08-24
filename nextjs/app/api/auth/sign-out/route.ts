import { NextResponse } from 'next/server';
import { AUTH_COOKIE_NAME } from '@/lib/auth/config';
import { revokeSession } from '@/lib/auth/service';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const token = request.headers.get('cookie')?.match(new RegExp(`(?:^|;\\s*)${AUTH_COOKIE_NAME}=([^;]+)`))?.[1];
  revokeSession(token);
  const response = NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } });
  response.cookies.set(AUTH_COOKIE_NAME, '', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 0 });
  return response;
}
