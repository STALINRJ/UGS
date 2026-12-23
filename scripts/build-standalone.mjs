/* Builds the whole site into one HTML file that opens without a server, for design review only.
   Run: npm run build:standalone */
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { build } from "vite";

const out = "dist-standalone";
await build({ mode: "standalone", logLevel: "warn", build: { outDir: `${out}/parts`, assetsInlineLimit: 1e7 } });
const dataUri = async (path, type) => `data:${type};base64,${(await readFile(path)).toString("base64")}`;

const images = JSON.parse(await readFile("src/data/images.json", "utf8"));
const photos = {};
for (const [id, { widths }] of Object.entries(images)) {
  const name = `${id}-${widths.at(-1)}`;
  photos[name] = await dataUri(`public/catalogue/${name}.webp`, "image/webp");
}
const files = await readdir(`${out}/parts/assets`);
const read = (ext) => readFile(`${out}/parts/assets/${files.find((file) => file.endsWith(ext))}`, "utf8");
let css = await read(".css");
for (const font of ["space-grotesk", "instrument-sans", "space-mono"]) {
  css = css.replace(`/fonts/${font}.woff2`, await dataUri(`public/fonts/${font}.woff2`, "font/woff2"));
}
const js = (await read(".js")).replaceAll("</script", "<\\/script");
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Universal Graphic Services (design preview)</title>
<link rel="icon" type="image/png" href="${await dataUri("public/favicon.png", "image/png")}">
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<script>window.__UGS_PHOTOS__=${JSON.stringify(photos)}</script>
<script type="module">${js}</script>
</body>
</html>
`;
await mkdir(out, { recursive: true });
await writeFile(`${out}/ugs-website-preview.html`, html);
console.log(`${out}/ugs-website-preview.html, ${(html.length / 1e6).toFixed(1)} MB`);
