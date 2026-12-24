# Handover

**Updated:** 23 December 2026
**Branch:** `redesign/v5`, on GitHub. `main` is untouched.
**Status:** Design approved by Stalin and his father. Being tested on a Netlify test link. The domain is not connected.

## What this site is for
UGS does not sell online. Work comes through contacts and phone calls: annual service, repair, spares, and buying and selling machines. People look UGS up, see that it is a real and capable company, then call. So the phone number is the main action everywhere, and there is no price, cart or quotation wording.

## Design
- Based on Stalin's Stitch design: its hero and services pictures, headline, colours, fonts and dark pill menu. He asked for 60 to 70 percent of the desktop design to carry over to phones and left the rest to us.
- Signature section: the plate line (`src/data/line.ts`, `PlateLine.tsx`). File, platesetter, processor, press, with links to real listings.
- Home order: hero with four needs, plate line, services, machines and parts, short About, contact.
- Halftone dots (`src/utils/halftone.ts`) are drawn in code. They stand for how print works, and are used in two places only.
- Phones have their own layouts: full-screen menu, call bar at the bottom (it hides while a call button is already on screen), swipe steps, swipe cards, compact part rows.
- "Save our number" downloads a contact card built from `src/utils/contact.ts`.
- WhatsApp buttons are on, using the phone number (`WHATSAPP_HREF` in `src/utils/contact.ts`).
- The full About text is on the About page, unchanged. Home shows its first paragraph and QCIS.
- Hero and services pictures are decorative and do not show UGS equipment.

## Checks
- Every build stops on a missing or shared product photo (`npm run check:catalogue`).
- `npm run build:standalone` makes one HTML file of the site for review. It is not for launch.
- Not tested: real phones, Safari, Firefox, screen readers, real email apps.

## Hosting and form
- Netlify builds the site with `npm run build` (`netlify.toml`). Each production deploy uses 15 of the free plan's 300 monthly credits, so group changes.
- Every page is written as ready HTML (`scripts/prerender.mjs`) with its own title, description and share picture. Old and wrong links get a real 404 page.
- **Launch switch:** the site asks Google not to list it until `UGS_LIVE` is `true` in Netlify. Then redeploy.
- The enquiry form goes to Netlify Forms, with a hidden trap field and spam filtering. "Enquiry received" shows only after Netlify accepts it. If sending fails, the visitor keeps their text and is offered the phone and their own email.
- `public/__forms.html` lists the form's fields for Netlify. Keep it in step with `src/utils/sendEnquiry.ts`.
- Emails to info@universalgraphicservices.com need a notification set up in Netlify, confirmed once from that inbox. Until then enquiries wait in Netlify > Forms.

## Launch steps
1. Set and confirm the email notification. Send a test enquiry.
2. Stalin and his father test on their phones.
3. After Stalin's explicit yes: add the domain in Netlify, then change only the website records (A for `@`, CNAME for `www`) in GoDaddy. Keep the nameservers and every MX and TXT record, or email stops.
4. Set `UGS_LIVE` to `true`, redeploy, check, then submit the sitemap in Google Search Console.
5. To go back: restore the old website records in GoDaddy (note them down first).

## Open points
- `OWNER-CONFIRM.md`: the owner approved the site in general. Open items are listed there.
- Real photos of the team, workshop and visits, and larger part photos.
- Unused files in `src/assets` can be removed.

## Launch status, 23 Dec 2026

**Where it is:** branch `redesign/v5`, built and published by Netlify project `dashing-sundae-85c0db` (team "Stalin Space", BITS email account). `UGS_LIVE=true`. Production is public; deploy previews are private.

**Done**
- https://dashing-sundae-85c0db.netlify.app is live. Home, Contact, Products and the not-found page checked.
- Form detection on. One test enquiry (name starts "TEST") was accepted and stored; delete it from Netlify Forms when convenient.
- Domain added (primary `universalgraphicservices.com`, www redirects). GoDaddy DNS changed; Netlify reports DNS verification successful.

**Update, 11:25 PM IST:** https://universalgraphicservices.com now loads; www redirects to it. The "Powered by Netlify" badge has been turned off.

**Waiting**
- Email alert to info@universalgraphicservices.com: saved, but someone must click Netlify's confirmation link in that inbox. Until then enquiries are only stored in Netlify Forms.

**Form check, 24 Dec 2026:** empty-form error messages show correctly. Tests from the live domain were accepted and stored. Email alerts to info@ are confirmed and working: a test sent after confirmation reached the inbox at 10:22 AM IST. One non-test enquiry (9:14 AM IST, 24 Dec) arrived before confirmation, so it is only in Netlify Forms. Photo attachment tested from a phone at 11:03 AM: the email arrived with a link to the photo.

**DNS (rollback)**
- A @: now `75.2.60.5`, was "WebsiteBuilder Site".
- CNAME www: now `dashing-sundae-85c0db.netlify.app`, was `universalgraphicservices.com.`
- Not touched: NS, MX (Google), TXT (site verification, SPF, DMARC), other CNAMEs.

**Phone redesign, 24 Dec:** approved by Stalin and published. Styles in `src/phone.css` (below 1024 px only; laptop design checked identical). Also fixes the contact buttons that were cut off on phones. To roll back, restore commit `372f189`.

**Four boxes, 24 Dec:** wording and order from Stalin's father: Want to buy a machine, Need service support, Need a spare part, Want yearly service ("I" dropped so all four match).

**Versions kept on GitHub.** Before each round of changes, save the live version as a `backup/...` branch and never edit it afterwards. To go back, bring that version into `redesign/v5` and push.
- `backup/v1-launch`: the site at launch, first phone design.
- `backup/v2-phone-redesign`: new phone design, before the four boxes changed.
- `backup/v3-four-boxes`: four boxes reworded, before the WhatsApp logo, shorter service names and laptop bar blur.
- `backup/v4-before-google`: complete site, before Google's proof file was added.

**Final check, 24 Dec:** 30 pages at five screen sizes, 40 internal links, images, titles, page errors and accessibility: no problems found. Main content shows in about 1.7 s on simulated slow 4G.

**Google Search Console:** `public/googlef01823f079faecde.html` proves ownership. Do not delete it. Owner account: Stalin's BITS email. Sitemap submitted 24 Dec, all 29 pages found. Google last read the home page on 14 Dec (the old "Launching Soon" page); "Request indexing" failed from the automated browser, so Stalin should press it himself.

**Google Business Profile:** UGS already has a listing on Maps. Do not create a second one. It cannot be managed from the BITS account (service blocked), so use info@. Image set prepared 24 Dec; not uploaded yet.

**Site icon:** square UGS symbol since 24 Dec. Version before it: `backup/v5-before-square-icon`.

**Next**
1. Check the site on a real phone.
2. Press "Request indexing" for the home page in Search Console.
3. Check that GoDaddy auto-renew is on.

**Accounts:** Netlify and Search Console stay on Stalin's BITS email. He has it until 2028, then it becomes his alumni address, so no move is planned.

**24 Dec changes:** Agfa machines renamed to N-TR and N-SA (old addresses redirect), experience line now "more than two decades", WhatsApp added. Owner's father answers enquiries.

An empty, unused Netlify project `universal-graphic-services` was created by mistake on the other account; delete only with the owner's OK.
