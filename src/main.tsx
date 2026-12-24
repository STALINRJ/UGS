import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import { EnquiryProvider } from "./enquiry.tsx";
import { findProduct, productPath, slugify } from "./data/catalogue.ts";
import "./index.css";
import "./phone.css";

/** Keeps links from the old single-page site working. Returns true when it moves to another page. */
function redirectLegacyHash() {
  const { hash, pathname } = window.location;
  if (import.meta.env.MODE === "standalone" || pathname !== "/" || !hash) return false;
  if (hash.startsWith("#product/")) {
    let target = "/products";
    try {
      const product = findProduct(slugify(decodeURIComponent(hash.slice(9))));
      if (product) target = productPath(product);
    } catch {
      // A malformed link falls back to the catalogue.
    }
    window.location.replace(target);
    return true;
  } else if (["#products", "#services", "#about", "#contact"].includes(hash)) {
    window.location.replace(`/${hash.slice(1)}`);
    return true;
  }
  return false;
}

const root = document.getElementById("root")!;
const site = (
  <StrictMode>
    <EnquiryProvider>
      <App />
    </EnquiryProvider>
  </StrictMode>
);

if (!redirectLegacyHash()) {
  // Built pages already hold their HTML, so React takes it over. The dev server and the one-file preview start empty.
  if (root.hasChildNodes()) hydrateRoot(root, site);
  else createRoot(root).render(site);
}
