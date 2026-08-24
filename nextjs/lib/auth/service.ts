import { createHmac, randomBytes, randomInt, randomUUID, timingSafeEqual } from 'node:crypto';
import {
  CODE_TTL_MS,
  MAX_CODE_ATTEMPTS,
  MAX_SENDS_PER_HOUR,
  MAX_SENDS_PER_IP_PER_HOUR,
  RESEND_COOLDOWN_MS,
  SESSION_TTL_MS,
  authConfig,
} from './config.ts';
import { getAuthDatabase } from './database.ts';

type ClockInput = { now?: Date };
type User = { id: string; email: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function timestamp(now?: Date) {
  return (now ?? new Date()).getTime();
}

function digest(value: string) {
  return createHmac('sha256', authConfig().tokenPepper).update(value).digest('hex');
}

function equalDigest(left: string, right: string) {
  const leftBuffer = Buffer.from(left, 'hex');
  const rightBuffer = Buffer.from(right, 'hex');
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

export function normalizeEmail(value: string) {
  const email = value.trim().toLowerCase();
  if (!EMAIL_PATTERN.test(email) || email.length > 254) throw new Error('Enter a valid email address.');
  return email;
}

export function safeReturnPath(value: unknown) {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//') || value.includes('\\')) return '/';
  return value;
}

export function requestCode({ email: input, ip, now }: { email: string; ip: string } & ClockInput) {
  const email = normalizeEmail(input);
  const current = timestamp(now);
  const db = getAuthDatabase();
  const recent = db.prepare('SELECT sent_at FROM login_challenges WHERE email = ? ORDER BY sent_at DESC LIMIT 1').get(email) as { sent_at?: number } | undefined;
  if (recent?.sent_at && current - recent.sent_at < RESEND_COOLDOWN_MS) throw new Error('Please wait before requesting another code.');

  const hourly = db.prepare('SELECT COUNT(*) AS count FROM login_challenges WHERE email = ? AND sent_at > ?').get(email, current - 60 * 60_000) as { count: number };
  if (hourly.count >= MAX_SENDS_PER_HOUR) throw new Error('Please try again later.');
  const ipDigest = digest(`ip:${ip}`);
  const ipHourly = db.prepare('SELECT COUNT(*) AS count FROM login_challenges WHERE ip_digest = ? AND sent_at > ?').get(ipDigest, current - 60 * 60_000) as { count: number };
  if (ipHourly.count >= MAX_SENDS_PER_IP_PER_HOUR) throw new Error('Please try again later.');

  const code = String(randomInt(100_000, 1_000_000));
  const challengeId = randomUUID();
  db.prepare(`INSERT INTO login_challenges (id, email, code_digest, expires_at, attempts, sent_at, ip_digest)
    VALUES (?, ?, ?, ?, 0, ?, ?)`)
    .run(challengeId, email, digest(`code:${code}`), current + CODE_TTL_MS, current, ipDigest);
  return { challengeId, email, code };
}

export function discardChallenge(challengeId: string) {
  getAuthDatabase().prepare('DELETE FROM login_challenges WHERE id = ? AND consumed_at IS NULL').run(challengeId);
}

export function verifyCode({ email: input, code, now }: { email: string; code: string } & ClockInput): ({ email: string; token: string } & User) | null {
  const email = normalizeEmail(input);
  if (!/^\d{6}$/.test(code)) return null;
  const current = timestamp(now);
  const db = getAuthDatabase();
  db.exec('BEGIN IMMEDIATE');
  try {
    const challenge = db.prepare(`SELECT id, code_digest, expires_at, attempts, consumed_at
      FROM login_challenges WHERE email = ? ORDER BY sent_at DESC LIMIT 1`).get(email) as {
        id: string; code_digest: string; expires_at: number; attempts: number; consumed_at: number | null;
      } | undefined;
    if (!challenge || challenge.consumed_at || challenge.expires_at <= current || challenge.attempts >= MAX_CODE_ATTEMPTS) {
      db.exec('COMMIT');
      return null;
    }
    if (!equalDigest(challenge.code_digest, digest(`code:${code}`))) {
      db.prepare('UPDATE login_challenges SET attempts = attempts + 1 WHERE id = ?').run(challenge.id);
      db.exec('COMMIT');
      return null;
    }

    db.prepare('UPDATE login_challenges SET consumed_at = ? WHERE id = ?').run(current, challenge.id);
    const userId = randomUUID();
    db.prepare(`INSERT INTO users (id, email, created_at, last_login_at) VALUES (?, ?, ?, ?)
      ON CONFLICT(email) DO UPDATE SET last_login_at = excluded.last_login_at`).run(userId, email, current, current);
    const user = db.prepare('SELECT id, email FROM users WHERE email = ?').get(email) as User;
    const token = randomBytes(32).toString('base64url');
    db.prepare(`INSERT INTO sessions (id, token_digest, user_id, created_at, expires_at)
      VALUES (?, ?, ?, ?, ?)`).run(randomUUID(), digest(`session:${token}`), user.id, current, current + SESSION_TTL_MS);
    db.exec('COMMIT');
    return { ...user, token };
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

export function getSession(token: string | undefined, now?: Date) {
  if (!token) return null;
  const current = timestamp(now);
  const row = getAuthDatabase().prepare(`SELECT users.email FROM sessions JOIN users ON users.id = sessions.user_id
    WHERE sessions.token_digest = ? AND sessions.revoked_at IS NULL AND sessions.expires_at > ?`).get(digest(`session:${token}`), current) as { email: string } | undefined;
  return row ?? null;
}

export function revokeSession(token: string | undefined, now?: Date) {
  if (!token) return;
  getAuthDatabase().prepare('UPDATE sessions SET revoked_at = ? WHERE token_digest = ? AND revoked_at IS NULL')
    .run(timestamp(now), digest(`session:${token}`));
}
