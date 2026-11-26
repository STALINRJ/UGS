# Changelog — design revamp

## Positioning and copy
- Hero rewritten around prepress and CTP engineering ("Prepress and CTP engineering for printers.") using the approved description, including "nearly two decades of experience in imaging technology".
- Offset-cylinder illustration removed. Replaced by a diagram of the prepress chain (job file → RIP & workflow → CTP platesetter → plate processing → plate to press).
- About uses the approved heading "Your Trusted Partner in Prepress Technology.", the approved description, who UGS works with, and the QCIS philosophy.
- New "repair, upgrade or replace" statement in Service, so UGS reads as engineers rather than a catalogue reseller.
- Approved closing "LET US GROW TOGETHER." in the footer. The tagline appears once, inside the supplied logo.
- Removed: 30+ years, 5000+ customers, 50K+ parts, 24/7 support, Pan India network, "factory-trained", "inspected and certified", "Genuine OEM", "reply within 24 hours".
- Page title and meta description now describe prepress/CTP, not Heidelberg/Komori offset spares.

## Buyer journeys
- Hero offers four direct routes: Equipment, Spare parts, Consumables (each filters the catalogue) and "Machine down? Call".
- Phone number in the header on every screen size (call icon on phones), in the hero, in a large block in Service, in the contact list and in every product window.
- Catalogue rows show a one-line summary, category and condition instead of marketing tags. Category notes say what to send (make, model, part number). New "Ask about a part" action for unlisted items.
- Product window: fixed action bar with "Enquire about this machine/product" and the phone number. Enquiring fills the form (product name and "Product Enquiry" category, as before) and moves focus to "Your name".
- "Request a service visit" fills the form with "Machine Service".
- Reference photo galleries kept but labelled as illustrative, not the actual item.

## Visual design
- One type family (Archivo) instead of Public Sans plus unused Bebas/Manrope config.
- Red used only for primary actions and the hero curve.
- Compact header: 56px phone, 64px laptop. Logo enlarged so the wordmark is legible, proportions unchanged.
- Removed eyebrow labels above every heading and 01–04 numbering on non-sequential content.
- Footer on warm white with the full logo (with tagline).

## Accessibility and technical
- Phone menu opens over the content instead of pushing it, fixing a bug where menu links scrolled past their section.
- Valid definition-list markup for QCIS; dialog uses native `<dialog>` with focus return; reduced motion respected; safe-area insets for notched phones.
- Removed `PressDiagram.tsx` and the Public Sans font. Added `src/utils/contact.ts`. Web-sized copies of the logos added (originals kept).
- No new dependencies, no framework or backend changes. Catalogue schema unchanged; one sentence in one record edited (see CLAIMS-TO-CONFIRM.md).
