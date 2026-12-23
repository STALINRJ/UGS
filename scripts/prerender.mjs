/* Writes every page as ready HTML with its own title, description and share picture.
   Google and WhatsApp read these without running the site's code. Runs as part of `npm run build`. */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

process.env.NODE_ENV = "production";
const live = process.env.UGS_LIVE === "true";
const { SITE_URL, business, pages, render } = await import(pathToFileURL("dist-ssr/server.js"));
// The test link must show its own pictures. The real address has none until launch.
const pictures = live ? SITE_URL : process.env.URL || SITE_URL;
const template = await readFile("dist/index.html", "utf8");
const escape = (text) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

for (const { path, share, alt } of pages) {
  const { html, title, description, index } = render(path);
  const url = SITE_URL + path;
  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<meta name="robots" content="${index ? "index,follow" : "noindex"}" />`,
    path !== "/404" && `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${pictures}/share/${share}.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escape(alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    path === "/" && `<script type="application/ld+json">${JSON.stringify(business).replaceAll("<", "\\u003c")}</script>`,
  ].filter(Boolean).join("\n    ");
  const page = template.replace(/<title>.*?<\/title>/s, () => head).replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
  if (page === template || !html.includes("<h1")) throw new Error(`Page ${path} was not written`);
  const file = `dist${path === "/" ? "/index" : path}.html`;
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page);
}

const headers = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Content-Security-Policy: frame-ancestors 'self'
  Permissions-Policy: camera=(), microphone=(), geolocation=()
${live ? "" : "  X-Robots-Tag: noindex\n"}/assets/*
  Cache-Control: public, max-age=31536000, immutable
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
/catalogue/*
  Cache-Control: public, max-age=604800
/ugs-contact.vcf
  Content-Type: text/vcard; charset=utf-8
`;
await writeFile("dist/_headers", headers);
await rm("dist-ssr", { recursive: true });
console.log(`${pages.length} pages written${live ? "" : ", hidden from Google (test build)"}`);
