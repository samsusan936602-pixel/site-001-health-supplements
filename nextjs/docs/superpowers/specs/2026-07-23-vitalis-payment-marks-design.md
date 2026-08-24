# Vitalis Footer Payment Marks Design

## Context

The legacy footer used small, hand-built inline payment marks with inconsistent proportions and visual weight. The current Supplement Index footer removed that strip, but the approved update restores a polished payment-method row using real sourced assets.

## Approved Direction

- Use the Shopify-originated ActiveMerchant `payment_icons` assets for Visa, Mastercard, American Express, Discover, PayPal, and Apple Pay.
- Store the SVGs locally under `public/payment-icons/`; do not use remote hotlinks, inline SVG, generated logos, or a new npm dependency.
- Render each source SVG at its native `38 × 24` aspect ratio inside a consistent `46 × 30` white tile.
- Use an `8px` gap and allow wrapping on narrow screens.
- Place the group in the final footer utility row with the label `Payment methods`.
- Expose one accessible group label; treat the individual logo images as decorative to avoid repetitive screen-reader output.
- Keep the footer’s existing Ink background, flat borders, square system, copyright, and support email.
- Do not claim that checkout processing is active. The row identifies planned/configurable payment methods while the checkout preview continues to state that payment is disabled.

## Component Boundary

Create `components/layout/PaymentMarks.tsx` as a static server component. It owns the asset list, sizing, wrapping, and accessible label. `Footer.tsx` only positions the component.

## Verification

- Contract test confirms six local assets exist.
- Contract test confirms the component uses `next/image`, contains no inline SVG, and references all six assets.
- TypeScript and production build pass.
- Footer remains responsive and payment marks align to the right on desktop and below copyright on mobile.
