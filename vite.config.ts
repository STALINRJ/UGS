import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { checkCatalogue } from "./scripts/check-catalogue.ts";
import { productPath } from "./src/data/catalogue.ts";
import { products } from "./src/data/products.ts";
import { SITE_URL, VCARD } from "./src/utils/contact.ts";

/** Builds sitemap.xml from the catalogue, so it never goes out of date. */
function sitemap(): Plugin {
  return {
    name: "ugs-sitemap",
    apply: "build",
    generateBundle() {
      const paths = ["/", "/products", "/services", "/about", "/contact", "/privacy", ...products.map(productPath)];
      const urls = paths.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join("\n");
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
      this.emitFile({ type: "asset", fileName: "ugs-contact.vcf", source: VCARD });
    },
  };
}

function catalogueCheck(): Plugin {
  return { name: "ugs-catalogue-check", apply: "build", buildStart: () => console.log(checkCatalogue()) };
}

export default defineConfig({
  plugins: [react(), catalogueCheck(), sitemap()],
  optimizeDeps: { exclude: ["lucide-react"] },
});
