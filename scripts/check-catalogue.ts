/* Stops wrong or missing product photos from reaching the site.
   Runs in every build, and on its own with: npm run check:catalogue */
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { slugify } from "../src/data/catalogue.ts";
import { products } from "../src/data/products.ts";

const root = fileURLToPath(new URL("..", import.meta.url));

export function checkCatalogue() {
  const images: Record<string, { widths: number[] }> = JSON.parse(readFileSync(`${root}src/data/images.json`, "utf8"));
  const errors: string[] = [];
  const mainPhotos = new Map<string, string>();
  const addresses = new Map<string, string>();
  for (const { title, images: ids } of products) {
    const slug = slugify(title);
    if (addresses.has(slug)) errors.push(`"${title}" and "${addresses.get(slug)}" share the address ${slug}`);
    addresses.set(slug, title);
    if (!ids.length) errors.push(`"${title}" has no photo`);
    for (const id of ids) {
      if (!/^[a-z0-9-]+$/.test(id)) errors.push(`"${title}": photo name "${id}" must use a-z, 0-9 and dashes only`);
      if (!images[id]) errors.push(`"${title}": photo "${id}" is not in images.json`);
      for (const width of images[id]?.widths ?? []) {
        if (!existsSync(`${root}public/catalogue/${id}-${width}.webp`)) errors.push(`"${title}": ${id}-${width}.webp is missing`);
      }
    }
    // Compares file contents, so a renamed copy of the same photo is also caught.
    const main = images[ids[0]] && `${root}public/catalogue/${ids[0]}-${images[ids[0]].widths[0]}.webp`;
    if (main && existsSync(main)) {
      const hash = createHash("sha256").update(readFileSync(main)).digest("hex");
      if (mainPhotos.has(hash)) errors.push(`"${title}" and "${mainPhotos.get(hash)}" share a main photo`);
      mainPhotos.set(hash, title);
    }
  }
  if (errors.length) throw new Error(`Catalogue check failed:\n- ${errors.join("\n- ")}`);
  return `Catalogue check passed: ${products.length} listings, each with its own main photo`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(checkCatalogue());
