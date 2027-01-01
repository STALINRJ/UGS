# Universal Graphic Services

[![CI](https://github.com/STALINRJ/UGS/actions/workflows/ci.yml/badge.svg)](https://github.com/STALINRJ/UGS/actions/workflows/ci.yml)

The website of Universal Graphic Services (UGS), a prepress and CTP service, spares and machines company in Bengaluru, India.

**Live site: [universalgraphicservices.com](https://universalgraphicservices.com)**

![UGS website on a laptop and two phone screens](.github/images/preview.webp)

## The problem

UGS does not sell online. Work comes through contacts and phone calls, so a printer who had just heard of the company had nowhere to check what it does before calling.

The site has one job: show that UGS is a real, capable company, then get the visitor to call, send a WhatsApp message or write. That decision shapes everything else:

- **No prices, cart or checkout.** Every job is quoted after a conversation.
- **The home page starts with four customer needs:** buy a machine, get service support, find a spare part, or arrange yearly service.
- **The phone number is the main action on every page.**
- **Phones have their own layout,** with a full-screen menu and a call bar within thumb reach.

## Features

- Catalogue of 23 machines, processors, spares and supplies, with search, filters and shareable links
- Enquiry form with photo upload, spam protection and email alerts
- "Plate line" section that draws itself from step to step as you scroll
- Every page written as HTML at build time, with its own title, description and share picture
- Keyboard access, visible focus and support for reduced motion

## Built with

| Area | Choice |
|---|---|
| Interface | React 18, TypeScript, plain CSS |
| Build | Vite 5, with a small prerender script |
| Routing | A small router on the browser's History API |
| Hosting and forms | Netlify, Netlify Forms |
| Checks | ESLint, TypeScript, catalogue check, GitHub Actions |

React and an icon set are the only libraries sent to the visitor.

## Run it locally

You need Node.js 22 or newer.

```bash
git clone https://github.com/STALINRJ/UGS.git
cd UGS
npm ci
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site at `localhost:5173` |
| `npm run build` | Checks the catalogue, builds the site and writes every page as HTML into `dist/` |
| `npm run preview` | Serves the built site |
| `npm run lint` | Checks code style |
| `npm run typecheck` | Checks types |
| `npm run images` | Rebuilds the web photos from `originals/` |

## Project structure

```text
src/
  pages/        One file per page
  components/   Shared parts: header, product card, enquiry form, plate line
  data/         Products, services and other content
  utils/        Contact details, form sending, halftone drawing
  index.css     Design tokens, shared and laptop styles
  phone.css     Phone layout, below 1024 px
public/         Fonts, product photos, share pictures
originals/      Source photos and logos
scripts/        Image processing, catalogue check, page writing
```

Common edits:

- **Phone, email, address or hours:** `src/utils/contact.ts`
- **Products:** `src/data/products.ts`
- **Services:** `src/data/services.ts`

## Deployment

Netlify publishes every push to `main`. Only builds with `UGS_LIVE=true` can be listed by search engines, so previews stay out of Google.

## Rights

© Universal Graphic Services. All rights reserved. The code is public for viewing. The UGS name, logo, text and photos may not be reused without permission. Fonts are under the SIL Open Font License; see `public/fonts/`.
