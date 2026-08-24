# DESIGN_SYSTEM.md — health-supplements

## 1. Design Direction

> Vital health supplements & vitamins store with a vital aesthetic.

## 2. Color Palette — Named Tokens

| Token | Hex | Usage |
|-------|-----|-------|
| `--paper` | #FAFDF7 | Page background (warm white) |
| `--ink` | #1A2E1A | Body text / headlines |
| `--primary` | #2E7D32 | Primary button / brand |
| `--accent` | #66BB6A | Accent / promotion / badge |
| `--lavender` | #E8F5E9 | Soft background sections |
| `--peach` | #C8E6C9 | Warm background accents |
| `--chartreuse` | #81C784 | Tertiary accent / highlights |
| `--surface` | #FFFFFF | Card background |
| `--surface-elevated` | #F1F8E9 | Elevated card background |
| `--border` | #C8E6C9 | Borders / dividers |
| `--glow` | rgba(46,125,50,0.12) | Subtle hover glow |
| `--glow-strong` | rgba(46,125,50,0.25) | Active hover glow |

## 3. Typography — Variable Fonts

| Purpose | Font | Source | Axes |
|---------|------|--------|------|
| Display / Headings | Fraunces | Google Fonts | opsz,wght |
| Body / UI | Archivo | Google Fonts | wght |

## 4. Effects

- **Glassmorphism**: `backdrop-filter: blur(16px)` on elevated cards
- **Scroll animations**: `IntersectionObserver` triggers `fadeInUp` / `scaleIn`
- **Hover glow**: `box-shadow: var(--glow)` on interactive elements
- **Variable fonts**: Optical size and weight axes for refined typography

## 5. Spacing & Radius

- Spacing density: airy
- `--radius-sm`: 10px
- `--radius-md`: 16px
- `--radius-lg`: 24px

## 6. Layout

- Homepage: editorial-scroll
- Navigation: top-bar
- Product cards: glass

## 7. Differentiation

This site auto-generated with unique design parameters:
- Category-specific palette: Emerald Vitality
- Font pairing: Fraunces + Archivo
- Layout mode: editorial-scroll
- Card style: glass
- Mood: vital
