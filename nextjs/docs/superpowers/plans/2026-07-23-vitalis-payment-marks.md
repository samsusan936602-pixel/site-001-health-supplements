# Vitalis Payment Marks Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a polished, responsive footer payment-method row using six real locally stored payment brand assets.

**Architecture:** Add the approved ActiveMerchant SVG assets to `public/payment-icons`, render them through a focused `PaymentMarks` server component using `next/image`, and place that component in the existing footer utility row. Keep payment processing disabled and avoid any inline or approximated brand artwork.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS v4, next/image, Node test runner.

---

### Task 1: Add a payment-mark contract

**Files:**
- Modify: `tests/site-contract.test.mjs`

- [x] **Step 1: Write the failing contract**

Add a test that checks:

```js
const paymentMarks = readFileSync(path('components/layout/PaymentMarks.tsx'), 'utf8');
for (const name of ['visa', 'mastercard', 'american-express', 'discover', 'paypal', 'apple-pay']) {
  assert.equal(existsSync(path(`public/payment-icons/${name}.svg`)), true);
  assert.match(paymentMarks, new RegExp(`/payment-icons/${name}\\\\.svg`));
}
assert.match(paymentMarks, /next\\/image/);
assert.doesNotMatch(paymentMarks, /<svg|dangerouslySetInnerHTML/);
assert.match(readFileSync(path('components/layout/Footer.tsx'), 'utf8'), /<PaymentMarks\\s*\\/>/);
```

- [x] **Step 2: Run the test and verify failure**

Run: `npm test`

Expected: the new contract fails because `PaymentMarks.tsx` and local assets do not exist.

### Task 2: Add real local brand assets

**Files:**
- Create: `public/payment-icons/visa.svg`
- Create: `public/payment-icons/mastercard.svg`
- Create: `public/payment-icons/american-express.svg`
- Create: `public/payment-icons/discover.svg`
- Create: `public/payment-icons/paypal.svg`
- Create: `public/payment-icons/apple-pay.svg`
- Create: `public/payment-icons/README.md`

- [x] **Step 1: Add the six source SVGs**

Copy the unmodified visual artwork from:

```text
https://github.com/activemerchant/payment_icons/tree/master/app/assets/images/payment_icons
```

Rename `master.svg` to `mastercard.svg`, `american_express.svg` to `american-express.svg`, and `apple_pay.svg` to `apple-pay.svg`.

- [x] **Step 2: Record provenance**

Document the repository, source filenames, access date, MIT license, and the fact that payment brand marks remain trademarks of their owners in `public/payment-icons/README.md`.

### Task 3: Implement and place the component

**Files:**
- Create: `components/layout/PaymentMarks.tsx`
- Modify: `components/layout/Footer.tsx`

- [x] **Step 1: Create `PaymentMarks`**

Implement a static list with `{ name, src }`, wrap it in:

```tsx
<div aria-label="Payment methods" className="flex flex-wrap items-center gap-2">
```

Render every mark inside a `46 × 30` white tile with a `38 × 24` `Image`. Use `alt=""` and `aria-hidden="true"` on the decorative image.

- [x] **Step 2: Place it in the footer**

Import `PaymentMarks` and change the final footer row to a three-part responsive layout:

```tsx
<div className="site-shell grid gap-4 py-5 text-[11px] text-white/55 md:grid-cols-[1fr_auto_1fr] md:items-center">
  <p>...</p>
  <PaymentMarks />
  <a className="md:justify-self-end">...</a>
</div>
```

- [x] **Step 3: Run tests and typecheck**

Run:

```powershell
npm test
npx tsc --noEmit
```

Expected: all tests and TypeScript checks pass.

### Task 4: Build and visual verification

**Files:**
- Modify: `design-qa.md`

- [x] **Step 1: Build**

Run: `npm run build`

Expected: production build succeeds.

- [ ] **Step 2: Inspect the footer**

Blocked: the local production preview is running, but the available Opera Browser Connector is disconnected. No browser screenshot was claimed.

Open the local production preview in the Codex in-app browser and compare with the supplied screenshot. Confirm:

- all six marks are crisp and undistorted;
- every tile is `46 × 30`;
- spacing is consistently `8px`;
- desktop alignment is centered in the footer utility row;
- mobile layout wraps without clipping;
- the old hand-built inline SVG strip does not return.

- [x] **Step 3: Record design QA**

Write `design-qa.md` with the source screenshot, inspected viewport, findings, and `final result: passed`. If browser capture is unavailable, record `final result: blocked` and do not claim visual verification.
