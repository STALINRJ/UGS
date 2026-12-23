/* Used only by the build (scripts/prerender.mjs), to write each page to its own HTML file. */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { productPath } from "./data/catalogue";
import { products } from "./data/products";
import { EnquiryProvider } from "./enquiry";
import { builtMeta } from "./hooks/usePageMeta";
import { setBuildPath } from "./router";
import { ADDRESS, EMAIL, PHONE_HREF, SITE_URL } from "./utils/contact";

export { SITE_URL };
export const pages = [
  ...["/", "/products", "/services", "/about", "/contact", "/privacy", "/404"].map((path) => ({ path, share: "ugs", alt: "Universal Graphic Services: precision for every stage of prepress" })),
  ...products.map((product) => ({ path: productPath(product), share: product.images[0], alt: product.title })),
];

/** Business details for Google. Only facts that are also on the Contact page. */
export const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Universal Graphic Services",
  url: SITE_URL,
  image: `${SITE_URL}/share/ugs.jpg`,
  telephone: PHONE_HREF.slice(4),
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS.slice(0, -1).join(" ").replace(/,$/, ""),
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560098",
    addressCountry: "IN",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "19:00",
  },
};

export function render(path: string) {
  setBuildPath(path);
  const html = renderToString(<StrictMode><EnquiryProvider><App /></EnquiryProvider></StrictMode>);
  return { html, ...builtMeta };
}
