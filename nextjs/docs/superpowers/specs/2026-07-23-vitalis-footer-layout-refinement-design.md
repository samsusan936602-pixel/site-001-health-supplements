# Vitalis Footer Layout Refinement

## Goal

Make the footer feel composed and editorial instead of sparse and loosely grouped, while preserving the existing Supplement Index visual language, content, links, payment marks, and responsive behavior.

## Current Problems

- The desktop footer uses a broad two-column split with too much vertical padding, creating a large inactive area below the link groups.
- `Shop by need` occupies two internal columns while `Support` and `Legal` float as narrow columns, so the visual weight is concentrated in the middle.
- The brand block and directory block do not have a strong shared baseline or structural divider.
- Link wrapping and uneven column widths make the category directory look irregular.

## Approved Direction

Use a compact editorial directory layout:

- Retain the Ink background, Citron accent, Instrument Serif display type, DM Sans body type, square edges, and thin rules.
- Keep two major desktop zones: brand/updates on the left and the directory on the right.
- Add a subtle vertical rule between the two zones on large screens.
- Give the directory three intentional tracks: a wider `Shop by need` track and two equal utility tracks for `Support` and `Legal`.
- Keep category links in two balanced subcolumns, but normalize widths and vertical rhythm so paired rows align.
- Reduce the main footer’s desktop vertical padding from 80px to 56px.
- Reduce the oversized brand wordmark so it supports rather than dominates the link directory.
- Preserve the existing bottom utility row with copyright, payment marks, and support email.

## Responsive Behavior

- Desktop (`lg` and wider): brand and directory sit side by side with a vertical separator.
- Tablet: brand sits above a three-column directory.
- Mobile: brand, category directory, and support/legal groups stack in reading order; support and legal remain side by side when space allows.
- Payment marks remain fully visible, wrap only when necessary, and never overflow.

## Accessibility And Interaction

- Preserve semantic headings and lists.
- Preserve visible link text and hover states.
- Maintain readable contrast on the Ink background.
- Keep all existing URLs and mail links unchanged.
- Do not add decorative symbols, fake assets, or new dependencies.

## Scope

Modify `components/layout/Footer.tsx` only, plus focused contract coverage if needed. Do not change site content, routes, product data, payment assets, header, or checkout behavior.

## Acceptance Criteria

- Desktop footer has visibly reduced dead space.
- Brand, category, support, and legal sections share a clear top alignment.
- Category rows feel evenly spaced and do not collide with utility columns.
- Mobile footer remains readable without horizontal overflow.
- All current links and payment marks remain present.
- TypeScript, tests, and production build pass.
