> **Current work: `redesign/v5`.** Read [docs/HANDOVER.md](docs/HANDOVER.md) first. Everything below describes Premium V4 and is kept as history. Its visual rules no longer apply.

# Universal Graphic Services (UGS) — Website

**Project handoff · Premium V4 review checkpoint · 22 December 2026**

UGS is a Bengaluru-based B2B technical partner for the printing and prepress industry, covering computer-to-plate (CTP) systems, plate processors, workflow software, spare parts, consumables, and equipment engineering support. This repository contains the company's website, product showroom and enquiry experience.

The goal is a distinctive, premium industrial website, not a generic catalogue template. It should communicate engineering competence using authentic imagery, careful typography, print-industry art direction and practical buyer journeys. The design must be as strong on mobile as on desktop and remain credible when animations are disabled.

> **Start here:** [redesign/premium-v4](https://github.com/STALINRJ/UGS/tree/redesign/premium-v4). This branch contains the recovered V4 implementation, **not a tested or approved production release**. Do not merge, deploy, change DNS, or modify the live site without owner approval. Validate this checkpoint before starting another redesign.

## 1. Current project status

| Area | Status on 22 Dec 2026 |
|---|---|
| Existing original website | Preserved on `main` at `b06c89d` |
| Previous engineering redesign | Preserved on `polish/ui-ux` at `b939a21` |
| Previous redesign review | [PR #1](https://github.com/STALINRJ/UGS/pull/1) remains open, draft and unmerged into `main` |
| Current implementation | `redesign/premium-v4`, recovered source commit [`f6e6fdc`](https://github.com/STALINRJ/UGS/commit/f6e6fdc626130fdfe58446ac7d03b21232455a32) |
| V4 source recovery | 34 source files restored; 10 superseded source files removed; 63 base files preserved byte-for-byte at the recovery commit; recovery notes added |
| Catalogue and imagery | Original 23-record catalogue and supplied repository photos/logo/font retained; no invented records or binary asset replacement |
| V4 build, lint, typecheck | **Not run** during V4 creation or recovery |
| Browser, mobile, accessibility, actual email handoff | **Not validated for V4** |
| Business claims and visual sign-off | Pending business-owner review |
| Deployment | No V4 deployment or merge performed as part of recovery; public launch status is not established |

The recovery verified file completeness, resolved relative source imports against the retained repository files, parsed JSON configuration, and checked the Git tree. These checks are **not** equivalent to executing the website or proving it is production-ready. The previous development conversation failed to deliver further messages, so the complete three-part V4 source was recovered and committed independently. This README and the review notes make the repository self-contained for continuation without relying on that chat.

## 2. How the project evolved

### October 2026 — original website and catalogue foundations

| Date | Milestone | Git commit(s) |
|---|---|---|
| 25 Oct | Initial UGS product showcase website | [`b06c89d`](https://github.com/STALINRJ/UGS/commit/b06c89d) |
| 26 Oct | Improved responsive layout, navigation, product dialogs and enquiry UX | [`6f6d5b4`](https://github.com/STALINRJ/UGS/commit/6f6d5b4) |
| 27 Oct | Imported supplied product and spare-part imagery into a folder-based catalogue; refined labels, category tiles, responsive interactions and enquiry flow | `54e9b49`, `2299028`, `9999448` |
| 27 Oct | Explored an editorial equipment-led hero, brand header and restored original homepage composition | `55caa60`, `339033d` |

### November 2026 — content and functional baseline

- **6 Nov:** Added approved About Us content and supplied brand image (`7780a6d`); several restoration commits (`9ded549`, `c558672`, `588902a`) preserved earlier design states for comparison.
- **26 Nov:** Imported a prepress-focused engineering redesign for review (`a3e31e8`). The positioning moved away from generic offset-spares marketing toward CTP equipment, compatibility, technical support and practical repair/upgrade/replace decisions. Unsupported marketing claims were removed or marked for confirmation.
- **26 Nov:** Restored supplied product photographs and a browsable equipment catalogue (`b939a21`). This is the authoritative functional/content baseline for subsequent designs. It contains 23 catalogue listings, local imagery and the latest approved About Us wording.
- The previous redesign lives on `polish/ui-ux` and is represented by draft PR #1. Older designs and testing documents are useful historical references, **not** specifications for the current V4 UI.

### December 2026 — premium design exploration and recovery

- **22 Dec, design brief:** A redesign/launch PRD established a higher visual bar: premium, custom-built industrial art direction, excellent static composition, responsive layouts, real catalogue data, frictionless enquiries and production validation. It explicitly locked the latest About Us text from `b939a21`.
- **Premium V1:** A local review checkpoint introduced a richer catalogue, distinct pages, carousel/scroll interactions, product gallery, and preserved enquiry state. Its source and standalone preview were generated; limited source checks were reported, but it was not a GitHub release or a verified production build.
- **Premium V2:** Another source proposal used actual catalogue records, local photos and the latest About text. It specified distinct product/service/about/contact/privacy/404 routes, URL-based browsing and a linked-product enquiry field. It was explicitly supplied as untested code, with a proposed `redesign/premium-v2` review branch. No verified V2 commit was found.
- **V3 / further iteration:** Feedback was that a tidy professional layout still looked too much like a template. The direction was refined toward memorable print-led art direction rather than adding decoration for its own sake. A standalone, independently verified V3 source snapshot was not available during recovery; do not invent a V3 implementation or claim separate testing.
- **Premium V4:** Reimagined the hero as a halftone animation and the headlines as fitted print-poster typography. Added stepped category panels, editorial equipment showpieces, compact parts grids, distinct service compositions and a print-register interpretation of QCIS. The source package explicitly said it had not been run, and requested validation before launch.
- **V4 recovery:** The complete source was reconstructed from all three V4 parts (using the complete final Part 3, not the earlier truncated stylesheet), applied to `b939a21`, and safely committed to `redesign/premium-v4`. Original binaries, dependencies and catalogue records stayed intact. `main`, the prior branch, the existing PR and the live deployment were not changed by recovery.

## 3. Product goals and non-negotiable design rules

The site's primary audiences are commercial printers, prepress/technical leads, maintenance engineers, procurement teams and businesses evaluating a machine, spare or service. Their core jobs are to understand UGS, find the correct equipment or part, judge suitability, and make contact quickly (especially during downtime).

- Preserve the authentic UGS brand mark, its proportions, existing tagline, supplied photos and real catalogue. Do not create fictitious products, fake stock counts, new certifications, prices, warranties, fabricated technical specifications or dealership claims.
- **About Us copy is locked:** `src/pages/About.tsx` carries forward the wording, audience list and QCIS descriptions from `src/components/WhyUs.tsx` at `b939a21`. Changes to layout and typography are fine; do not replace the approved wording with obsolete About/Vision/Mission copy. Reconfirm factual claims before launch.
- Use the new visual identity: industrial ink/white/silver/oxblood, disciplined red accents, wide and condensed Archivo variable typography, fitted headlines, halftone illustrations and offset-print-inspired composition. The UI must look intentional without motion; do not return to a generic SaaS template or card-everywhere layout.
- Make catalogue exploration and enquiries easy. Put phone contact and sensible service CTAs where users need them, not decorative badges. Do not add unrelated accounts, checkout or payment flows unless separately scoped.
- Never imply that an email is sent when only a draft is opened. Never discard typed enquiry information when changing the linked product or service.

## 4. V4 implementation map

### Pages and main user journeys

| Path | Role |
|---|---|
| `/` | Three-scene hero, category navigation, featured equipment, selected service content and routes into the showroom |
| `/products` | All products by default; category/condition filters, text search, grouped machine showpieces and compact product contact sheets, empty-state/unlisted-item enquiry |
| `/products/:slug` | Addressable product detail, authentic gallery, condition where supplied, specs/features/applications when available, relevant enquiry action |
| `/services` | Installation, maintenance/AMC, troubleshooting/repair, upgrades and spares supply; service-specific contact CTA |
| `/about` | Locked About text, audiences served and QCIS (Quality, Cost, Innovation, Sustainability) |
| `/contact` | Contact details and enquiry form with product association, field validation, mailto draft and honest confirmation |
| `/privacy` | Draft notice for current mailto-only behaviour; owner approval required |
| Unknown route | Recovery links in a 404 screen |

The router supports browser history and direct routes. `src/main.tsx` translates old home-page hash routes (`#products`, `#services`, `#about`, `#contact`, and legacy product links) to the new route structure. Catalogue filtering uses `category`, `condition` and `q` URL query parameters. Verify deep links, back/forward and refreshed routes on the actual static host.

Catalogue baseline: **23 records** — 7 CTP, 2 processors, 12 spare parts, 1 consumable and 1 software listing. The categories and names come from the existing data, not a new stock/inventory service. Some grouped parts lack confirmed model-level detail; do not guess. Product links are derived from title slugs; changing a title can break an existing shared URL, so introduce redirects or stable identifiers if renaming becomes necessary.

### Enquiry behaviour

`EnquiryProvider` wraps the application. It stores topic, linked product, reference/model or part number, name, email, phone, company and message in React state. A product CTA sets the relevant topic and linked product. A general/service CTA clears a previously linked product while preserving visitor-entered fields. In-page navigation should preserve the form; a full browser reload resets it. Validate all these cases.

The current form validates required fields and composes a `mailto:` URL. It **does not** submit to a server, database, CRM, or transactional-email API. The visitor reviews the draft and presses Send in their email app. A draft-opened notice is not proof of delivery. If direct submission is needed later, scope a secure form backend separately (server-side validation, spam protection, delivery/failure handling, privacy/retention policy and end-to-end testing). Do not add credentials to frontend code.

### Visual and engineering implementation

- `HeroCarousel`: three manually navigable scenes (UGS mark, CRON CTP H Series, spare-parts compatibility); arrows, indicator buttons, keyboard and swipe handlers. It is not currently an auto-rotating carousel. The hero is canvas halftone artwork; the optional `photo` field can layer in an approved transparent machine cut-out.
- `src/halftone/`: vector-like canvas figure definitions, dot sampling and scene animation with a laser-scan transition. It is a bespoke visual system, not a new dependency. Review fidelity to the actual logo and performance on lower-end devices.
- `FitText`: fitted headline measurements for poster-like typography. Test very short, long and narrow labels, resizing and font loading.
- Product photos use real catalogue paths and a halftone fallback if imagery is unavailable. Gallery supports navigation/lightbox interactions; test focus, Escape, touch and full-size rendering.
- `src/index.css`: mobile-first global styles, responsive breakpoints at 700, 900 and 1024 px, CSS variables, band layouts, motion rules and focus styles. Desktop content width is capped at 1440 px. The self-hosted Archivo variable font is retained with its OFL licence.
- `src/router.tsx` uses React and browser History APIs, with View Transitions when supported. Scroll-linked reveals are progressive enhancement, with normal static content in unsupported browsers; reduced-motion behaviour must be tested. No router package was added.
- `usePageMeta` sets page titles, description, robots metadata, canonical and Open Graph fields in the client. The Vite config emits a sitemap from the catalogue. Client-generated metadata may not appear to every social preview or crawler. The configured domain and indexing policy require approval.

## 5. Repository layout and maintenance guide

```text
src/
  main.tsx                 Entry point, legacy link redirects, enquiry provider
  App.tsx                  Page resolution, shared layout and route focus
  router.tsx               Client-side routing, history, transitions
  enquiry.tsx              Shared enquiry form state and CTA handoff
  index.css                Design system, layouts, responsive/motion rules
  pages/                   Home, Products, ProductPage, Services, About,
                           Contact, Privacy and NotFound
  components/              Header, Footer, HeroCarousel, FitText, Halftone,
                           CategoryWedge, ProductImage, ProductTile, Gallery
  data/products.ts         Original catalogue data — preserve real records
  data/catalogue.ts        Categories, routes, groups, enquiry mapping
  data/services.ts         Service titles, descriptions and enquiry categories
  halftone/                Figure definitions and canvas animation engine
  hooks/usePageMeta.ts     Per-route title, metadata and canonical
  utils/contact.ts         Domain, phone, email, hours and address config
  utils/motion.ts          Reduced-motion detection and swipe handling
  assets/                  Original logo and supplied assets
public/
  catalogue/               Original local product photography
  fonts/                   Archivo variable font and licence
  robots.txt               Indexing/sitemap configuration — review before launch
  _redirects               Netlify/Cloudflare-style SPA fallback
  favicon.png              Existing favicon
vite.config.ts             Vite build, generated sitemap
vercel.json                SPA rewrites for Vercel
```

**Where to edit:** product records in `src/data/products.ts`; categories/URLs in `src/data/catalogue.ts`; business details in `src/utils/contact.ts`; services in `src/data/services.ts`; hero scenes in `src/components/HeroCarousel.tsx`; page composition in `src/pages/`; theme tokens and responsive styling in `src/index.css`. The old `src/components/Contact.tsx`, `Hero.tsx`, `WhyUs.tsx` etc. were intentionally superseded by V4. Do not restore them to fix layout issues without understanding the new routing and enquiry architecture.

## 6. Local development and validation

Stack: React 18, TypeScript, Vite 5, plain CSS, Lucide React icons, npm and the existing ESLint configuration. Tailwind/PostCSS and Supabase dependencies exist in the original lockfile; V4 did not add a backend or any new npm dependency. Use a Node.js version compatible with the existing Vite/ESLint toolchain and pin it for CI after verifying the build. Keep `package-lock.json` unchanged unless a dependency change is justified.

```bash
git clone https://github.com/STALINRJ/UGS.git
cd UGS
git switch --track origin/redesign/premium-v4
# If the branch already exists locally: git switch redesign/premium-v4
npm ci
npm run typecheck
npm run lint
npm run build
npm run dev
```

The dev server normally runs at `http://localhost:5173`. Once the production build succeeds, stop the dev server if needed and run `npm run preview`; test the compiled `dist/` output (not only development mode). Use the URL printed by Vite. Do not assume a deploy merely because the build works.

There is no V4 automated test suite confirmed in the repository. Record exact commands, tool versions, output, failures and fixes. If lint emits `react-refresh/only-export-components` warnings in `router.tsx`, `enquiry.tsx` or `ProductTile.tsx`, inspect them; do not suppress rules globally just to pass. Resolve type/build errors first, then functional and visual regressions.

## 7. Priority roadmap for the person or agent taking over

### P0 — Establish a working baseline (immediate next task)

- [ ] Start from `redesign/premium-v4`, not `main`, not a historical ZIP or preview.
- [ ] Run `npm ci`, typecheck, lint and production build with the existing lockfile. Document and fix any failures; avoid unrelated design changes.
- [ ] Verify the preserved 23 records, actual photo paths, logos/font, unique product slugs and working deep routes. Check that the full catalogue displays without filtering by default.
- [ ] Run the production preview and inspect every route, including one representative product from each category and an invalid product slug.
- [ ] Capture desktop/mobile screenshots and save a clear baseline validation report in the repository.

### P1 — Functional and visual QA

- [ ] Core visits: Home → category → specific product → enquiry; spare-part search → detail → compatibility enquiry; Services → request; direct product URLs; general contact; unknown route.
- [ ] Search, all five categories, conditions, clear/reset, no-result states, URL shareability, back/forward and historical hash redirects.
- [ ] Carousel arrows/dots/keyboard/swipe, gallery navigation/lightbox, menu, focus restoration, no horizontal overflow, and real image loading.
- [ ] Enquiry: type a message/reference and contact details, link product A, switch to product B, then request a service. The typed fields must survive and the stale linked product must clear. Test invalid inputs, valid mailto draft, cancellation/fallback behaviour and honest notice. Test on real email apps, not only mocked browser events.
- [ ] Viewports: 360, 390, 768, 1024, 1440 and 1920 px. Cover Chromium, Firefox and Safari; real Android/iOS devices, touch and reduced-motion settings.
- [ ] Accessibility: keyboard-only traversal, visible focus, logical headings and landmarks, menu/dialog interactions, screen-reader announcements, contrast, zoom and text wrapping.
- [ ] Performance: Lighthouse and real-device inspection; profile halftone canvas/resize/animation; check font shifts and long headline fitting; compress/resize catalogue thumbnails without replacing original photos. The static layout should remain attractive when motion is disabled.

### P2 — Business, content and search readiness

- [ ] Owner verifies contact details, domain, business hours, actual capabilities (including on-site repair and AMC), nearly two decades of experience, CRON relationship and product conditions/availability.
- [ ] Review the latest About copy against `b939a21`, privacy notice, original logo/halftone mark, photos and licensing. Keep the unapproved "Brands we support" claim absent until clear wording is approved.
- [ ] Replace missing specifications only with verified data; confirm that OEM language cannot be interpreted as an authorised dealership. New models/conditions must be approved, not inferred.
- [ ] Approve transparent machine cut-outs for hero photos if desired. Define responsive image sizes/lazy loading and obtain a proper social sharing `og:image`.
- [ ] Confirm canonical URLs, generated sitemap, indexing policy and per-route metadata. The V4 `robots.txt` currently allows crawling and uses the provisional domain; protect any preview/staging with appropriate noindex/access controls before making it publicly available. SPA rewrites and real-host routing must be tested.
- [ ] Decide whether mailto is acceptable for launch or whether to implement a separately scoped, secure direct-enquiry service. Do not claim delivery without evidence.

### P3 — Release only after sign-off

- [ ] Review all screenshots and issues with the owner, revise based on feedback, then re-run QA. Preserve working functionality while improving visuals.
- [ ] Open a review PR for the V4 branch when appropriate, with changes, test evidence and outstanding issues. Do not merge `main` without explicit approval. PR #1 is a different historical branch; avoid mixing unrelated changes.
- [ ] Agree on hosting, preview access, production release plan, fallback/rollback commit, final domain and deployment credentials. Verify direct URLs, 404 handling, phone and email handoff, sitemap/robots and production build on the selected host.
- [ ] Deploy only after owner approval of content, design, functionality, security/privacy and actual build/QA. Monitor the first release and document future catalogue updates.

## 8. Known limitations and honest status

The V4 package was originally untested; the recovery did not magically complete that testing. Canvas hero illustrations are not verified photographs, and original image files may be larger than ideal for tiles. The current form depends on the visitor's email app, and there is no server-side submission or persisted enquiry history. Client-side page metadata can limit social previews; an `og:image` is not configured. New service descriptions and product/brand claims still need fact-checking. View Transitions and scroll-timeline animation are optional browser features. Check the complete original launch notes in [`docs/PREMIUM-V4-REVIEW.md`](docs/PREMIUM-V4-REVIEW.md).

## 9. Document references and handoff discipline

- [`docs/PREMIUM-V4-REVIEW.md`](docs/PREMIUM-V4-REVIEW.md): current checkpoint, original V4 known limits and remaining launch requirements.
- [`docs/CHANGELOG.md`](docs/CHANGELOG.md): earlier prepress redesign decisions (historical).
- [`docs/CLAIMS-TO-CONFIRM.md`](docs/CLAIMS-TO-CONFIRM.md): earlier claim audit; some counts/claims and placeholders are from an older catalogue. Use current data and owner verification rather than blindly applying this document.
- [`docs/TESTING.md`](docs/TESTING.md): historical testing on the earlier single-page implementation. Those passing tests **do not establish V4 passes**; adapt them to the new routes and re-run.
- [Review PR #1](https://github.com/STALINRJ/UGS/pull/1) and [base commit `b939a21`](https://github.com/STALINRJ/UGS/commit/b939a21): previous redesign and authoritative content baseline.

For every completed work batch, commit to the review branch (or a clearly named child branch), record what changed, commands/tests actually run, remaining bugs and decisions requiring the owner. Never invent test results. Keep this README and the relevant review notes current as the project progresses. Save checkpoints to GitHub so another developer or AI agent can resume without an old chat transcript.

### Copy-paste handoff prompt for Codex or another coding agent

> Continue the Universal Graphic Services website from `STALINRJ/UGS` on `redesign/premium-v4`. Read this README and `docs/PREMIUM-V4-REVIEW.md` first. The recovered source checkpoint is `f6e6fdc`, based on `b939a21`. Preserve the existing real catalogue, imagery, locked About copy, print-led V4 visual direction and enquiry-state behaviour. Phase P0 is next: install the exact lockfile, run typecheck/lint/build, fix genuine errors, run the production preview and report screenshots plus actual test results. Then handle P1 in sensible batches. Commit significant, validated progress to the review branch and request owner input only when needed. Do not merge `main`, deploy or change the live domain without approval; do not claim the enquiry is sent when it is only a mailto draft.
