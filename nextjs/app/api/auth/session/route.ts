import { NextResponse } from 'next/server';
import { AUTH_COOKIE_NAME } from '@/lib/auth/config';
import { getSession } from '@/lib/auth/service';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  const token = request.headers.get('cookie')?.match(new RegExp(`(?:^|;\\s*)${AUTH_COOKIE_NAME}=([^;]+)`))?.[1];
  const session = getSession(token);
  return NextResponse.json(session ? { authenticated: true, email: session.email } : { authenticated: false }, {
    headers: { 'Cache-Control': 'no-store' },
  });
}
