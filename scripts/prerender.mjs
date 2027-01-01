// Runs after `vite build` + the SSR build (`vite build --ssr src/entry-server.jsx`):
// writes one HTML file per page with the real rendered body inside #root (so search
// engines and AI fetchers see the content without JavaScript), its own title,
// description, canonical and schema, plus sitemap.xml and robots.txt.
import fs from "node:fs";
import path from "node:path";
import { faqGroups } from "../src/faq.js";
import { SITE_URL, routes, GSC_TOKEN, orgSchema, serviceSchema, articleSchema } from "../src/seo.js";
import { render as renderApp } from "../dist-server/entry-server.js";
import { OG_IMAGE_JPG_BASE64 } from "./og-image-data.js";

const dist = "dist";
const base = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const esc = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function renderPage(r, { noindex = false } = {}) {
  const url = (r.canonicalBase || SITE_URL) + r.path;
  let h = base.replace('<html lang="en">', `<html lang="${r.lang || "en"}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(r.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(r.description)}" />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(r.title)}" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(r.description)}" />`)
    .replace(/<meta property="og:type"[^>]*>/, `<meta property="og:type" content="${r.article ? "article" : "website"}" />`);
  const extra = [
    noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:site_name" content="KodeAxis" />`,
    `<meta property="og:image" content="${SITE_URL}/og-image.jpg" />`,
    `<meta property="og:image:secure_url" content="${SITE_URL}/og-image.jpg" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="KodeAxis — Behind the Business, व्यवसायका कथा" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(r.title)}" />`,
    `<meta name="twitter:description" content="${esc(r.description)}" />`,
    `<meta name="twitter:image" content="${SITE_URL}/og-image.jpg" />`,
    GSC_TOKEN ? `<meta name="google-site-verification" content="${GSC_TOKEN}" />` : "",
    `<script type="application/ld+json">${JSON.stringify(orgSchema())}</script>`,
    r.service ? `<script type="application/ld+json">${JSON.stringify(serviceSchema(r))}</script>` : "",
    r.article ? `<meta property="article:published_time" content="${r.article.datePublished}" />` : "",
    r.article ? `<meta property="article:section" content="${esc(r.article.section)}" />` : "",
    r.keywords ? `<meta name="keywords" content="${esc(r.keywords)}" />` : "",
    r.lang ? `<meta property="og:locale" content="${r.lang === "ne" ? "ne_NP" : "en_US"}" />` : "",
    r.article ? `<meta property="article:author" content="KodeAxis" />` : "",
    ...(r.keywords ? r.keywords.split(", ").map(k => `<meta property="article:tag" content="${esc(k)}" />`) : []),
    r.article ? `<script type="application/ld+json">${JSON.stringify(articleSchema(r))}</script>` : "",
    r.path === "/faq" ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqGroups.flatMap(g => g.items).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) })}</script>` : "",
    r.faq ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: r.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) })}</script>` : ""
  ].filter(Boolean).join("\n    ");
  h = h.replace("</head>", `    ${extra}\n  </head>`);
  // Inject the server-rendered page body; the client hydrates this markup.
  const body = renderApp(r.path);
  if (!h.includes('<div id="root"></div>')) throw new Error("prerender: empty #root not found in built index.html");
  return h.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

// WhatsApp-friendly JPEG preview image (see og-image-data.js).
fs.writeFileSync(path.join(dist, "og-image.jpg"), Buffer.from(OG_IMAGE_JPG_BASE64, "base64"));

const live = routes.filter(r => !r.hidden);
for (const r of live) {
  const dir = r.path === "/" ? dist : path.join(dist, r.path);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), renderPage(r));
}
fs.writeFileSync(path.join(dist, "404.html"), renderPage({ path: "/404", title: "Page not found | KodeAxis", description: "This page could not be found." }, { noindex: true }));

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  live.map(r => `  <url><loc>${(r.canonicalBase || SITE_URL)}${r.path}</loc><lastmod>${today}</lastmod></url>`).join("\n") + `\n</urlset>\n`);
fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log(`Prerendered ${live.length} pages + 404, sitemap.xml, robots.txt`);
