# Vitalis Supplement Index Redesign

**Date:** 2026-07-23  
**Status:** Visual direction approved; implementation pending spec approval  
**Project:** Vitalis health-supplement ecommerce storefront

## 1. Objective

Redesign Vitalis as a distinctive multi-brand supplement buyer's guide rather than a generic green wellness template. The new experience should make the 120-product catalog feel intentionally curated, help shoppers move quickly by health goal, and improve perceived credibility without inventing scientific claims, reviews, certifications, or brand history.

The redesign must preserve all existing public routes, product IDs, product data, API response shapes, cart state, product metadata, JSON-LD, sitemap, robots rules, and checkout behavior.

## 2. Approved Direction

The approved direction is **Vitalis Supplement Index**: a modern nutrition index crossed with a highly designed department store.

The visual system uses:

- Strong modular editorial grids instead of centered template sections.
- Real product packaging presented as the primary visual asset.
- Oversized typography, index numbers, strict dividers, and flat color fields.
- A warm paper base with black-green ink and controlled cobalt, citron, and coral accents.
- Square or lightly softened geometry; rounded pills and floating cards are reserved for controls that genuinely need them.
- Sparse, purposeful motion rather than glow, float, shimmer, or ornamental parallax.

The approved design reference is the local visual-companion mockup at `.superpowers/brainstorm/vitalis-index-20260723/content/vitalis-index-homepage.html`.

## 3. Brand and Visual Tokens

### Color

| Token | Value | Use |
| --- | --- | --- |
| Paper | `#F4F1E8` | Primary page background |
| Ink | `#11261C` | Text, dividers, navigation, primary buttons |
| Cobalt | `#2454FF` | Primary editorial accent and selected states |
| Citron | `#D9FF43` | High-energy secondary accent and hover states |
| Coral | `#FF705D` | Tertiary accent and occasional section marker |
| White | `#FFFFFF` | Product-image surfaces and contrast text |
| Danger | `#C9362B` | Errors and destructive actions only |

Colors remain flat. Gradients, metallic text, glow effects, translucent glass, decorative noise, and green-on-green wellness styling are removed.

### Typography

- Body and interface: `DM Sans` through `next/font/google`.
- Display and editorial emphasis: `Instrument Serif` through `next/font/google`.
- Headings use tight, deliberate tracking; body copy keeps a comfortable reading measure.
- Small uppercase labels are limited to navigation metadata and section indexing, never used for long copy.
- Body text remains at least 15px on desktop and 16px for primary mobile reading content.

### Shape and Lines

- Standard divider: 1px Ink at 24–32% opacity; major structural divider: 1px solid Ink.
- Default radius: 0–6px. Circular geometry is reserved for icon controls.
- Shadows are limited to product cutout grounding and the cart drawer; layout separation relies on spacing and rules.

### Motion

- Standard transition: 180–240ms with ease-out.
- Entry motion: opacity plus no more than 8px vertical movement.
- Product hover: small image scale or image swap, never both with a large card lift.
- Respect `prefers-reduced-motion`; no essential information depends on animation.

## 4. Global Shell

### Header

The header becomes a two-tier structure:

1. A 32–36px Ink utility strip with free-shipping threshold, catalog count, and returns information.
2. A 76–92px Paper navigation row with the Vitalis wordmark, concise primary navigation, and circular browse/cart controls.

Desktop primary navigation:

- The Index → `/shop`
- New & Noted → `/shop` in this scope; adding a new sort-query contract is not required for the visual redesign
- Standards → `/about#standards`
- Our Edit → `/about`

The six product categories remain available in the mobile navigation and in the homepage index. The existing non-functional search button must not remain a dead control; within this scope it becomes a clearly labelled browse shortcut to `/shop` rather than adding a new search subsystem.

The header remains sticky, but scroll treatment uses an opaque Paper surface and divider rather than glass blur and heavy shadow.

### Footer

The footer uses the same index language: a large editorial Vitalis wordmark, compact navigation columns, a flat newsletter row, and policy links. Existing legal routes and contact details remain unchanged. Newsletter submission remains presentation-only unless a real endpoint already exists; the UI must not claim a successful subscription without one.

### Cookie Banner and Toasts

- Cookie banner becomes a compact Ink/Paper editorial bar with square actions.
- Toasts use the same flat geometry and color tokens.
- Existing behavior and persistence remain unchanged.

## 5. Homepage

The homepage is reduced from eight similarly weighted sections to five clearly differentiated editorial beats.

### 5.1 Hero and Health-Goal Index

- Asymmetric 7/5 desktop grid with copy on Paper and product stage on Cobalt.
- Primary headline: **“Supplements, selected with intent.”**
- Supporting copy explains selection and comparison without claiming medical authority.
- Primary CTA: **Shop the index** → `/shop`.
- Secondary link: **Our standards** → `/about#standards`.
- Product stage uses real images from the existing product catalog only. No AI-generated packages or substitute product photography may ship.
- Six health goals form a full-width numbered index below the hero, each linking to `/shop?cat={slug}`.

On mobile the copy and product stage stack, the headline scales down without clipping, and the six-goal index becomes a two-column grid.

### 5.2 Current Edit

- Show four real products selected from the existing API response, maintaining current data flow.
- Use an editorial product row with one featured item and three supporting items at large breakpoints; fall back to a two-column then single-column grid.
- Product titles, prices, ratings, review counts, images, and stock state must come from product data.
- Preserve hover image swapping and quick add.

### 5.3 How Vitalis Edits

Replace unverifiable certification claims and the fictional founder story with a transparent selection-process section:

- Label clarity
- Formula usefulness
- Product completeness
- Availability and image quality

This section describes Vitalis's catalog-selection behavior only. It must not imply laboratory testing, FDA approval, physician endorsement, or certification unless the product data contains verifiable evidence.

### 5.4 Category Focus

Use two alternating category features sourced from real catalog imagery, with a clear category count and a single CTA. Category focus rotates visually through Cobalt, Citron, and Coral but does not require new data or personalization.

### 5.5 Newsletter / Closing Statement

End with a strong editorial statement and the existing newsletter UI. If no backend exists, keep the form honest: no fabricated success state and no promise of exclusive drops that cannot be delivered.

### Removed Homepage Content

- Remove the three hard-coded customer testimonials and named physician endorsement.
- Remove the fabricated aggregate site rating and review count.
- Remove unsupported GMP, ISO-lab, clean-ingredient, and founder claims.
- Remove guide cards that link to unrelated pages instead of real article routes.
- Remove generic Unsplash wellness imagery when real catalog imagery can communicate the section.

## 6. Shop and Product Cards

### Shop Header and Controls

- Replace the generic breadcrumb/title block with a numbered category masthead.
- Display the real product count prominently.
- Category navigation becomes a ruled index row or compact mobile scroller, not a collection of rounded pills.
- Sort remains client-side and preserves the existing options and query behavior.
- Correct the generic “premium teas” fallback copy to supplement-specific copy.

### Product Grid

- Four columns on wide desktop, three on smaller desktop, two on tablet, one or two on mobile according to available width.
- Product image area uses a clean White or Paper stage and `object-contain` where packaging would otherwise crop.
- Product information reads as a structured list below the image: goal/category marker, title, rating evidence, price.
- Quick add appears as a flat Ink action on hover/focus and remains accessible by keyboard.
- Hover image swapping, real image fallbacks, cart interaction, toast behavior, and product URLs remain unchanged.

## 7. Product Detail

- Keep the server-rendered SEO shell, metadata, canonical URL, JSON-LD, and 404 behavior untouched.
- Recompose the client detail UI into a 7/5 editorial grid.
- Gallery sits on a category-colored stage with square thumbnails and a clear image counter.
- Product title, rating, price, description, variants, quantity, stock state, and add-to-cart action remain data-driven.
- Variant buttons use square segmented controls; unavailable variants retain disabled semantics.
- Shipping and returns become ruled rows instead of a rounded trust card.
- Product details and real written reviews become full-width editorial sections. No written review is shown when `reviews[]` is empty.
- Preserve desktop image zoom and mobile sticky add-to-cart behavior.

## 8. Cart, Drawer, and Checkout

### Cart Drawer

- Flat Ink header, Paper body, ruled item rows, and a full-width Cobalt or Ink checkout action.
- Product thumbnails keep fixed dimensions and real image fallbacks.
- Quantity and remove behavior remain unchanged.

### Cart Page

- Use a two-column editorial layout with ruled item rows and a sticky summary on desktop.
- Remove nested rounded cards.
- Preserve quantity updates, removal, totals, and links.

### Checkout

- Present the form as one continuous ruled document with clear section numbering.
- Inputs use square fields, visible labels, strong focus states, and adequate touch targets.
- Order summary remains sticky on desktop and follows the form on mobile.
- Payment remains an honest informational section; no fake payment completion flow is introduced.

## 9. Secondary Pages

- About adopts the selection-process story and supplies the `#standards` anchor.
- Privacy, Terms, Refund, and Returns retain their text and routes but receive the new typography, spacing, and divider system.
- No legal copy is changed as part of visual redesign.

## 10. Component Boundaries

The implementation should introduce focused presentational units rather than expanding `app/page.tsx` further:

- `HomeHero`
- `HealthGoalIndex`
- `CurrentEdit`
- `SelectionStandards`
- `CategoryFeature`
- `EditorialNewsletter`
- Reworked `Header`, `Footer`, `ProductCard`, `ProductDetailClient`, `CartDrawer`, and shared form/button primitives

All product data continues to flow through the existing `/api/products` client on the homepage and local data access where already used by server SEO routes. Zustand remains the source of truth for cart and UI state.

## 11. Accessibility and Performance

- Maintain semantic headings and landmark regions.
- Every control receives an accessible label and visible keyboard focus.
- Color contrast must meet WCAG AA; accent colors are not used as the only indicator of state.
- Touch targets are at least 44×44px.
- Existing `next/image` and `ResilientImage` behavior remains in place.
- Hero product imagery may load eagerly; below-the-fold product and category imagery remains lazy.
- No additional runtime dependency is introduced.

## 12. Verification and Acceptance Criteria

### Automated

- `npm test`
- `npx tsc --noEmit`
- `npm run build`
- `rg "<img" app components` returns no native image tags.
- Product contract remains 120 unique IDs and slugs, 20 per category.
- Existing SEO, sitemap, robots, API, and product 404 tests continue to pass.

### Browser Regression

- Desktop and mobile homepage match the approved visual direction.
- Header navigation, category links, product hover/focus, quick add, cart drawer, and mobile menu work.
- Shop filtering and sorting still return correct product counts.
- Product gallery, image zoom, variants, quantity, sticky mobile cart, and JSON-LD remain correct.
- Cart and checkout retain functional quantity controls and accurate totals.
- No clipped headings, horizontal overflow, layout shift, missing product images, or dead primary controls.

### Content Integrity

- No invented reviews, endorsements, certifications, laboratory claims, or founder story appear.
- All displayed product facts come from the existing 120-product data set.
- Only authentic product images from the existing catalog are used for product representation.

## 13. Non-Goals

- No product-data recrawl or catalog reselection.
- No database, CMS, account system, payment processor, or newsletter service.
- No change to `/api/products`, Product types, product IDs, slugs, pricing, variants, ratings, or reviews.
- No deployment.
- No new routes beyond existing page anchors and query-string links.
