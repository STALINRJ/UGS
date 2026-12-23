# Handover

**Updated:** 23 December 2026
**Branch:** `redesign/v5`, from `redesign/premium-v4`. Local commits only: not pushed, merged or deployed.
**Status:** The first v5 visual design was REJECTED by Stalin on 23 December as generic. The code, data, tests and enquiry flow stand; the look does not. Three new homepage directions (A parts bench, B yellow room, C brand red) are with him to choose from. Sources are in `design-directions/`.

## Done
- Baseline confirmed: V4 installs, typechecks and builds with 0 lint errors and 5 warnings.
- V4 visual layer removed. New tokens and components in `src/index.css` and `src/components`.
- Home, Products and product pages built. Services, About, Contact, Privacy and 404 use the same system but are first versions.
- Photos renamed and resized (`npm run images`). Originals are in `originals/catalogue`.
- Every build runs a photo check and stops on a missing or shared main photo (`npm run check:catalogue`).
- New logos in place: `white-without-tagline` in the header, `black-without-tagline` in the footer. All nine supplied files are in `originals/logos`.
- The ECRM and CAN LD photo backdrops were made white so they blend like the rest. The products were not altered.
- `npm run build:standalone` makes one HTML file of the whole site for design review. It is not for launch.
- Removed Supabase, Tailwind, PostCSS and Autoprefixer. Nothing used them.

## Tested on the production build (Chromium)
Pass: all 23 products open with their own title and photo; search, filters, refresh, back, old links; form errors; typed text kept when the product changes; no sideways scroll at 360, 390, 768, 1024 and 1440 px.
Not tested yet: real email apps, Firefox, Safari, real phones, screen readers, Lighthouse, 1920 px.

## Blockers
- Owner answers: `OWNER-CONFIRM.md`
- Better originals for the weak photos. The BITS Drive folders `spares` and `Products` hold the same 37 file names as the repository (compared by name, not by content).

## Next (Phase 3, after approval)
1. Prerender every route. Page text is still created in the browser.
2. Match any new photos against `IMAGE-AUDIT.md`.
3. Finish Services, About, Contact, Privacy and 404. Add share images.
4. Choose a form service. Until then the form opens an email draft and says so.
