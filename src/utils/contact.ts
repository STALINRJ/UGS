/** Single source for business details. OWNER TO CONFIRM every value before launch. */
export const SITE_URL = "https://universalgraphicservices.com";
export const PHONE_DISPLAY = "+91 97411 01035";
export const PHONE_HREF = "tel:+919741101035";
export const EMAIL = "info@universalgraphicservices.com";
/** Owner confirmed (24 Dec 2026) that the phone number is also on WhatsApp. Empty hides the buttons. */
export const WHATSAPP_HREF: string = "https://wa.me/919741101035";
export const HOURS = "Mon – Sat, 10:00 AM – 6:00 PM";
export const ADDRESS = [
  "52-5A-6, Near post office,",
  "Opp. Rajarajeshwari Citadel Apartment,",
  "Pattanagere main road, Rajarajeshwari Nagar,",
  "Bangalore-560098. Karnataka.",
];

export const MAP_HREF = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Universal Graphic Services, ${ADDRESS.slice(1).join(" ")}`)}`;

/** The contact card people save to their phone. The build also writes it to /ugs-contact.vcf. */
export const VCARD = [
  "BEGIN:VCARD", "VERSION:3.0",
  "N:;Universal Graphic Services;;;", "FN:Universal Graphic Services", "ORG:Universal Graphic Services",
  "TITLE:Prepress and CTP service\\, spares and machines",
  `TEL;TYPE=WORK,VOICE:${PHONE_HREF.slice(4)}`, `EMAIL;TYPE=WORK:${EMAIL}`, `URL:${SITE_URL}`,
  "ADR;TYPE=WORK:;;52-5A-6\\, Near post office\\, Opp. Rajarajeshwari Citadel Apartment\\, Pattanagere main road\\, Rajarajeshwari Nagar;Bangalore;Karnataka;560098;India",
  "END:VCARD", "",
].join("\r\n");
