# Business claims that need confirmation

## Removed from the site (restore only if confirmed)
- "30+ years of experience" — conflicts with the approved "nearly two decades".
- "5000+ satisfied customers", "50K+ parts delivered", "24/7 technical support", "Pan India service network".
- "Factory-trained technicians", machines "inspected and certified", "Genuine OEM" parts.
- "Our team will get back to you within 24 hours."

## Edited in the catalogue data (`src/data/products.ts`)
- CTP Machine: "Refurbished to OEM standards with a full performance certification." changed to "Refurbished unit; condition details are shared on enquiry."

## Still on the site, unverified
- All eight catalogue listings and their specifications are legacy placeholder records. The site labels them "a starting point, not a stock list" and says figures are typical.
- "Manufactured to OEM specifications" (Printing Rollers), "exact OEM tolerances" (Gears & Bearings) and the "OEM SPEC" tag. These describe compatibility, but could be read as OEM authorisation.
- Warranty periods: 12 months (rollers, gears), 6 months (blankets).
- "Available for all major press brands" (rollers, gears).
- Footer line "Brands we support: Heidelberg, KOMORI, MAN Roland, Mitsubishi, Sakurai, Planeta, Goss, Akiyama." Please confirm this cannot be read as a dealership or partnership.
- Working hours: Mon – Sat, 10:00 AM – 6:00 PM.
- CRON is not mentioned anywhere. If UGS supplies new CRON equipment, confirm the relationship and how it may be described before adding it.

## Other
- Reference gallery photos are third-party stock images (Pexels). They are labelled illustrative. Replace with real photos when available.
- `src/assets/image.png` (an unused mockup) shows a different phone number, +91 98404 44022. Not used on the site.
