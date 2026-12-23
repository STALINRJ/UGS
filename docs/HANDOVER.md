# Handover

**Updated:** 23 December 2026
**Branch:** `redesign/v5`, from `redesign/premium-v4`. Local commits only: not pushed, merged or deployed.
**Status:** Design direction set by Stalin on 23 December: like the original Bolt site. The site now uses that look: dark workshop hero, Bebas Neue capitals in white and red, photo tiles, white product cards. Waiting for his review. Two earlier looks were rejected (plain white v5; the A/B/C directions).

## Done
- All pages rebuilt in the Bolt style. Reference: `main` branch code and `src/assets/image.png`. The live Bolt link blocks automated visits, and the Stitch screens have not been seen.
- About page uses the full text Stalin supplied on 23 December, including Vision and Mission. It replaces the older locked text.
- Hero and tiles are made by `scripts/build-scenes.py` from the real photos. The room is drawn; the machines are real.
- Left out from Bolt because unconfirmed: 30+ years, 5000+ customers, 50K+ parts, 24/7, Pan India, OEM, and the brand-support list.
- Baseline confirmed: V4 installs, typechecks and builds with 0 lint errors and 5 warnings.
- V4 visual layer removed. New tokens and components in `src/index.css` and `src/components`.
- Home, Products, product, Services, About, Contact, Privacy and 404 pages built.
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
3. Add share images.
4. Choose a form service. Until then the form opens an email draft and says so.
