# Handover

**Updated:** 23 December 2026
**Branch:** `redesign/v5`, from `redesign/premium-v4`. Local commits only: not pushed, merged or deployed.
**Status:** The site now follows Stalin's own Stitch design (final export, 23 December): Space Grotesk, Instrument Sans and Space Mono, glass pill menu, rounded white cards, charcoal and cool grey. Waiting for his review. The Bolt-style version before it is commit `3627fd2`.

## Done
- Stitch design system applied to every page. Its token file is in `design-directions/stitch/`.
- Changed from Stitch on purpose: real photos for all 23 products (its catalogue repeats photos), a working form, the street address, no repeated "Ask UGS" line on cards, and no "genuine", "verified" or "laser calibration" claims.
- Hero and services pictures are Stalin's Stitch images, at his request (`originals/stitch`). They are decorative and do not show UGS equipment. The real CRON hero is saved as `design-directions/hero-cron.webp`.
- At Stalin's request, Home follows the Stitch desktop page exactly: heading, tab, card, form and footer sizes, six range items, four service cards. Our wording stays within the Stitch text lengths. He will name any further change himself, so do not add design changes unasked. The sizes are in the "Exact Stitch homepage sizes" block of `src/index.css`.
- Service cards on Home are clickable and open the enquiry form with the category chosen. The Services page keeps all five services in full.
- Home keeps Stitch's order. Phones show a shorter About with a link to the full page.
- About page uses the full text Stalin supplied on 23 December, including Vision and Mission. It replaces the older locked text.
- `scripts/build-scenes.py` makes the part-help picture and the spare CRON hero from real photos.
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
Pass: all 23 products open with their own title and photo; search, filters, refresh, back, old links; form errors; typed text kept when the product changes; no sideways scroll at 360, 390, 768, 1024, 1440 and 1920 px.
Not tested yet: real email apps, Firefox, Safari, real phones, screen readers, Lighthouse.

## Blockers
- Owner answers: `OWNER-CONFIRM.md`
- Better originals for the weak photos. The BITS Drive folders `spares` and `Products` hold the same 37 file names as the repository (compared by name, not by content).

## Next (Phase 3, after approval)
1. Prerender every route. Page text is still created in the browser.
2. Match any new photos against `IMAGE-AUDIT.md`.
3. Add share images.
4. Choose a form service. Until then the form opens an email draft and says so.
