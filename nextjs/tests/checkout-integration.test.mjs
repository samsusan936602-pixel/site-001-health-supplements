import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const path = (relative) => new URL(relative, root);

test('checkout mounts Stripe Embedded Checkout and gives an exact empty-cart message', () => {
  const checkout = readFileSync(path('app/checkout/page.tsx'), 'utf8');

  assert.match(checkout, /createEmbeddedCheckoutPage/);
  assert.match(checkout, /Your cart is empty/);
  assert.doesNotMatch(checkout, /Payment is intentionally disabled/);
});

test('checkout and webhook server routes are present for live payment processing', () => {
  assert.equal(existsSync(fileURLToPath(path('app/api/checkout/session/route.ts'))), true);
  assert.equal(existsSync(fileURLToPath(path('app/api/stripe/webhook/route.ts'))), true);
  assert.equal(existsSync(fileURLToPath(path('app/checkout/complete/page.tsx'))), true);
});
