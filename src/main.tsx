import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { EnquiryProvider } from "./enquiry.tsx";
import { findProduct, productPath, slugify } from "./data/catalogue.ts";
import "./index.css";

/** Keeps links from the old single-page site working. */
function redirectLegacyHash() {
  const { hash, pathname } = window.location;
  if (import.meta.env.MODE === "standalone" || pathname !== "/" || !hash) return;
  if (hash.startsWith("#product/")) {
    let target = "/products";
    try {
      const product = findProduct(slugify(decodeURIComponent(hash.slice(9))));
      if (product) target = productPath(product);
    } catch {
      // A malformed link falls back to the catalogue.
    }
    history.replaceState(null, "", target);
  } else if (["#products", "#services", "#about", "#contact"].includes(hash)) {
    history.replaceState(null, "", `/${hash.slice(1)}`);
  }
}

redirectLegacyHash();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <EnquiryProvider>
      <App />
    </EnquiryProvider>
  </StrictMode>,
);
