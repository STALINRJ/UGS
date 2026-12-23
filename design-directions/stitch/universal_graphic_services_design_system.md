---
name: "Universal Graphic Services"
description: "Swiss-industrial editorial design system for Universal Graphic Services (UGS), a Bengaluru-based B2B prepress, CTP equipment, spares, and engineering partner."
---

## Overview

Universal Graphic Services (UGS) pairs industrial engineering authority with a contemporary, curved Bento-grid layout, frosted glassmorphic navigation and overlays, soft ambient depth, and disciplined UGS red accents. The design replaces stiff geometric boxes with smooth rounded containers (`16px`–`32px`), pill controls, and fluid light/dark polarity shifts.

## Colors

The palette pairs deep architectural charcoal grounds with a Cool Architectural Grey canvas, pure white photography plinths, and disciplined UGS red actions.

- **Primary (`#C8141F`):** Accessible brand red used for primary conversion actions, tuned to pass WCAG AA contrast with white text.
- **Brand Red (`#E30613`):** Official UGS logo red reserved strictly for hairline registration marks, active navigation rules, and non-text brand accents.
- **On-Charcoal Red (`#FF6B6B`):** High-contrast coral-red micro-label accent for dark charcoal surfaces.
- **Charcoal Grounds (`#141618` / `#1E2124`):** Deep industrial charcoal for the header, hero stage, services band, and footer.
- **Cool Architectural Grey (`#EDF0F4` / `#E2E6EC`) & Plinth White (`#FFFFFF`):** Neutral brushed-aluminium cool grey ground paired with crisp white product stages and `#CFD5DE` hairline borders so varied machine and spare-part photographs sit cleanly.

```yaml
colors:
  brand-red: "#E30613"
  on-charcoal-red: "#FF6B6B"
  charcoal: "#141618"
  charcoal-elevated: "#1E2124"
  on-charcoal: "#F4F2ED"
  on-charcoal-muted: "#A8ABB0"
  charcoal-rule: "#2E3238"
  cool-canvas: "#EDF0F4"
  cool-surface: "#E2E6EC"
  cool-field: "#F7F9FB"
  cool-rule: "#CFD5DE"
  ink: "#141618"
  ink-muted: "#4A5058"
  success: "#24573B"
  on-success: "#FFFFFF"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  light:
    primary: "#C8141F"
    primary-hover: "#A10F18"
    on-primary: "#FFFFFF"
    background: "#EDF0F4"
    on-background: "#141618"
    surface: "#FFFFFF"
    on-surface: "#141618"
    surface-variant: "#E2E6EC"
    on-surface-variant: "#4A5058"
    outline: "#6E7580"
    outline-variant: "#CFD5DE"
  dark:
    primary: "#E32D2F"
    primary-hover: "#C8141F"
    on-primary: "#060606"
    background: "#141618"
    on-background: "#F4F2ED"
    surface: "#1E2124"
    on-surface: "#F4F2ED"
    surface-variant: "#282C30"
    on-surface-variant: "#A8ABB0"
    outline: "#898C91"
    outline-variant: "#2E3238"
```

## Typography

A precision-engineered typographic hierarchy pairing **Space Grotesk** for architectural display and section headings, **Instrument Sans** for crisp neo-grotesque body copy and controls, and **Space Mono** for part numbers, registration tags, and technical metadata.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 72px
    fontWeight: 700
    lineHeight: 74px
    letterSpacing: -2px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.75px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 48px
    letterSpacing: -1px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-sm:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 25px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.3px
  mono-sm:
    fontFamily: "Space Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.6px
```

## Layout & Spacing

The layout uses an **asymmetric 12-column editorial grid** (`1360px` max width) on desktop, collapsing to **8 columns** on tablet and **4 columns** on mobile (`390px`) with generous gutters. Sections breathe with `96px` vertical rhythm on desktop and `56px` on mobile, separated by polarity shifts and `1px` hairline rules rather than nested boxes.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  section-desktop: 96px
  section-mobile: 56px
```

## Elevation & Depth

Depth is achieved through **tonal polarity shifts** (Charcoal `#141618` vs Warm Stone `#F4F1EA` vs Surface White `#FFFFFF`), **frosted glassmorphic panels** (`backdrop-blur-xl` with subtle translucent borders over darkroom photography), and **soft ambient shadows** on elevated studio cards.

## Shapes

Containers use **smooth, modern curves (`16px`–`32px`)** for Bento grid holders, studio product cards, and showcase panels, paired with **pill-shaped (`9999px`)** navigation bars, filter chips, and primary action buttons.

```yaml
rounded:
  none: 0px
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 24px
  xl: 32px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate (`150ms` for state changes, `220ms` for drawer transitions). Hover states shift border/underline rules and text contrast cleanly without bouncing or layout shifts. `prefers-reduced-motion` is respected.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.25, 0.46, 0.45, 0.94)
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Authoritative, technical, and transparent—written for printing-business owners, procurement leads, and maintenance engineers.
- **Capitalisation:** Sentence case for headings and actions; uppercase monospace reserved for short part codes and technical metadata.
- **Action Labels:** Clear outcome-driven verbs (`Explore equipment`, `Inspect specifications`, `Request quotation`, `Call +91 97411 01035`).
- **Honest Fallbacks:** Never fabricate dimensions, throughput, or stock status; use `"Contact UGS to confirm specifications, compatibility and availability."`
