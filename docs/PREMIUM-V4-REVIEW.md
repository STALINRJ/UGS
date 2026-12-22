# Premium V4 — recovered review checkpoint

Recovered from the three complete V4 source parts, based on `polish/ui-ux` commit `b939a217c389852dd467f0446e393a1ca74bb548`. The 34 original source files are preserved. The older components and utilities explicitly superseded by V4 are removed; the existing product catalogue, original images, fonts, dependencies, lockfile and other base files are retained.

**Review branch only. Do not merge or deploy without business-owner approval.**

Recovery checks: file boundary/completeness, duplicate selection (complete Part 3), relative imports against the retained base tree, and JSON parsing. No dependency installation, TypeScript typecheck, lint, production build, visual browser tests or device tests were completed during recovery.

## Original V4 launch notes

UNTESTED
- Everything. Run npm ci, npm run typecheck, npm run lint, npm run build and npm run preview first.
- Layout at 360, 390, 768, 1024, 1440 and 1920 px; Safari, Firefox and real phones; screen readers; Lighthouse.
- Hero animation speed on low-cost phones.
KNOWN LIMITS
- Page and filter transitions need the browser View Transitions feature. Other browsers change instantly.
- Scroll-linked reveals need scroll-driven animation support. Other browsers show the content normally.
- The hero uses halftone drawings. Add a transparent machine cut-out to the "photo" field of a slide in
  src/components/HeroCarousel.tsx to show a real machine there.
- The enquiry form opens an email draft. It does not send anything itself.
- Page titles and descriptions are set in the browser. Some link previews will show only the index.html values.
- Original photos are used at their current size. Add smaller versions for tiles and thumbnails before launch.
- ESLint may give "react-refresh/only-export-components" warnings for router.tsx, enquiry.tsx and ProductTile.tsx.
OWNER TO CONFIRM
- Phone, email, hours, address and domain in src/utils/contact.ts.
- "Nearly two decades of experience", annual maintenance contracts and on-site repair.
- CRON relationship and all product conditions.
- Privacy page wording.
- "Brands we support" from the old footer is left out until its wording is approved.
- Halftone version of the UGS mark, and photo licences.
- Social sharing image (og:image) is still needed.
