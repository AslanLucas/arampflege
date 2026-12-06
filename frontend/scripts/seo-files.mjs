// Writes sitemap.xml and robots.txt into the prerendered build (runs after `react-router build`).
// The sitemap lists the canonical URL of every prerendered page, so it always matches the routes
// and the domain in app/content/site.ts (via pageMeta). Pages without a canonical link or with
// noindex are skipped. A page's hreflang links (published languages only) become xhtml:link
// entries, so search engines find every language version (docs/PLAN-MEHRSPRACHIGKEIT.md, 2.8).
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "../build/client");
const canonicalPattern = /<link rel="canonical" href="([^"]+)"/;

async function findPages(dir) {
  const pages = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      pages.push(...(await findPages(path)));
    } else if (entry.name === "index.html") {
      pages.push(path);
    }
  }
  return pages;
}

// Unreviewed translations on preview builds (I18N_DRAFTS=1) carry noindex and stay out.
const noindexPattern = /<meta name="robots" content="noindex/;

const alternatePattern = /<link[^>]*\brel="alternate"[^>]*>/g;
// Attribute names are case-insensitive in HTML; React writes "hrefLang".
const attribute = (tag, name) => new RegExp(`\\b${name}="([^"]+)"`, "i").exec(tag)?.[1];

const urls = [];
const alternatesByUrl = new Map();
for (const page of await findPages(root)) {
  const html = await readFile(page, "utf8");
  const match = canonicalPattern.exec(html);
  if (match && !noindexPattern.test(html)) {
    urls.push(match[1]);
    const alternates = [...html.matchAll(alternatePattern)]
      .map(([tag]) => ({ hreflang: attribute(tag, "hreflang"), href: attribute(tag, "href") }))
      .filter((alternate) => alternate.hreflang && alternate.href);
    alternatesByUrl.set(match[1], alternates);
  }
}

if (urls.length === 0) {
  throw new Error(`No prerendered page with a canonical link in ${root}`);
}

// Home first, then alphabetically, so diffs between builds stay small.
const isHome = (url) => new URL(url).pathname === "/";
urls.sort((a, b) => Number(isHome(b)) - Number(isHome(a)) || a.localeCompare(b));
const origin = new URL(urls[0]).origin;

const escapeXml = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const multilingual = [...alternatesByUrl.values()].some((alternates) => alternates.length > 0);
const entry = (url) => {
  const links = (alternatesByUrl.get(url) ?? []).map(
    ({ hreflang, href }) => `\n    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${escapeXml(href)}"/>`,
  );
  return links.length === 0
    ? `  <url><loc>${escapeXml(url)}</loc></url>`
    : `  <url>\n    <loc>${escapeXml(url)}</loc>${links.join("")}\n  </url>`;
};
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  multilingual
    ? '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'
    : '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(entry),
  "</urlset>",
  "",
].join("\n");

// Everything may be crawled. Preview deployments are kept out of search results by the
// X-Robots-Tag header in vercel.json, not here: a Disallow would hide that header from crawlers.
const robots = ["User-agent: *", "Allow: /", "", `Sitemap: ${origin}/sitemap.xml`, ""].join("\n");

await writeFile(join(root, "sitemap.xml"), sitemap);
await writeFile(join(root, "robots.txt"), robots);
console.log(`sitemap.xml with ${String(urls.length)} pages and robots.txt written to ${root}`);
