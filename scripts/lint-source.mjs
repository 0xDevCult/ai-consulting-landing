// Enforces the style and architecture rules in specs/01 and specs/05 §2.
import { readdirSync, readFileSync } from "node:fs";
import { extname, join, relative } from "node:path";

const ROOT = "src";
const TOKENS = "src/styles/tokens.css";
const BASE_LAYOUT = "src/layouts/BaseLayout.astro";

const RULES = [
  { id: "important", pattern: /!important/, applies: () => true },
  { id: "inline-style", pattern: /\sstyle\s*=/, applies: (f) => f.endsWith(".astro") },
  { id: "style-block", pattern: /<style[\s>]/, applies: (f) => f.endsWith(".astro") },
  {
    id: "arbitrary",
    pattern: /class(?::list)?=["{][^"}]*(\[|-\()/,
    applies: (f) => f.endsWith(".astro"),
  },
  {
    id: "color-literal",
    pattern: /#[0-9a-fA-F]{3,8}\b(?![\w-])|\b(?:rgba?|hsla?|oklch|oklab)\(/,
    applies: (f) => f !== TOKENS && !f.endsWith(".yaml"),
  },
  { id: "px", pattern: /\d+px\b/, applies: (f) => f.endsWith(".css") && f !== TOKENS },
  { id: "client", pattern: /\sclient:[a-z]+/, applies: (f) => f.endsWith(".astro") },
  {
    id: "script",
    pattern: /<script[\s>]/,
    applies: (f) => f.endsWith(".astro") && f !== BASE_LAYOUT,
  },
  {
    id: "parent-import",
    pattern: /from\s+["']\.\.\//,
    applies: (f) => f.endsWith(".astro") || f.endsWith(".ts"),
  },
];

const EXTENSIONS = new Set([".astro", ".ts", ".css", ".yaml"]);

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return walk(path);
    return EXTENSIONS.has(extname(path)) ? [path] : [];
  });
}

const findings = [];
for (const path of walk(ROOT)) {
  const file = relative(".", path);
  const lines = readFileSync(path, "utf8").split("\n");
  for (const rule of RULES.filter((r) => r.applies(file))) {
    lines.forEach((line, index) => {
      if (rule.pattern.test(line)) findings.push(`${file}:${index + 1} ${rule.id}: ${line.trim()}`);
    });
  }
}

if (findings.length > 0) {
  console.error(findings.join("\n"));
  console.error(`lint-source: ${findings.length} finding(s). See specs/05 §2 for the rules.`);
  process.exit(1);
}
console.log("lint-source: OK");
