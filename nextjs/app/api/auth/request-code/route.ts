import { NextResponse } from 'next/server';
import { clientIp, REQUEST_CODE_ACCEPTED_MESSAGE } from '@/lib/auth/http';
import { discardChallenge, requestCode } from '@/lib/auth/service';
import { sendBrevoEmail } from '@/lib/email/brevo';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const body = await request.json() as { email?: unknown };
    if (typeof body.email !== 'string') throw new Error('Enter a valid email address.');
    const challenge = requestCode({ email: body.email, ip: clientIp(request.headers) });
    try {
      await sendBrevoEmail({
        to: [{ email: challenge.email }],
        subject: 'Your Espina Trade verification code',
        textContent: `Your Espina Trade verification code is ${challenge.code}. It expires in 10 minutes. If you did not request it, you can ignore this email.`,
        htmlContent: `<p>Your Espina Trade verification code is <strong>${challenge.code}</strong>.</p><p>It expires in 10 minutes. If you did not request it, you can ignore this email.</p>`,
        tags: ['account-verification'],
        senderName: 'Espina Trade Accounts',
      });
    } catch {
      discardChallenge(challenge.challengeId);
      return NextResponse.json({ error: 'We could not send a code right now. Please try again.' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
    }
    return NextResponse.json({ ok: true, message: REQUEST_CODE_ACCEPTED_MESSAGE }, { status: 202, headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    const message = error instanceof Error && /valid email|Please wait|try again later/.test(error.message)
      ? error.message : 'We could not start sign-in. Please try again.';
    return NextResponse.json({ error: message }, { status: 400, headers: { 'Cache-Control': 'no-store' } });
  }
}
