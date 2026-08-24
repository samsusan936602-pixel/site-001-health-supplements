# Passwordless Customer Account Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an optional, email-code-based customer account entry point without collecting passwords or disrupting guest checkout.

**Architecture:** Next.js node runtime routes own all authentication decisions. Node 22's built-in SQLite stores users, code challenges, and opaque server-side sessions at an EC2-only path; Brevo sends the code from the existing verified support address. The browser receives only generic messages and an HttpOnly session cookie.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript, Node 22 `node:sqlite`, Node `crypto`, Brevo transactional email, Node test runner, Playwright.

---

## File structure

- Create `lib/auth/config.ts`: validated defaults and cookie/database configuration.
- Create `lib/auth/database.ts`: private SQLite schema initialization and query helpers.
- Create `lib/auth/service.ts`: email normalization, challenge issuance/verification, session lifecycle, and safe redirect handling.
- Create `lib/auth/http.ts`: request IP extraction and generic no-store API responses.
- Create `lib/email/brevo.ts`: private reusable Brevo transaction-mail sender.
- Create `app/api/auth/request-code/route.ts`, `verify-code/route.ts`, `session/route.ts`, and `sign-out/route.ts`: node runtime API surface.
- Create `components/auth/AccountForm.tsx` and `app/account/page.tsx`: accessible two-stage account UI.
- Modify `components/layout/Header.tsx`: visible desktop/mobile account entry and current-session control.
- Modify `app/api/stripe/webhook/route.ts`: use the shared Brevo sender without changing order notification content.
- Modify `package.json`: append focused auth test files to `npm test`.
- Create `tests/auth-service.test.mts` and `tests/auth-routes.test.mts`: regression coverage.

### Task 1: Authentication foundations and data lifecycle

**Files:**
- Create: `lib/auth/config.ts`
- Create: `lib/auth/database.ts`
- Create: `lib/auth/service.ts`
- Test: `tests/auth-service.test.mts`

- [ ] **Step 1: Write failing service tests**

```ts
test('normalizes email and rejects malformed input', () => {
  assert.equal(normalizeEmail('  Customer@Example.COM '), 'customer@example.com');
  assert.throws(() => normalizeEmail('not-an-email'));
});

test('a code can be used once and expires after ten minutes', () => {
  const challenge = createChallenge('buyer@example.com', '198.51.100.1', now);
  assert.equal(verifyChallenge(challenge.id, '123456', now), 'verified');
  assert.equal(verifyChallenge(challenge.id, '123456', now), 'invalid');
  assert.equal(verifyChallenge(expired.id, '123456', afterExpiry), 'expired');
});

test('five wrong codes lock a challenge and unsafe callback paths resolve to /', () => {
  for (let i = 0; i < 5; i += 1) verifyChallenge(challenge.id, '000000', now);
  assert.equal(verifyChallenge(challenge.id, validCode, now), 'invalid');
  assert.equal(safeReturnPath('https://attacker.example'), '/');
});
```

- [ ] **Step 2: Run the focused test and verify it fails**

Run: `node --test tests/auth-service.test.mts`

Expected: failure because the auth service does not exist.

- [ ] **Step 3: Implement private configuration, storage, and service methods**

```ts
// lib/auth/config.ts
export const AUTH = {
  databasePath: process.env.AUTH_DATABASE_PATH ?? '/var/lib/espinatrade/auth.db',
  cookieName: 'espina_session', codeTtlMs: 10 * 60_000,
  sessionTtlMs: 30 * 24 * 60 * 60_000, maxAttempts: 5,
  resendCooldownMs: 60_000, maxSendsPerHour: 5,
  tokenPepper: process.env.AUTH_TOKEN_PEPPER ?? '',
} as const;

// lib/auth/service.ts public contract
export function normalizeEmail(value: string): string;
export function safeReturnPath(value: unknown): string;
export function requestCode(input: { email: string; ip: string; now?: Date }):
  { email: string; code: string; challengeId: string };
export function verifyCode(input: { email: string; code: string; now?: Date }):
  { user: { id: string; email: string }; token: string } | null;
export function revokeSession(token: string): void;
export function getSession(token: string): { email: string } | null;
```

Use `DatabaseSync` from `node:sqlite`; create the tables and indexes with `CREATE TABLE IF NOT EXISTS`. Store SHA-256/HMAC digests of random six-digit codes and opaque session tokens, never their raw values. Use `crypto.randomInt(100000, 1000000)` and `randomBytes(32)`. Validate that `AUTH_TOKEN_PEPPER` exists in production before any mutation. Issue generic failures for malformed/unknown values and make challenge consumption transactional.

- [ ] **Step 4: Run the focused test and verify it passes**

Run: `node --test tests/auth-service.test.mts`

Expected: all authentication service tests pass.

### Task 2: Transactional delivery and HTTP routes

**Files:**
- Create: `lib/email/brevo.ts`
- Create: `lib/auth/http.ts`
- Create: `app/api/auth/request-code/route.ts`
- Create: `app/api/auth/verify-code/route.ts`
- Create: `app/api/auth/session/route.ts`
- Create: `app/api/auth/sign-out/route.ts`
- Modify: `app/api/stripe/webhook/route.ts`
- Test: `tests/auth-routes.test.mts`

- [ ] **Step 1: Write failing route tests**

```ts
test('request-code returns a generic accepted response and does not expose the code', async () => {
  const response = await POST(new Request('https://store.test/api/auth/request-code', {
    method: 'POST', body: JSON.stringify({ email: 'buyer@example.com' }),
  }));
  assert.equal(response.status, 202);
  assert.deepEqual(await response.json(), { ok: true, message: 'If the address can receive email, a code is on its way.' });
});

test('verify-code sets secure HttpOnly Lax cookie only after valid code', async () => {
  const response = await verifyPost(validRequest);
  assert.match(response.headers.get('set-cookie') ?? '', /HttpOnly/);
  assert.match(response.headers.get('set-cookie') ?? '', /SameSite=Lax/);
});

test('sign-out clears the cookie and session endpoint never returns a token', async () => {
  assert.equal((await sessionGet()).json().token, undefined);
  assert.match((await signOutPost()).headers.get('set-cookie') ?? '', /Max-Age=0/);
});
```

- [ ] **Step 2: Run route tests and verify they fail**

Run: `node --test tests/auth-routes.test.mts`

Expected: failure because auth routes do not exist.

- [ ] **Step 3: Implement the routes and shared Brevo sender**

```ts
// lib/email/brevo.ts
export async function sendBrevoEmail(message: {
  to: { email: string; name?: string }[]; subject: string;
  textContent: string; htmlContent: string; tags?: string[];
}): Promise<void>;

// route response and cookie rules
return NextResponse.json({ ok: true, message: 'If the address can receive email, a code is on its way.' },
  { status: 202, headers: { 'Cache-Control': 'no-store' } });
response.cookies.set(AUTH.cookieName, token, {
  httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax',
  path: '/', maxAge: AUTH.sessionTtlMs / 1000,
});
```

`request-code` parses only JSON email input, takes the forwarded IP through a trusted one-value helper, applies the service limits, and sends a plain, non-marketing “Your Espina Trade verification code” message from `support@espinatrade.com`. On Brevo failure it invalidates the newly created challenge, logs no email/code/token, and returns 503. `verify-code` accepts email, code, and optional returnTo; it sets a session only on a valid unused code. `session` returns `{ authenticated: boolean, email?: string }`; `sign-out` always clears the cookie and revokes when present. Refactor order email to call `sendBrevoEmail` so the existing order recipient/content stays intact.

- [ ] **Step 4: Run route tests and checkout suite**

Run: `node --test tests/auth-routes.test.mts tests/checkout-session.test.mts tests/checkout-integration.test.mjs`

Expected: all tests pass, including checkout regressions.

### Task 3: Account UI and navigation

**Files:**
- Create: `components/auth/AccountForm.tsx`
- Create: `app/account/page.tsx`
- Modify: `components/layout/Header.tsx`
- Test: `tests/site-contract.test.mjs`

- [ ] **Step 1: Add the failing UI contract assertions**

```js
assert.match(readFile('components/layout/Header.tsx'), /Sign in/);
assert.match(readFile('components/layout/Header.tsx'), /href="\/account"/);
assert.match(readFile('components/auth/AccountForm.tsx'), /verification code/i);
assert.doesNotMatch(readFile('components/auth/AccountForm.tsx'), /type="password"/);
```

- [ ] **Step 2: Run the contract test and verify it fails**

Run: `node --test tests/site-contract.test.mjs`

Expected: failure because the account UI does not exist.

- [ ] **Step 3: Implement the accessible two-stage UI**

```tsx
// AccountForm state machine
type Step = 'email' | 'code' | 'authenticated';
// email form: POST /api/auth/request-code; code form: POST /api/auth/verify-code
// use aria-live="polite" for delivery/errors; inputMode="numeric" maxLength={6}
// link /terms and /privacy; no marketing checkbox and no password field
```

Add `Sign in` to desktop header controls and mobile navigation. On mount, query `/api/auth/session` with `cache: 'no-store'`; display the masked/current account state and a `Sign out` button when authenticated. Do not block cart, product, or checkout controls while session status loads.

- [ ] **Step 4: Run the UI contract test**

Run: `node --test tests/site-contract.test.mjs`

Expected: all existing contract checks plus account-entry checks pass.

### Task 4: Full verification and deployment configuration

**Files:**
- Modify: `package.json`
- Modify: `.env.production` on EC2 only (never commit or copy back)
- Create: `tests/auth-browser-check.cjs` only if a stable browser test cannot reuse existing runner

- [ ] **Step 1: Add auth tests to the complete test command**

```json
"test": "node --test tests/product-seo.test.mts tests/site-contract.test.mjs tests/product-selection.test.mjs tests/checkout-catalog.test.mts tests/checkout-session.test.mts tests/checkout-integration.test.mjs tests/cart-persistence.test.mjs tests/auth-service.test.mts tests/auth-routes.test.mts"
```

- [ ] **Step 2: Run all tests and production build**

Run: `npm test; npm run build`

Expected: exit code 0 for both commands.

- [ ] **Step 3: Provision production-only configuration and database directory**

Run on EC2:

```bash
sudo install -d -m 700 -o ubuntu -g ubuntu /var/lib/espinatrade
openssl rand -hex 32 # copy result into AUTH_TOKEN_PEPPER in .env.production
printf '\nAUTH_DATABASE_PATH=/var/lib/espinatrade/auth.db\nAUTH_TOKEN_PEPPER=<generated-secret>\n' >> .env.production
chmod 600 .env.production
```

Expected: database parent is private; no secret is printed to deployment logs or source.

- [ ] **Step 4: Deploy and run browser flow checks**

Run: copy changed source files, then `npm run build && pm2 restart espinatrade --update-env && pm2 save` on EC2. Use Playwright to confirm the header opens `/account`, email submission shows the code stage, an invalid code gives generic feedback, and guest product/add-to-cart/checkout access remains present. Send one controlled code to the owner-approved test mailbox and inspect Brevo acceptance without logging its value.

Expected: site is online, account UI works, invalid-code protection is visible, and guest checkout has no regression.

## Plan self-review

- Spec coverage: Tasks 1–2 implement passwordless identity, secure persistence, Brevo delivery, rate controls, cookie behavior, and safe redirects. Task 3 implements the visible entry, consent links, and guest compatibility. Task 4 covers complete automated, browser, and production verification.
- Placeholder scan: no TBD/TODO or unspecified error handling remains; failure behavior, limits, routes, fields, and exact verification commands are stated.
- Type consistency: `AUTH`, `requestCode`, `verifyCode`, `getSession`, and `revokeSession` names are defined in Task 1 and consumed consistently by Tasks 2–4.
