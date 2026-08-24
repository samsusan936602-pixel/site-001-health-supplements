# Passwordless Customer Account Design

## Goal

Add a real, optional customer account entry point for Espina Trade. Customers use an emailed six-digit code to create an account or sign in; passwords are never collected or stored. Guest shopping and checkout remain available.

## Experience

- The site header exposes a visible **Sign in / Create account** link to `/account`.
- The account page first asks for an email address. It explains that a six-digit verification code will be sent and that the same flow creates a first-time account or signs in an existing one.
- On code delivery, the page presents a six-digit verification form, a resend control with a visible cooldown, and an option to use another email address.
- A valid code creates the account if necessary, creates an authenticated browser session, and returns the customer to the requested safe internal page (or the storefront).
- Authenticated customers see their email address and a sign-out action in the header. This first release does not promise an order-history dashboard.
- The registration view includes links to Terms and Privacy Policy. Marketing consent is not preselected and is not needed for access.

## Data and server design

- A small server-side Node/Next authentication module owns all identity operations; browser code never receives delivery credentials or session secrets.
- A local SQLite database on the EC2 host persists users, one-time-code challenges, sessions, and only the fields required for this workflow.
- `users`: normalized email, creation time, and last-login time.
- `login_challenges`: normalized email, salted/HMAC code digest, expiry, failed-attempt count, send count, request IP fingerprint, and consumption timestamp. Plain codes are never stored.
- `sessions`: opaque random token digest, user reference, creation/expiry timestamps, and revocation timestamp. The raw token exists only in an HttpOnly cookie.
- The code email is sent through the existing server-side Brevo configuration with `support@espinatrade.com` as sender.

## Security controls

- Accept only normalized, syntactically valid email addresses; avoid revealing whether an email already has an account.
- Generate codes with cryptographically secure randomness. Codes expire after 10 minutes, are single-use, and allow at most five verification attempts.
- Rate-limit code issuance by email and IP, and enforce a resend cooldown. Return generic responses for abuse-resistant account enumeration behavior.
- Use a `Secure`, `HttpOnly`, `SameSite=Lax`, path-scoped session cookie in production. Validate and rotate/replace sessions server-side; sign-out revokes the session.
- Validate all redirect destinations as same-origin internal paths. Apply no-store cache headers to authentication responses/pages.
- Keep the database outside public/static paths, restrict filesystem permissions, and inject signing/database configuration through production environment variables rather than source control.
- This account layer is separate from Stripe payment collection. Checkout continues to collect payment and shipping details in Stripe's embedded flow.

## Routes and components

- `GET /account`: account screen; returns signed-in state when a session is present.
- `POST /api/auth/request-code`: validates and rate-limits an email, persists a challenge, and queues Brevo delivery.
- `POST /api/auth/verify-code`: validates the challenge, creates/finds the user, creates a session, and sets the cookie.
- `POST /api/auth/sign-out`: revokes the active session and clears the cookie.
- A server-side session helper lets the shared header render the appropriate account control without exposing token material.

## Verification plan

- Unit tests cover email normalization, code expiry/single-use/attempt limits, safe redirect validation, rate limiting, and cookie option construction.
- Route tests verify generic request responses, invalid and valid code behavior, no password field, and sign-out revocation.
- Browser verification covers the visible header entry, request-code state, invalid-code feedback, successful login using a controlled test delivery, responsive layout, and continued guest cart/checkout access.
- Production validation sends a controlled code to an authorized test mailbox and checks that Brevo delivery is accepted without exposing message contents or credentials in logs.

## Non-goals for this release

- Password login, social login, saved payment methods, account deletion self-service, and an order-history dashboard.
- Forced registration before shopping or checkout.
