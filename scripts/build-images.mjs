/* Turns the untouched originals into web photos. Run: npm run images
   - trims only empty white margin, never the subject
   - makes 480, 960 and 1600 px widths, but never wider than the source */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import sharp from "sharp";

const WIDTHS = [480, 960, 1600];
const out = "public/catalogue";
const mainPhotos = new Set([...(await readFile("src/data/products.ts", "utf8")).matchAll(/images: \["([^"]+)"/g)].map((match) => match[1]));
const map = JSON.parse(await readFile("scripts/image-map.json", "utf8"));
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

/* Turns a plain studio backdrop white by spreading in from the edges, so the photo
   blends into the page like the others. The product itself is not touched. */
async function whitenBackground(input, tolerance) {
  const { data, info } = await sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const seen = new Uint8Array(width * height);
  const queue = [];
  for (let x = 0; x < width; x++) queue.push(x, (height - 1) * width + x);
  for (let y = 0; y < height; y++) queue.push(y * width, y * width + width - 1);
  const base = [data[0], data[1], data[2]];
  while (queue.length) {
    const p = queue.pop();
    if (seen[p] || base.some((value, c) => Math.abs(data[p * 3 + c] - value) > tolerance)) continue;
    seen[p] = 1;
    const x = p % width;
    if (x) queue.push(p - 1);
    if (x < width - 1) queue.push(p + 1);
    if (p >= width) queue.push(p - width);
    if (p < width * (height - 1)) queue.push(p + width);
  }
  const mask = await sharp(Buffer.from(seen.map((v) => v * 255)), { raw: { width, height, channels: 1 } })
    .blur(0.8).toColourspace("b-w").raw().toBuffer();
  for (let p = 0; p < width * height; p++) {
    for (let c = 0; c < 3; c++) data[p * 3 + c] += ((255 - data[p * 3 + c]) * mask[p]) / 255;
  }
  return sharp(data, { raw: { width, height, channels: 3 } }).png().toBuffer().then((png) => sharp(png));
}

const manifest = {};
for (const { id, src, trim, inset = 0, clearBackground = 0 } of map) {
  const file = `originals/catalogue/${src}`;
  const { width: w, height: h } = await sharp(file).metadata();
  // `inset` cuts a printed frame line off the edge of a source photo.
  const cropped = await sharp(file).flatten({ background: "#fff" })
    .extract({ left: inset, top: inset, width: w - 2 * inset, height: h - 2 * inset }).png().toBuffer();
  let image = sharp(cropped);
  if (clearBackground) image = await whitenBackground(cropped, clearBackground);
  if (trim) image = image.trim({ background: "#fff", threshold: 14 });
  const { data, info } = await image.png().toBuffer({ resolveWithObject: true });
  const widths = [...WIDTHS.filter((width) => width < info.width), Math.min(info.width, 1600)];
  for (const width of widths) {
    await sharp(data).resize({ width }).webp({ quality: 82 }).toFile(`${out}/${id}-${width}.webp`);
  }
  manifest[id] = { width: info.width, height: info.height, widths };
}
await writeFile("src/data/images.json", JSON.stringify(manifest, null, 2) + "\n");
/* Pictures shown when someone shares a product link. share/ugs.jpg is made by hand from the hero. */
await mkdir("public/share", { recursive: true });
for (const { id } of map.filter(({ id }) => mainPhotos.has(id))) {
  await sharp(`${out}/${id}-${manifest[id].widths.at(-1)}.webp`).resize({ width: 1040, height: 510, fit: "contain", background: "#fff" })
    .extend({ top: 60, bottom: 60, left: 80, right: 80, background: "#fff" }).flatten({ background: "#fff" }).jpeg({ quality: 82 }).toFile(`public/share/${id}.jpg`);
}
/* Background pictures from the Stitch design. The phone version is a crop around the machine. */
await sharp("originals/stitch/hero.png").webp({ quality: 90 }).toFile("src/assets/hero.webp");
await sharp("originals/stitch/hero.png").extract({ left: 655, top: 40, width: 620, height: 640 })
  .resize({ width: 1000 }).webp({ quality: 84 }).toFile("src/assets/hero-phone.webp");
await sharp("originals/stitch/services.png").webp({ quality: 84 }).toFile("src/assets/service-photo.webp");
/* Logos: cropped to the artwork and resized, never redrawn. */
await sharp("originals/logos/white-without-tagline.png")
  .trim({ background: "#fff", threshold: 24 }).resize({ width: 640 })
  .linear(1.03, 0) // lifts the file's off-white (254) to pure white
  .webp({ quality: 92 }).toFile("src/assets/logo-on-white.webp");
/* The dark version comes on solid black. Black becomes transparent; the artwork stays the same. */
const { data: ink, info: size } = await sharp("originals/logos/black-without-tagline.png")
  .trim({ background: "#000", threshold: 24 }).resize({ width: 640 }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const clear = Buffer.alloc(size.width * size.height * 4);
for (let p = 0; p < size.width * size.height; p++) {
  const rgb = [ink[p * 3], ink[p * 3 + 1], ink[p * 3 + 2]];
  const alpha = Math.max(...rgb) < 10 ? 0 : Math.max(...rgb);
  for (let c = 0; c < 3; c++) clear[p * 4 + c] = alpha ? Math.min(255, Math.round((rgb[c] * 255) / alpha)) : 0;
  clear[p * 4 + 3] = alpha;
}
await sharp(clear, { raw: { width: size.width, height: size.height, channels: 4 } })
  .webp({ quality: 92 }).toFile("src/assets/logo-on-black.webp");
console.log(`${map.length} photos written`);
