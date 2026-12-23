# Handover

**Updated:** 23 December 2026
**Branch:** `redesign/v5`. The Stitch-exact version (`3356f93`) is on GitHub. The enhanced version after it is local until Stalin approves the push. `main` is untouched. Nothing is deployed.
**Status:** Enhanced design finished and waiting for Stalin's review.

## What this site is for
UGS does not sell online. Work comes through contacts and phone calls: annual service, repair, spares, and buying and selling machines. People look UGS up, see that it is a real and capable company, then call. So the phone number is the main action everywhere, and there is no price, cart or quotation wording.

## Design
- Based on Stalin's Stitch design: its hero and services pictures, headline, colours, fonts and dark pill menu. He asked for 60 to 70 percent of the desktop design to carry over to phones and left the rest to us.
- Signature section: the plate line (`src/data/line.ts`, `PlateLine.tsx`). File, platesetter, processor, press, with links to real listings.
- Home order: hero with four needs, plate line, services, machines and parts, short About, contact.
- Halftone dots (`src/utils/halftone.ts`) are drawn in code. They stand for how print works, and are used in two places only.
- Phones have their own layouts: full-screen menu, call bar at the bottom (it hides while a call button is already on screen), swipe steps, swipe cards, compact part rows.
- "Save our number" downloads a contact card built from `src/utils/contact.ts`.
- WhatsApp buttons are ready. Fill in `WHATSAPP_HREF` in `src/utils/contact.ts` after the owner confirms the number.
- The full About text is on the About page, unchanged. Home shows its first paragraph and QCIS.
- Hero and services pictures are decorative and do not show UGS equipment.

## Checks
- Every build stops on a missing or shared product photo (`npm run check:catalogue`).
- `npm run build:standalone` makes one HTML file of the site for review. It is not for launch.
- Not tested: real phones, Safari, Firefox, screen readers, real email apps.

## Blockers
- Owner answers: `OWNER-CONFIRM.md`
- Real photos of the team, workshop and visits, and larger part photos.

## Next: backend and optimisation
1. Prerender every page, so Google and shared links get the right title, text and picture.
2. Choose a form service with spam protection. Until then the form opens an email draft and says so.
3. Share images, domain, hosting, rollback plan.
4. Remove unused files in `src/assets`.
