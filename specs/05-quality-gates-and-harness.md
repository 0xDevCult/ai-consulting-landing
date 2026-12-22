# 05 — Quality Gates and Agent Harness

## 1. Gates

| Gate | Command | Pass condition |
|------|---------|----------------|
| G-LINT | `npm run lint` | `scripts/lint-source.mjs` reports 0 findings. |
| G-TYPES | `npm run check` | `astro check --minimumFailingSeverity hint` exits 0. TypeScript strict (`astro/tsconfigs/strict`). |
| G-BUILD | `npm run build` | `scripts/build-strict.mjs`: `astro build` exits 0 and its output has no `[WARN]` line and no `warning`. |
| G-DIST | `npm run check:dist` | `scripts/check-dist.mjs` over `dist/` reports 0 findings. |
| G-E2E | `npm run test:e2e` | Playwright, projects `desktop` (1280×800) and `mobile` (Pixel 7), 0 retries, all pass. Includes axe. |
| G-LH | `npm run test:lh` | Lighthouse CI, median of 3 runs on `/`, `/resources/ai-sdlc/` and `/legal/`: Performance ≥ 0.95, Accessibility ≥ 0.98, SEO ≥ 0.95. |

`npm run verify` runs them in this order and stops at the first failure.

## 2. Gate content

**`lint-source.mjs`** (Node built-ins only) scans `src/**/*.{astro,ts,css,yaml}`:

| Rule | Rejects | Scope |
|------|---------|-------|
| `important` | `!important` | all |
| `inline-style` | `style=` | `.astro` |
| `style-block` | `<style` | `.astro` |
| `arbitrary` | a `class` token with `[` or `-(` | `.astro` |
| `color-literal` | hex colors, `rgb(`, `rgba(`, `hsl(`, `oklch(` | all except `src/styles/tokens.css` |
| `px` | a number followed by `px` | `.css` except `tokens.css` |
| `client` | `client:` directives | `.astro` |
| `script` | `<script` | `.astro` except `layouts/BaseLayout.astro` |
| `parent-import` | `from "../` or `from '../` | `.astro`, `.ts` |

**`check-dist.mjs`** checks every `dist/**/*.html`:
- No `.js` file in `dist/`. Every `<script>` has `data-website-id` (Umami) or is
  `type="application/ld+json"`. Each JSON-LD block parses and has `@context` and `@type`.
- One `<title>`, one meta description, one canonical, `lang="en"`, one `<h1>`.
- Every internal `href` resolves to a file in `dist/`, and every `#id` target exists.
- Every link to `SITE.bookingUrl` has `data-umami-event="cta_book_call_click"`.
- Release checks: canonical, `og:url` and `og:image` are on the `SITE.url` origin; every page
  has `og:image`, and the file exists; no `TODO`, `TBD`, `FIXME`, `lorem ipsum` or `staging.`
  text; `robots.txt` does not block all crawlers and names the sitemap on `SITE.url`.

**Playwright** (`tests/e2e/`): every route loads, 0 console errors or warnings, no
horizontal overflow at 360px and 1280px, the counts in 03 §5, axe
(`wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`) with 0 violations, the analytics checks in 04 §5.

## 3. CI and deploy

- `ci.yml`: on `pull_request` and `push` to `main`. `permissions: contents: read`.
  Steps: checkout (`persist-credentials: false`), setup-node from `.nvmrc` with npm cache,
  `npm ci`, `npx playwright install --with-deps chromium`, `npm run verify`.
- `deploy.yml`: on `push` to `main` and `workflow_dispatch`. Build job (`contents: read`)
  runs `npm ci` and `npm run build` with the Umami repository variables, then
  `actions/upload-pages-artifact`. Deploy job (`pages: write`, `id-token: write`,
  environment `github-pages`) runs `actions/deploy-pages`.
- Every `uses:` is pinned to a full commit SHA with a version comment.
- Merges to `main` go through a PR. The human merges.

## 4. Local hooks

`prek` runs `npm run lint`, `npm run check` and `gitleaks` on commit.
`npm run verify` runs before a PR is opened.

## 5. Agent escalation rule

- If the same gate fails 3 times in a row for one task, the agent stops changing code.
- It reports to the human: the gate, the command, the last 40 log lines of each failure,
  the diff, and what it tried.
- To make a gate pass, the agent never lowers a threshold, adds an ignore or skip, adds
  retries, or edits `specs/` to match the code, unless the human approves it.
