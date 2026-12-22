import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { productPath } from "./src/data/catalogue";
import { products } from "./src/data/products";
import { SITE_URL } from "./src/utils/contact";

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
    },
  };
}

export default defineConfig({
  plugins: [react(), sitemap()],
  optimizeDeps: { exclude: ["lucide-react"] },
});
