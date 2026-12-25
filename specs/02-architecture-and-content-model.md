# 02 — Architecture and Content Model

## 1. Stack

Exact versions, `package-lock.json` committed, `npm ci` in CI. Node 22 (`.nvmrc`; Astro 7
needs `>=22.23.4`).

| Package | Version | Why |
|---------|---------|-----|
| `astro` | `7.4.14` | Static site framework. Its optional `sharp` dependency optimizes the team photo. |
| `@astrojs/sitemap` | `3.7.7` | `sitemap-index.xml`. |
| `tailwindcss`, `@tailwindcss/vite` | `4.3.5` | Utilities from the `@theme` tokens. |
| `@astrojs/check`, `typescript` | `0.9.12`, `6.0.3` | `astro check`. TypeScript 7 is outside the `@astrojs/check` peer range. |
| `@playwright/test`, `@axe-core/playwright` | `1.65.2`, `4.14.1` | E2E and accessibility gates. |
| `@lhci/cli` | `0.16.1` | Lighthouse gate. |

Not used, by decision: MDX (content has no components; YAML and Markdown are enough),
stylelint and link checkers (one small lint script and one dist check script cover the
rules), client-side frameworks, View Transitions.

## 2. Directory contract

```
.github/workflows/{ci.yml,deploy.yml}
public/{favicon.svg,favicon.png,og-index.png,robots.txt}
scripts/{lint-source.mjs,build-strict.mjs,check-dist.mjs}
specs/
src/
  assets/{fonts/Coconat-Regular.woff2,brand/logo-mark.svg,brand/logo-tile.svg,team/denis-pisarev.jpg}
  components/
    primitives/   Section.astro, SectionHeader.astro, ButtonLink.astro, Flow.astro
    sections/     Header, Hero, Problem, Maturity, Factory, Trust, Rollout,
                  Cases, Principles, Team, Contact, Footer (.astro)
  config/site.ts
  content/{team.yaml,steps.yaml,principles.yaml,cases.yaml,resources/*.md}
  content.config.ts
  layouts/BaseLayout.astro
  lib/analytics.ts
  pages/{index.astro,legal.astro,404.astro,resources/[slug].astro}
  styles/{global.css,tokens.css,base.css,layouts.css,components.css}
tests/{e2e/site.spec.ts,e2e/analytics.spec.ts,fixtures/umami-stub.js}
playwright.config.ts, lighthouserc.json, .pre-commit-config.yaml
```

- Imports in `src/` use the `@/` alias (`tsconfig` `paths`). No `../` imports.
- Sections import primitives, `@/config/site`, `@/lib/analytics` and `astro:content` only.
- Copy that is a list of repeated items lives in a content collection. One-off section copy
  (headings, leads, short lists) lives as a typed constant at the top of the section file.
  Each string exists in one place.

## 3. Configuration — `src/config/site.ts`

```ts
export const SITE = {
  brand: "DevCult",
  legalEntity: "Developer Culture OÜ",
  url: "https://devcult.io",
  title: "DevCult — AI SDLC for engineering teams",
  description: "…",               // 03 §1
  ogDescription: "…",             // 03 §1
  ogImage: "/og-index.png",       // 1200×630
  email: "hi@devcult.io",
  bookingUrl: "https://cal.com/tripleight/25min",
} as const;
```

`astro.config.ts` sets `site: SITE.url`, `output: "static"`, `trailingSlash: "always"`,
`integrations: [sitemap()]`, `vite.plugins: [tailwindcss()]`, and the env schema in 04.
`public/robots.txt` allows all crawlers and names `https://devcult.io/sitemap-index.xml`. The
custom domain is set in the repository Pages settings (GitHub ignores a `CNAME` file for
Actions deployments).

## 4. Content collections — `src/content.config.ts`

YAML collections use `file("src/content/<name>.yaml")`. `resources` uses
`glob({ base: "./src/content/resources", pattern: "*.md" })` with
`{ title, description, publishedAt, updatedAt?, draft = false }`. Every schema is `.strict()`.
`z` comes from `astro/zod`.

```ts
team:       { id, order: int, name, role, bio, photo: image(), links: {label, href: url}[] = [] }
steps:      { id, number: int 1–5, phase, timing?: string, title, body: string[], note?: string }
principles: { id, order: int, title, body }
cases:      { id, order: int, context, title, body: string[],
              flowLabel, flowVertical: boolean = false,
              flow: { title, body?: string, kind: "agent"|"human"|"accent" }[],
              flowNote?: string, highlights: { title, body }[] = [] }
```

`photo: image()` resolves a path relative to the YAML file (the `file()` loader sets
`filePath`), so `team.yaml` uses `../assets/team/denis-pisarev.jpg`. The section renders it
with `<Image>` from `astro:assets` (WebP, 320×320 CSS px, `sharp` strips EXIF data).

Sections sort by `order` / `number`. Counts are checked by the E2E content test, not by
extra code.

## 5. `BaseLayout.astro`

Props: `title?: string`, `description?: string`, `noindex?: boolean`,
`jsonLd?: Record<string, unknown>`.

`<head>` contains: charset, viewport, `<title>` (`title ? \`${title} — DevCult\` : SITE.title`),
meta description, canonical (`new URL(Astro.url.pathname, Astro.site)`), `robots noindex`
when `noindex` (404 only), font preload for Coconat, the global CSS import,
`favicon.svg` with a `favicon.png` (512×512) fallback, Open Graph (`og:site_name`, `og:title`, `og:description` =
`SITE.ogDescription`, `og:url`, `og:type=website`, `og:image` (1200×630) and `twitter:card=summary_large_image`),
JSON-LD when `jsonLd` is set (`Organization` on `/`, `Article` on each resource; `<` is escaped),
and last the Umami tag (04).

`<body>`: skip link → `Header` → `<main id="main">` → `Footer`.
