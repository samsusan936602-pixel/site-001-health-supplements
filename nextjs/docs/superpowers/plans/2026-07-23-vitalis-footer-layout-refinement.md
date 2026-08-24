# Vitalis Footer Layout Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Recompose the Vitalis footer into a tighter, better-balanced editorial directory without changing its content, links, or payment marks.

**Architecture:** Keep `Footer.tsx` as the single layout owner and preserve `PaymentMarks` unchanged. Replace the loose desktop grid with a two-zone shell, a large-screen divider, and a three-track directory that collapses cleanly on smaller screens.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS v4, Node test runner.

---

### Task 1: Add a footer layout contract

**Files:**
- Modify: `tests/site-contract.test.mjs`

- [x] **Step 1: Write the failing contract**

Add:

```js
test('footer uses the compact editorial directory layout', () => {
  const footer = readFileSync(path('components/layout/Footer.tsx'), 'utf8');

  assert.match(footer, /lg:grid-cols-\[0\.95fr_1\.55fr\]/);
  assert.match(footer, /lg:border-r/);
  assert.match(footer, /sm:grid-cols-\[2fr_1fr_1fr\]/);
  assert.match(footer, /lg:py-14/);
  assert.doesNotMatch(footer, /lg:py-20/);
});
```

- [x] **Step 2: Verify the contract fails**

Run: `npm test`

Expected: the new footer layout contract fails because the existing footer still uses `lg:grid-cols-[1.4fr_2fr]` and `lg:py-20`.

### Task 2: Recompose the footer

**Files:**
- Modify: `components/layout/Footer.tsx`

- [x] **Step 1: Replace the main footer shell**

Use:

```tsx
<div className="site-shell grid items-start gap-10 py-12 md:py-14 lg:grid-cols-[0.95fr_1.55fr] lg:gap-0 lg:py-14">
```

- [x] **Step 2: Tighten and separate the brand block**

Wrap the existing brand content with:

```tsx
<div className="lg:border-r lg:border-white/20 lg:pr-12">
```

Set the wordmark to `text-5xl sm:text-6xl`, the description to `mt-4 max-w-sm`, and the update link to `mt-7`.

- [x] **Step 3: Replace the directory grid**

Use:

```tsx
<div className="grid grid-cols-2 items-start gap-x-8 gap-y-10 border-t border-white/20 pt-10 sm:grid-cols-[2fr_1fr_1fr] lg:border-t-0 lg:pl-12 lg:pt-0">
```

Set the category group to `col-span-2 sm:col-span-1`, its list to `mt-4 grid gap-2.5 sm:grid-cols-2`, and all footer links to `text-[15px] leading-5`. Set the Support and Legal lists to `mt-4 space-y-2.5`.

- [x] **Step 4: Verify the contract and type safety**

Run:

```powershell
npm test
npx tsc --noEmit
```

Expected: all tests pass and TypeScript exits with zero errors.

### Task 3: Build and visually verify

**Files:**
- Modify: `design-qa.md`
- Modify: `D:\site-factory\HANDOVER-S001.md`

- [x] **Step 1: Build the production app**

Run: `npm run build`

Expected: the Next.js production build succeeds.

- [x] **Step 2: Capture desktop and mobile footer states**

Open `http://127.0.0.1:41083/` in the approved local browser, dismiss the cookie banner if present, and capture:

- Desktop at 1440 × 900.
- Mobile at 390 × 844.

Confirm the main footer is shorter, the divider is visible on desktop, category rows are balanced, Support and Legal align to the same top baseline, and payment marks remain unclipped.

- [x] **Step 3: Record the result**

Update `design-qa.md` with the new implementation screenshots and comparison findings. Update `D:\site-factory\HANDOVER-S001.md` with the layout change and final verification results.
