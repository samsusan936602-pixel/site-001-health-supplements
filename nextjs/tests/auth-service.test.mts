import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const directory = mkdtempSync(join(tmpdir(), 'espina-auth-'));
process.env.AUTH_DATABASE_PATH = join(directory, 'auth.db');
process.env.AUTH_TOKEN_PEPPER = 'test-pepper';

const auth = await import('../lib/auth/service.ts');

test.after(async () => {
  const database = await import('../lib/auth/database.ts');
  database.closeAuthDatabase();
  rmSync(directory, { recursive: true, force: true });
});

test('normalizes email and rejects malformed input', () => {
  assert.equal(auth.normalizeEmail('  Customer@Example.COM '), 'customer@example.com');
  assert.throws(() => auth.normalizeEmail('not-an-email'));
});

test('a code can be used once and expires after ten minutes', () => {
  const now = new Date('2026-08-07T12:00:00.000Z');
  const challenge = auth.requestCode({ email: 'buyer@example.com', ip: '198.51.100.1', now });

  assert.equal(auth.verifyCode({ email: challenge.email, code: challenge.code, now }).email, challenge.email);
  assert.equal(auth.verifyCode({ email: challenge.email, code: challenge.code, now }), null);

  const expired = auth.requestCode({ email: 'expired@example.com', ip: '198.51.100.2', now });
  assert.equal(auth.verifyCode({ email: expired.email, code: expired.code, now: new Date(now.getTime() + 10 * 60_000 + 1) }), null);
});

test('five wrong codes lock a challenge and unsafe callback paths resolve to /', () => {
  const now = new Date('2026-08-07T13:00:00.000Z');
  const challenge = auth.requestCode({ email: 'attempts@example.com', ip: '198.51.100.3', now });

  for (let attempt = 0; attempt < 5; attempt += 1) {
    assert.equal(auth.verifyCode({ email: challenge.email, code: '000000', now }), null);
  }
  assert.equal(auth.verifyCode({ email: challenge.email, code: challenge.code, now }), null);
  assert.equal(auth.safeReturnPath('/checkout'), '/checkout');
  assert.equal(auth.safeReturnPath('https://attacker.example'), '/');
  assert.equal(auth.safeReturnPath('//attacker.example'), '/');
});

test('code issuance respects cooldown and session revocation', () => {
  const now = new Date('2026-08-07T14:00:00.000Z');
  const challenge = auth.requestCode({ email: 'session@example.com', ip: '198.51.100.4', now });
  assert.throws(() => auth.requestCode({ email: challenge.email, ip: '198.51.100.4', now }), /Please wait/);

  const verified = auth.verifyCode({ email: challenge.email, code: challenge.code, now });
  assert.ok(verified);
  assert.equal(auth.getSession(verified.token, now)?.email, challenge.email);
  auth.revokeSession(verified.token, now);
  assert.equal(auth.getSession(verified.token, now), null);
});

test('code issuance limits repeated requests from one IP address', () => {
  const now = new Date('2026-08-07T15:00:00.000Z');
  for (let index = 0; index < 20; index += 1) {
    auth.requestCode({ email: `ip-limit-${index}@example.com`, ip: '198.51.100.200', now });
  }
  assert.throws(() => auth.requestCode({ email: 'ip-limit-overflow@example.com', ip: '198.51.100.200', now }), /Please try again later/);
});
