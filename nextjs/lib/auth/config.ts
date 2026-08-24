export const AUTH_COOKIE_NAME = 'espina_session';
export const CODE_TTL_MS = 10 * 60_000;
export const SESSION_TTL_MS = 30 * 24 * 60 * 60_000;
export const MAX_CODE_ATTEMPTS = 5;
export const RESEND_COOLDOWN_MS = 60_000;
export const MAX_SENDS_PER_HOUR = 5;
export const MAX_SENDS_PER_IP_PER_HOUR = 20;

export function authConfig() {
  const tokenPepper = process.env.AUTH_TOKEN_PEPPER ?? '';
  if (process.env.NODE_ENV === 'production' && !tokenPepper) {
    throw new Error('Authentication is not configured.');
  }

  return {
    databasePath: process.env.AUTH_DATABASE_PATH ?? '/var/lib/espinatrade/auth.db',
    tokenPepper: tokenPepper || 'development-only-pepper',
  };
}
