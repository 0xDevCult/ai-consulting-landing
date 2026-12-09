// Checks the built site in dist/ (specs/05 §2).
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const DIST = "dist";
const BOOKING_URL = "https://cal.com/tripleight/25min";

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

for (const file of html) {
  const text = readFileSync(file, "utf8");
  for (const tag of text.match(/<script\b[^>]*>/g) ?? []) {
    if (!tag.includes("data-website-id")) fail(file, `unexpected script: ${tag}`);
  }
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
    if (tag.includes(`href="${BOOKING_URL}"`) && !tag.includes('data-umami-event="cta_book_call_click"')) {
      fail(file, `booking link without cta_book_call_click: ${tag}`);
    }
  }
}

if (findings.length > 0) {
  console.error(findings.join("\n"));
  console.error(`check-dist: ${findings.length} finding(s).`);
  process.exit(1);
}
console.log(`check-dist: OK (${html.length} HTML files)`);
