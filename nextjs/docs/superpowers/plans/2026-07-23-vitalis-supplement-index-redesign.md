# Vitalis Supplement Index Redesign Implementation Plan

> **For Codex:** REQUIRED SUB-SKILL: Use executing-plans to implement this plan task-by-task.

**Goal:** Rebuild the existing Vitalis storefront around the approved “Supplement Index” editorial-commerce direction while preserving the 120-product catalog, public routes, API behavior, SEO output, and cart/checkout state.

**Architecture:** Keep the current Next.js App Router and Zustand data flow. Replace the visual system at the root, then refactor each surface into flatter editorial modules that reuse a small set of layout and typography primitives. Product data remains sourced from the current local catalog and `/api/products`; only presentation components and truthful marketing copy change.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS v4, Zustand 5, Framer Motion 11, next/font, next/image, lucide-react.

**Workspace note:** This directory is not a Git repository, so the commit checkpoints normally used by this workflow are replaced with test/build checkpoints. Existing backup data under `archive/` must not be modified.

---

### Task 1: Lock the redesign contract with tests

**Files:**
- Modify: `tests/site-contract.test.mjs`
- Reference: `docs/superpowers/specs/2026-07-23-vitalis-supplement-index-redesign-design.md`

**Step 1: Add failing contract assertions**

Add assertions for:

- DM Sans and Instrument Serif in the root layout.
- The approved paper, ink, cobalt, citron, and coral tokens in `app/globals.css`.
- No fabricated homepage testimonial block, unsupported site rating, GMP/ISO certification, or founder quote.
- Homepage retains the `/api/products` client flow.
- Header exposes all six categories and a working Shop/Browse destination.
- Product, cart, checkout, and SEO routes remain present.

**Step 2: Run the contract test and confirm the new assertions fail**

Run: `npm test`

Expected: failures only for visual/copy conditions not yet implemented; existing catalog/SEO assertions remain green.

### Task 2: Replace the global design system

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Modify: `components/ui/Button.tsx`
- Modify: `components/ui/Badge.tsx`
- Modify: `components/ui/Input.tsx`
- Modify other `components/ui/*` files only where needed for shared radius, border, focus, or typography behavior.

**Step 1: Replace typography**

Use `DM_Sans` for interface/body text and `Instrument_Serif` for editorial display text through `next/font`. Preserve metadata, analytics-free behavior, and the existing global providers/components.

**Step 2: Replace tokens and primitives**

Define:

- paper `#F4F1E8`
- ink `#11261C`
- cobalt `#2454FF`
- citron `#D9FF43`
- coral `#FF705D`
- white `#FFFFFF`
- danger `#C9362B`

Remove green gradients, glow, glass, noise, oversized pill defaults, and generic shadow-heavy card treatments. Add reusable editorial rules, numbered labels, compact utility text, focus rings, container widths, and reduced-motion handling.

**Step 3: Update shared controls**

Restyle buttons, badges, inputs, selectors, and focus states into square/low-radius, high-contrast components without changing props or behavior.

**Step 4: Verify**

Run: `npm test`

Expected: typography/token contract assertions pass.

### Task 3: Rebuild global chrome

**Files:**
- Modify: `components/layout/Header.tsx`
- Modify: `components/layout/Footer.tsx`
- Modify: `components/layout/CookieBanner.tsx`
- Modify: `components/cart/CartDrawer.tsx`
- Inspect/modify: toast component used by the cart store

**Step 1: Implement the two-tier header**

Create a slim utility band and a main navigation row with the Vitalis wordmark, primary routes, all six categories, and a functional browse/search shortcut linking to `/shop`. Preserve mobile navigation and cart count behavior.

**Step 2: Rebuild footer and consent UI**

Use an editorial directory layout with clear legal/shop links. Restyle cookie and toast surfaces as compact bordered notices. Keep all existing actions and destinations.

**Step 3: Restyle the cart drawer shell**

Use a ruled line-item list, clear quantity controls, compact totals, and a strong checkout action. Preserve Zustand behavior, thumbnails, removal, and route links.

**Step 4: Verify**

Run: `npm test`

Expected: all navigation/cart contract tests pass.

### Task 4: Recompose the homepage into five editorial beats

**Files:**
- Modify: `app/page.tsx`
- Add: `components/home/IndexHero.tsx`
- Add: `components/home/CurrentEdit.tsx`
- Add: `components/home/SelectionStandards.tsx`
- Add: `components/home/CategoryIndex.tsx`
- Add: `components/home/ClosingDispatch.tsx`
- Reuse: `components/product/ProductCard.tsx`

**Step 1: Preserve data loading**

Keep the existing client request to `/api/products`, including loading and error handling. Select featured products from the returned real catalog only.

**Step 2: Build the index hero**

Implement the approved asymmetric editorial grid: issue label, large serif statement, real product imagery, cobalt/citron/coral blocks, and direct Shop/category actions. Avoid decorative gradients and unsupported claims.

**Step 3: Build the remaining sections**

Create:

1. Current Edit — curated real products.
2. Selection Standards — factual selection principles without certification claims.
3. Category Index — six category destinations linking to `/shop?cat={slug}`.
4. Closing Dispatch — restrained newsletter/CTA treatment without fake social proof.

**Step 4: Remove fabricated content**

Delete homepage testimonials, invented site-wide rating, unsupported GMP/ISO language, founder narrative, and other unverifiable claims.

**Step 5: Verify**

Run: `npm test`

Expected: truthful-copy assertions pass; `/api/products` contract remains intact.

### Task 5: Redesign shop and product cards

**Files:**
- Modify: `app/shop/page.tsx`
- Modify: `components/product/ProductCard.tsx`

**Step 1: Rebuild the shop index**

Create an editorial shop header, visible category index, compact sort/filter controls, clear result count, and a disciplined responsive grid. Preserve query-string category filtering and current sorting behavior.

**Step 2: Rebuild product cards**

Use flat ruled cards, object-contain product packaging images, compact metadata, clear price hierarchy, restrained hover image swapping, and an accessible quick-add action. Preserve product URLs, wishlist behavior if present, cart mutation, and `next/image`.

**Step 3: Correct copy**

Remove any stale “premium teas” fallback language and keep all empty/error states accurate to supplements.

**Step 4: Verify**

Run: `npm test`

Expected: product routes and quick-add contracts remain green.

### Task 6: Redesign product details

**Files:**
- Modify: `components/product/ProductDetailClient.tsx`
- Preserve: `app/product/[id]/page.tsx`
- Preserve: product SEO helper and JSON-LD files

**Step 1: Recompose the product layout**

Create an editorial gallery/details split with flat thumbnails, prominent title/price, factual metadata, high-contrast variant selectors, quantity controls, and structured content bands for description, materials, specs, shipping, returns, and genuine reviews.

**Step 2: Preserve behavior**

Keep gallery switching, image zoom, variant availability, quantity changes, add-to-cart, mobile sticky purchase bar, and all real product values unchanged.

**Step 3: Protect SEO**

Do not change the server page’s metadata, canonical, JSON-LD, 404 behavior, or product lookup flow.

**Step 4: Verify**

Run: `npm test`

Expected: SEO and product data assertions remain green.

### Task 7: Flatten cart and checkout

**Files:**
- Modify: `app/cart/page.tsx`
- Modify: `app/checkout/page.tsx`

**Step 1: Redesign cart**

Replace nested rounded panels with a two-column ruled layout, clear item rows, compact quantity/remove controls, and a sticky order summary where appropriate. Preserve cart state and empty-state behavior.

**Step 2: Redesign checkout**

Use a structured editorial form with clear sections, accessible labels/errors, restrained fields, and an order summary that reuses real cart data. Preserve the existing demonstration/non-payment behavior and wording that prevents users from mistaking it for a live transaction.

**Step 3: Verify**

Run: `npm test`

Expected: cart and checkout behavior tests pass.

### Task 8: Bring secondary and legal pages into the system

**Files:**
- Modify: `app/about/page.tsx`
- Modify: `app/privacy/page.tsx`
- Modify: `app/terms/page.tsx`
- Modify: `app/refund/page.tsx`
- Modify: `app/returns/page.tsx`
- Modify only other public content routes discovered during implementation.

**Step 1: Apply editorial page templates**

Use consistent issue labels, serif headings, ruled content columns, readable measure, and navigation anchors. Preserve legal/content meaning and public URLs.

**Step 2: Remove unsupported brand claims**

Ensure About and policy-adjacent copy do not claim certifications, lab results, founders, or guarantees not backed by product data or existing policy.

**Step 3: Verify**

Run: `npm test`

Expected: route and truthful-copy contracts pass.

### Task 9: Full verification and handover

**Files:**
- Modify: `D:\site-factory\HANDOVER-S001.md`
- Modify: `D:\site-factory\ERROR-LOG.md` only if a new reproducible issue remains unresolved.

**Step 1: Static verification**

Run:

```powershell
rg "<img" app components
npx tsc --noEmit
npm test
npm run build
```

Expected:

- no native `<img>` tags in app/components
- zero TypeScript errors
- all contract tests pass
- production build succeeds
- 120 products and all existing routes remain intact

**Step 2: Browser regression**

Run the local production or development server and inspect:

- desktop and mobile homepage
- header/mobile menu
- category links and shop filtering
- product card hover and quick add
- product gallery/zoom/variants/sticky mobile cart
- cart drawer and cart page
- checkout form and summary
- About and legal pages
- 404 product route

Check for overflow, layout shift, broken images, illegible contrast, trapped focus, and reduced-motion compatibility.

**Step 3: Data/SEO regression**

Confirm:

- exactly 120 unique product IDs and slugs
- exactly 20 products per category
- `/api/products` response shape unchanged
- sitemap/robots endpoints still build
- product canonical and JSON-LD remain present
- archive backup remains untouched

**Step 4: Update handover**

Record the redesign direction, changed surfaces, truthful-copy cleanup, final test/build results, and any intentionally deferred deployment or external Rich Results/Search Console work.

**Step 5: Final review**

Compare the completed site against:

- `docs/superpowers/specs/2026-07-23-vitalis-supplement-index-redesign-design.md`
- the approved visual reference at `.superpowers/brainstorm/vitalis-index-20260723/content/vitalis-index-homepage.html`

No placeholder copy, temporary assets, dead controls, or unverified claims may remain.
