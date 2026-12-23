/* Turns the untouched originals into web photos. Run: npm run images
   - trims only empty white margin, never the subject
   - makes 480, 960 and 1600 px widths, but never wider than the source */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import sharp from "sharp";

const WIDTHS = [480, 960, 1600];
const out = "public/catalogue";
const map = JSON.parse(await readFile("scripts/image-map.json", "utf8"));
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

const manifest = {};
for (const { id, src, trim, inset = 0 } of map) {
  const file = `originals/catalogue/${src}`;
  const { width: w, height: h } = await sharp(file).metadata();
  // `inset` cuts a printed frame line off the edge of a source photo.
  const cropped = await sharp(file).flatten({ background: "#fff" })
    .extract({ left: inset, top: inset, width: w - 2 * inset, height: h - 2 * inset }).png().toBuffer();
  let image = sharp(cropped);
  if (trim) image = image.trim({ background: "#fff", threshold: 14 });
  const { data, info } = await image.png().toBuffer({ resolveWithObject: true });
  const widths = [...WIDTHS.filter((width) => width < info.width), Math.min(info.width, 1600)];
  for (const width of widths) {
    await sharp(data).resize({ width }).webp({ quality: 82 }).toFile(`${out}/${id}-${width}.webp`);
  }
  manifest[id] = { width: info.width, height: info.height, widths };
}
await writeFile("src/data/images.json", JSON.stringify(manifest, null, 2) + "\n");
await sharp("src/assets/WhatsApp_Image_2026-07-25_at_10.11.12_AM.jpeg")
  .trim({ background: "#fff", threshold: 14 }).resize({ width: 640 })
  .webp({ quality: 92 }).toFile("src/assets/logo-on-white.webp");
console.log(`${map.length} photos written`);
