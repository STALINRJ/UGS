import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { EnquiryProvider } from "./enquiry.tsx";
import { productPath } from "./data/catalogue";
import { products } from "./data/products";
import "./index.css";

/** Keeps links from the old single-page site working. */
function redirectLegacyHash() {
  const { hash, pathname } = window.location;
  if (pathname !== "/" || !hash) return;
  if (hash.startsWith("#product/")) {
    let target = "/products";
    try {
      const title = decodeURIComponent(hash.slice(9));
      const product = products.find((item) => item.title === title);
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
