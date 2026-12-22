// Checks the built site in dist/, including the release checks (specs/05 §2).
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { SITE } from "../src/config/site.ts";

const DIST = "dist";
const ORIGIN = new URL(SITE.url).origin;
const PLACEHOLDER = /\b(?:TODO|TBD|FIXME|lorem ipsum)\b|staging\./i;

if (!existsSync(DIST)) {
  console.error("check-dist: dist/ does not exist. Run `npm run build` first.");
  process.exit(1);
}

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

const files = walk(DIST);
const html = files.filter((f) => f.endsWith(".html"));
const findings = [];
const fail = (file, message) => findings.push(`${relative(DIST, file)}: ${message}`);
const count = (text, re) => (text.match(re) ?? []).length;

for (const js of files.filter((f) => f.endsWith(".js"))) fail(js, "JavaScript file in dist");

const ids = new Map(html.map((f) => [f, new Set([...readFileSync(f, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));

function targetFile(path) {
  const clean = path.split("#")[0];
  if (clean === "" || clean.endsWith("/")) return join(DIST, clean, "index.html");
  return join(DIST, clean);
}

const JSON_LD = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
const PAGE_URL =
  /<(?:link rel="canonical"|meta property="og:(?:url|image)") [^>]*(?:href|content)="([^"]+)"/g;

function checkJsonLd(file, text) {
  for (const [, body] of text.matchAll(JSON_LD)) {
    try {
      const data = JSON.parse(body);
      if (data["@context"] !== "https://schema.org" || !data["@type"]) {
        fail(file, "JSON-LD needs @context and @type");
      }
    } catch (error) {
      fail(file, `JSON-LD does not parse: ${error.message}`);
    }
  }
}

function checkRelease(file, text) {
  const placeholder = text.match(PLACEHOLDER);
  if (placeholder) fail(file, `placeholder or staging text: ${placeholder[0]}`);
  for (const [, url] of text.matchAll(PAGE_URL)) {
    if (!url.startsWith(`${ORIGIN}/`)) fail(file, `URL is not on ${ORIGIN}: ${url}`);
  }
  if (!text.includes('<meta property="og:image"')) fail(file, "needs og:image");
}

for (const file of html) {
  const text = readFileSync(file, "utf8");
  for (const tag of text.match(/<script\b[^>]*>/g) ?? []) {
    const allowed = tag.includes("data-website-id") || tag.includes('type="application/ld+json"');
    if (!allowed) fail(file, `unexpected script: ${tag}`);
  }
  checkJsonLd(file, text);
  checkRelease(file, text);
  if (count(text, /<title>/g) !== 1) fail(file, "needs exactly one <title>");
  if (count(text, /<meta name="description"/g) !== 1) fail(file, "needs exactly one meta description");
  if (count(text, /<link rel="canonical"/g) !== 1) fail(file, "needs exactly one canonical link");
  if (!/<html lang="en"/.test(text)) fail(file, 'needs <html lang="en">');
  if (count(text, /<h1[\s>]/g) !== 1) fail(file, "needs exactly one <h1>");

  for (const [, href] of text.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    if (href.startsWith("#")) {
      if (!ids.get(file).has(href.slice(1))) fail(file, `missing fragment target ${href}`);
    } else if (href.startsWith("/")) {
      const target = targetFile(href);
      if (!existsSync(target)) fail(file, `broken internal link ${href}`);
      const fragment = href.split("#")[1];
      if (fragment && existsSync(target) && !ids.get(target)?.has(fragment)) {
        fail(file, `missing fragment target ${href}`);
      }
    }
  }

  for (const [tag] of text.matchAll(/<a\b[^>]*>/g)) {
    const booking = tag.includes(`href="${SITE.bookingUrl}"`);
    if (booking && !tag.includes('data-umami-event="cta_book_call_click"')) {
      fail(file, `booking link without cta_book_call_click: ${tag}`);
    }
  }
}

const robots = join(DIST, "robots.txt");
const robotsText = existsSync(robots) ? readFileSync(robots, "utf8") : "";
if (/^Disallow:\s*\/\s*$/m.test(robotsText)) fail(robots, "blocks all crawlers");
if (!robotsText.includes(`Sitemap: ${ORIGIN}/sitemap-index.xml`)) {
  fail(robots, `needs "Sitemap: ${ORIGIN}/sitemap-index.xml"`);
}
if (!existsSync(join(DIST, SITE.ogImage))) fail(join(DIST, SITE.ogImage), "OG image is missing");

if (findings.length > 0) {
  console.error(findings.join("\n"));
  console.error(`check-dist: ${findings.length} finding(s).`);
  process.exit(1);
}
console.log(`check-dist: OK (${html.length} HTML files)`);
