# Universal Graphic Services — website

React + TypeScript + Vite. No backend: enquiries open a draft in the visitor's email app.

```
npm ci            # install
npm run dev       # local preview at http://localhost:5173
npm run typecheck
npm run build     # production files in dist/ — upload dist/ to any static host
```

## Where to edit things
- Catalogue listings: `src/data/products.ts` (schema unchanged).
- Phone, email, hours: `src/utils/contact.ts` (one place for the whole site). Address: `src/components/Contact.tsx`.
- Colours, type scale and spacing: top of `src/index.css`.

## Design system
- Type: Archivo (SIL OFL 1.1, self-hosted in `public/fonts`), one family. Headings use its wide cut (`font-stretch: 116%`) to echo the logo's lettering.
- Colour: charcoal `#222326`, warm white `#faf8f4`, UGS red `#c8141f` reserved for actions and the hero curve.
- The hero's lower edge sweeps like the curve in the UGS mark. This is the one decorative device on the page.
- Layout: 1200px max width; breakpoints at 600px, 900px (laptop) and 1100px (full header).

See `docs/CHANGELOG.md`, `docs/CLAIMS-TO-CONFIRM.md` and `docs/TESTING.md`.
