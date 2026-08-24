# Vitalis Product Catalog Reduction Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reduce the production catalog from 927 products to 120 deterministic, high-quality products, with exactly 20 products in each of the six existing categories and a verified recoverable backup.

**Architecture:** A standalone Node selection script will parse the existing TypeScript product array, probe every primary Shopify image, calculate an auditable quality score, and write the backup, report, and reduced production array. Application consumers remain unchanged because they continue importing the same `products` export; sitemap and API output shrink automatically.

**Tech Stack:** Node.js ESM, Next.js 15 metadata routes, TypeScript product data, Node test runner, native `fetch`, PowerShell verification.

---

## File Map

- Create `scripts/select-products.mjs`: pure parsing, image-dimension detection, hard-gate, scoring, selection, backup/report/rewrite CLI.
- Create `tests/product-selection.test.mjs`: unit tests for dimension parsing, hard-gate, scoring and per-category quota selection.
- Modify `tests/site-contract.test.mjs`: production catalog and sitemap contract assertions for 120 products and six equal categories.
- Modify `lib/data/products.ts`: mechanically replace the 927-object array with the selected 120 objects while preserving types and helper exports.
- Create `../archive/products-927-2026-07-22.ts`: exact pre-change source backup outside the Next.js application.
- Create `../archive/product-selection-2026-07-22.json`: auditable probe, score, rank and selection report for all 927 products.
- Modify `../../../HANDOVER-S001.md`: replace 927/count/sitemap status with the verified 120-product state.

### Task 1: Add selection behavior tests

**Files:**
- Create: `tests/product-selection.test.mjs`
- Modify: `package.json`

- [ ] **Step 1: Write failing tests for the pure selection API**

Import `readImageDimensions`, `evaluateProduct`, and `selectByCategory` from `scripts/select-products.mjs`. Assert that PNG/JPEG/WebP headers yield the expected width and height, unavailable products fail the hard gate, image-heavy complete products outscore sparse products, and six input categories return exactly their requested quota with deterministic ordering.

```js
test('selectByCategory keeps an equal deterministic quota', () => {
  const result = selectByCategory(candidates, ['vitamins', 'heart'], 2);
  assert.deepEqual(result.selected.map(({ product }) => product.id), [
    'vitamins-best', 'vitamins-second', 'heart-best', 'heart-second',
  ]);
});
```

- [ ] **Step 2: Add the test file to the npm test command**

```json
"test": "node --test tests/product-seo.test.mts tests/site-contract.test.mjs tests/product-selection.test.mjs"
```

- [ ] **Step 3: Verify RED**

Run: `npm test -- --test-name-pattern="product selection|image dimensions|equal deterministic quota"`

Expected: FAIL because `scripts/select-products.mjs` does not exist.

### Task 2: Implement the deterministic selector

**Files:**
- Create: `scripts/select-products.mjs`
- Test: `tests/product-selection.test.mjs`

- [ ] **Step 1: Implement product-source parsing and image header readers**

Use the existing marker `export const products: Product[] = ` to parse the JSON-compatible array. Implement PNG IHDR, JPEG SOF and WebP VP8/VP8L/VP8X width/height parsing without adding dependencies.

```js
export function readImageDimensions(buffer, contentType = '') {
  if (buffer.subarray(0, 8).equals(PNG_SIGNATURE)) return readPng(buffer);
  if (buffer[0] === 0xff && buffer[1] === 0xd8) return readJpeg(buffer);
  if (buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') return readWebp(buffer);
  throw new Error(`Unsupported image format: ${contentType || 'unknown'}`);
}
```

- [ ] **Step 2: Implement the hard gate and scoring**

Require non-empty identity/title/description, positive base price, one positive-price available variant, a Shopify image URL, and a successful image probe. Calculate and report these fixed components:

```js
const hdRank = minSide >= 1200 ? 4 : minSide >= 800 ? 3 : minSide >= 600 ? 2 : minSide >= 400 ? 1 : 0;
const resolutionScore = hdRank * 25 + Math.min(pixels / (1600 * 1600), 1) * 20;
const galleryScore = Math.min(product.images.length, 6) * 5;
const descriptionScore = Math.min(plainText(product.longDescription).length, 600) / 20;
const variantScore = Math.min(availableVariants.length, 5) * 4 + completeVariantRatio * 5;
const metadataScore = Math.min(product.tags.length, 5) + ratingPoints + reviewCountPoints + shippingPoints + returnsPoints;
const total = resolutionScore + galleryScore + descriptionScore + variantScore + metadataScore;
```

- [ ] **Step 3: Implement probing and deterministic quota selection**

Probe all primary images with a 256 KiB Range request, 15-second timeout, concurrency 8 and at most three attempts. Sort eligible products within each category by total score, pixel count, image count and original array index. Abort if any category has fewer than 20 eligible products.

- [ ] **Step 4: Verify GREEN for pure behavior**

Run: `npm test -- --test-name-pattern="product selection|image dimensions|equal deterministic quota"`

Expected: all new selection tests PASS.

### Task 3: Back up and reduce the catalog

**Files:**
- Create: `../archive/products-927-2026-07-22.ts`
- Create: `../archive/product-selection-2026-07-22.json`
- Modify: `lib/data/products.ts`

- [ ] **Step 1: Run the selector in dry-run mode**

Run: `node scripts/select-products.mjs --dry-run`

Expected: 927 parsed; each category reports at least 20 eligible products; preview reports 20 selected per category and 120 total without changing files.

- [ ] **Step 2: Run the selector in write mode**

Run: `node scripts/select-products.mjs --write`

Expected: the archive directory is created; exact 927-product source backup and 927-entry JSON report are written; production source contains 120 products.

- [ ] **Step 3: Verify backup before accepting production output**

Parse both files and assert backup count 927, production count 120, backup unique IDs/slugs 927, production unique IDs/slugs 120, and each production category count 20. Compare every selected production object with the same backup object using deep equality.

### Task 4: Update application contracts

**Files:**
- Modify: `tests/site-contract.test.mjs`
- Test: `tests/site-contract.test.mjs`

- [ ] **Step 1: Replace obsolete catalog assertions**

Remove the old exact 15-product Greens migration contract and replace it with:

```js
assert.equal(products.length, 120);
assert.deepEqual(counts, {
  vitamins: 20, heart: 20, joint: 20,
  fitness: 20, digestive: 20, greens: 20,
});
assert.ok(products.every((product) => product.variants.some((variant) => variant.available)));
```

Also assert the backup/report exist outside the application and that the backup parses to 927 products.

- [ ] **Step 2: Add a sitemap source contract**

Assert the sitemap source still derives product URLs from `products` and defines exactly seven static pages. The runtime HTTP check in Task 6 will assert 127 output URLs.

- [ ] **Step 3: Run the full unit suite**

Run: `npm test`

Expected: all tests PASS with zero failures.

### Task 5: Update handover documentation

**Files:**
- Modify: `../../../HANDOVER-S001.md`

- [ ] **Step 1: Update catalog facts**

Record 120 total products, 20 in each category, 127 sitemap URLs, backup and selection report paths, the deterministic image-quality selection method, and the latest verification commands.

- [ ] **Step 2: Remove stale statements**

Replace claims that the production site has 927 products, Greens has 50 products, or sitemap has 934 URLs. Preserve the fact that the backup contains all 927 originally sourced products.

### Task 6: Full verification and browser regression

**Files:**
- Verify only; do not change application behavior unless a failing regression test demonstrates a defect.

- [ ] **Step 1: Run static verification**

Run: `npm test`

Run: `npx tsc --noEmit`

Run: `npm run build`

Expected: all commands exit 0.

- [ ] **Step 2: Run data audit**

Confirm 120 products, six categories of 20, all selected products have an available variant, all IDs/slugs are unique, all selected objects equal their backed-up originals, and all selected probe records contain valid dimensions.

- [ ] **Step 3: Run HTTP checks against the production server**

Confirm `/sitemap.xml` returns 127 URLs, one selected product returns 200 with Product JSON-LD, one removed product returns 404, and `/api/products` exposes only 120 products.

- [ ] **Step 4: Run browser regression**

Check desktop and mobile homepage featured cards, every Shop category showing 20 products, one product gallery, add-to-cart/cart thumbnail, and one removed product 404. Visually inspect two selected products per category to ensure primary images correspond to their titles.

## Execution Notes

- This project is not a Git repository, so commit steps are intentionally omitted. The timestamped 927-product backup is the recovery boundary.
- Do not overwrite an existing backup with different content. If the target backup exists, verify it is byte-for-byte identical before continuing.
- The selection report is an implementation artifact and remains outside `nextjs`, so it cannot affect the production bundle.
