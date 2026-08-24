import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { clientIp, REQUEST_CODE_ACCEPTED_MESSAGE } from '../lib/auth/http.ts';

const root = new URL('../', import.meta.url);
const source = (relative: string) => readFileSync(fileURLToPath(new URL(relative, root)), 'utf8');

test('request code response stays generic and IP extraction takes the first forwarded address', () => {
  assert.equal(REQUEST_CODE_ACCEPTED_MESSAGE, 'If the address can receive email, a code is on its way.');
  assert.equal(clientIp(new Headers({ 'x-forwarded-for': '198.51.100.1, 10.0.0.1' })), '198.51.100.1');
  assert.equal(clientIp(new Headers()), 'unknown');
});

test('authentication routes have no-store responses and secure cookie handling', () => {
  const requestCode = source('app/api/auth/request-code/route.ts');
  const verifyCode = source('app/api/auth/verify-code/route.ts');
  const session = source('app/api/auth/session/route.ts');
  const signOut = source('app/api/auth/sign-out/route.ts');

  assert.match(requestCode, /REQUEST_CODE_ACCEPTED_MESSAGE/);
  assert.match(requestCode, /Cache-Control.*no-store/);
  assert.doesNotMatch(requestCode, /console\.log/);
  assert.match(verifyCode, /httpOnly:\s*true/);
  assert.match(verifyCode, /sameSite:\s*'lax'/);
  assert.match(verifyCode, /secure:\s*process\.env\.NODE_ENV === 'production'/);
  assert.match(session, /authenticated/);
  assert.doesNotMatch(session, /token:/);
  assert.match(signOut, /maxAge:\s*0/);
});

test('email delivery is server-only and uses the verified support sender', () => {
  const brevo = source('lib/email/brevo.ts');
  assert.match(brevo, /process\.env\.BREVO_API_KEY/);
  assert.match(brevo, /support@espinatrade\.com/);
  assert.doesNotMatch(brevo, /NEXT_PUBLIC_BREVO/);
});
