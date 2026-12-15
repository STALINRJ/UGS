# Testing

Run against the production build (`vite preview`) in headless Chromium.

## Tested (automated, all passing)
- Hero route "Spare parts" filters the catalogue to the 3 spare-part listings.
- Product row opens with Enter; focus starts on Close; Escape closes; focus returns to the row; Tab stays inside the open window.
- Gallery next/previous works.
- "Enquire" closes the window, fills "I would like to enquire about: <product>" and "Product Enquiry", focuses "Your name", unlocks page scroll.
- Submitting hands a composed `mailto:` draft to the email app; the confirmation says nothing has been sent yet. No "sent successfully" text anywhere.
- "Request a service visit" sets the category to "Machine Service".
- First Tab reaches the skip link; focus ring visible.
- All `tel:` links use +91 97411 01035.
- No horizontal overflow at 360, 375 and 390px; call button visible in the phone header.
- Phone menu: closes on selection, lands on the section with the heading below the sticky header.
- Phone product window: enquiry bar visible, no sideways scroll.
- Reduced motion disables transitions.
- `npm run typecheck` and `npm run build` pass. No script errors.

## Inferred, not tested
- Real devices (iOS Safari, Android Chrome), real email apps and real phone dialling.
- Screen-reader output (VoiceOver, TalkBack) — semantics were checked in code only.
- Colour contrast was calculated, not audited with a browser tool: body text 8.3:1, muted text 5.2:1, light text on charcoal 8.0:1, white on red buttons 5.9:1, placeholders 5.4:1.
- Reference photos: the test sandbox has no internet, so the galleries showed their "couldn't be loaded" message. They should load on a live site.
