# 01 — Design System and Defaults

This file is the only source of visual values. Other files name tokens and classes only.

## 1. Rules

| ID | Rule | Gate |
|----|------|------|
| DS-01 | Raw values (colors, `px`, font stacks, `clamp()`) appear only in `src/styles/tokens.css`. | G-LINT |
| DS-02 | No `!important`. No `style=` attributes. No `<style>` blocks in `.astro` files (Astro scoped styles are unlayered and override every layer). | G-LINT |
| DS-03 | No arbitrary Tailwind values: no class token that contains `[` or `-(`. | G-LINT |
| DS-04 | No color literal (hex, `rgb()`, `oklch()`, …) outside `tokens.css`. | G-LINT |
| DS-05 | Components use the base element styles and the classes in §5. They add Tailwind utilities for layout only (display, grid, flex, gap, order, spacing). | Review |
| DS-06 | A value that has no token is a spec gap. The agent adds it to `tokens.css` and to this file in the same change. | Review |

## 2. CSS architecture

`src/styles/global.css` is the only CSS entry. `BaseLayout.astro` imports it once.

```css
@layer reset, theme, tokens, base, layouts, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(reset);
@import "tailwindcss/utilities.css" layer(utilities);

@import "./tokens.css";
@import "./base.css" layer(base);
@import "./layouts.css" layer(layouts);
@import "./components.css" layer(components);
```

- `theme` is Tailwind's own layer. Preflight is the `reset` layer.
- `tokens.css` has one `@theme` block that starts with `--*: initial;` (Tailwind's default
  tokens are removed) and one `@layer tokens { :root { … } }` block.
- Later layers win, so utilities override components without `!important`.

## 3. Tokens (`tokens.css`)

### 3.1 Color (`@theme`)

| Token | Value | Use | Contrast on `--color-bg` |
|-------|-------|-----|--------------------------|
| `--color-bg` | `#fbfaf8` | Page background | — |
| `--color-surface` | `#f1efeb` | Sunken panels, code | — |
| `--color-ink` | `#0e1116` | Headings, dark section background, primary text on orange | 18.6 |
| `--color-text` | `#3a4149` | Body text | 9.9 |
| `--color-muted` | `#5b646e` | Secondary text, mono labels | 5.8 |
| `--color-border` | `#e2dfda` | Hairlines on light | — |
| `--color-accent` | `#f47f34` | Fills, markers, buttons, text on dark | 2.5 (never text on light) |
| `--color-accent-text` | `#a84a0b` | Orange text on light | 5.5 |
| `--color-on-dark` | `#fbfaf8` | Headings on `--color-ink` | 18.6 on ink |
| `--color-on-dark-text` | `#c7ccd1` | Body text on `--color-ink` | 11.7 on ink |
| `--color-on-dark-muted` | `#9aa1a8` | Secondary text on `--color-ink` | 7.2 on ink |
| `--color-border-dark` | `#2a3038` | Hairlines on dark | — |

### 3.2 Type (`@theme`)

| Token | Value |
|-------|-------|
| `--font-display` | `"Coconat", ui-sans-serif, system-ui, sans-serif` |
| `--font-sans` | `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif` |
| `--font-mono` | `ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace` |
| `--text-label` | `0.75rem` |
| `--text-sm` | `0.9375rem` |
| `--text-base` | `clamp(1rem, 0.96rem + 0.18vw, 1.0625rem)` |
| `--text-lead` | `clamp(1.125rem, 1.04rem + 0.4vw, 1.375rem)` |
| `--text-h3` | `clamp(1.1875rem, 1.13rem + 0.27vw, 1.3125rem)` |
| `--text-h2` | `clamp(1.875rem, 1.48rem + 1.74vw, 2.75rem)` |
| `--text-h1` | `clamp(2.375rem, 1.83rem + 2.43vw, 3.75rem)` |

Coconat Regular (`src/assets/fonts/Coconat-Regular.woff2`, copied from the old DevCult site)
is the only web font. `font-display: swap`. `BaseLayout` preloads it.

### 3.3 Space and size (`@layer tokens`)

| Token | Value | Use |
|-------|-------|-----|
| `--space-section` | `clamp(4.5rem, 3.2rem + 5.6vw, 8rem)` | Vertical section padding |
| `--space-gutter` | `clamp(1.25rem, 0.8rem + 2vw, 2.5rem)` | Inline frame padding |
| `--frame` | `80rem` | Max width of the framed column |
| `--measure` | `68ch` | Max line length |
| `--header-height` | `4.25rem` | Sticky header and scroll offset |
| `--hairline` | `1px` | Every border |
| `--marker` | `3px` | Accent bar width (callouts, highlighted items) |
| `--focus-width` | `2px` | Focus outline width and offset |
| `--photo` | `20rem` | Team photo size |
| `--duration` | `150ms` | Hover transitions |

**Role variables** (`@layer tokens`). Components read only these for color, so dark
sections need no component variants: `--bg`, `--fg`, `--fg-muted`, `--heading`, `--line`,
`--link-hover`. `:root` maps them to the light tokens. `[data-tone="dark"]` (layouts.css)
maps them to `--color-ink`, `--color-on-dark-text`, `--color-on-dark-muted`,
`--color-on-dark`, `--color-border-dark`, `--color-accent`.

Breakpoints (`@theme`): `--breakpoint-sm: 40rem`, `--breakpoint-md: 48rem`, `--breakpoint-lg: 64rem`.
Spacing scale (`@theme`): `--spacing-1` … `--spacing-6` = `0.5rem`, `0.75rem`, `1rem`,
`1.5rem`, `2.5rem`, `3.5rem`. CSS files use `var(--spacing-N)`; markup uses `gap-N`, `mt-N`.

## 4. Base element styles (`base.css`)

Plain semantic HTML must look finished without classes.

| Element | Style |
|---------|-------|
| `html` | `--font-sans`, `--text-base`, line height 1.6, background `--color-bg`, color `--color-text`, `scroll-padding-top: var(--header-height)`; smooth scroll only with `prefers-reduced-motion: no-preference`. |
| `h1` | `--font-display`, `--text-h1`, weight 400, line height 1.05, letter spacing −0.03em, color `--color-ink`, `text-wrap: balance`, `max-width: 20ch`. |
| `h2` | `--font-display`, `--text-h2`, weight 400, line height 1.1, letter spacing −0.02em, color `--color-ink`, `text-wrap: balance`. |
| `h3` | `--font-sans`, `--text-h3`, weight 500, line height 1.3, color `--heading`. |
| `h4` | `--text-base`, weight 600, line height 1.4, color `--heading`. |
| `p`, `dd`, text-list `li` | `max-width: var(--measure)`, `text-wrap: pretty`. Layout lists (`role="list"`) have no measure. |
| `a` | color `inherit`, underline with `--color-accent` decoration, offset 0.2em. Hover: color `--color-accent-text`. |
| `:focus-visible` | `outline: var(--focus-width) solid var(--color-accent)`, offset `--focus-width`. |
| `code` | `--font-mono`, 0.9em, background `--color-surface`. |
| `img` | `display: block`, `max-width: 100%`, `height: auto`. |
| `ul[role=list]`, `ol[role=list]` | No markers, no padding (Preflight default). Other lists get markers back. |

Headings and paragraphs have no margins. Spacing comes from `gap` in layout classes.

## 5. Layout and component classes

### 5.1 `layouts.css`

| Class | Rules |
|-------|-------|
| `.frame` | `max-width: var(--frame)`, `margin-inline: auto`, `padding-inline: var(--space-gutter)`, hairline left and right borders in `--color-border`. Every section's content sits in a `.frame`. |
| `.section > .frame` | `padding-block: var(--space-section)` (on the frame, so its side hairlines run the full height). Two adjacent light sections: hairline top border on the second frame. |
| `[data-tone="dark"]` | Remaps the role variables (§3.3) and paints `--bg`. |
| `.split` | One column. At `lg`: `grid-template-columns: 5fr 7fr`, gap `--spacing-6`. Left cell: section header. Right cell: content. |
| `.stack` | Flex column with `gap: var(--spacing-3)`. `data-gap="lg"` → `--spacing-5`. |
| `.grid-2`, `.grid-3`, `.grid-4` | Grid, gap `--spacing-5`. One column; `md`: 2 columns; `lg`: 2 / 3 / 4 columns. |

### 5.2 `components.css`

| Class | Rules |
|-------|-------|
| `.label` | `--font-mono`, `--text-label`, uppercase, letter spacing 0.09em, color `--color-muted` (on dark: `--color-on-dark-muted`). |
| `.lead` | `--text-lead`, weight 300, color `--color-text` (on dark: `--color-on-dark-muted`). |
| `.item` | Content block with a hairline top border and `padding-top: var(--spacing-3)`. Used for cards in grids. No background, square corners. `data-highlight` → top border `--marker` solid `--color-accent`. |
| `.callout` | Left border `--marker` solid `--color-accent`, `padding-left: var(--spacing-4)`. |
| `.button` | Inline flex, `padding: var(--spacing-2) var(--spacing-4)`, weight 500, no underline, square corners. `data-variant="primary"`: background `--color-accent`, color `--color-ink`; hover background `--color-on-dark`. `data-variant="secondary"`: hairline border `currentColor`, transparent background. |
| `.tag` | `.label` look plus pill shape (`border-radius: 999px`), hairline border, `padding: 0.25em 0.75em`. |
| `.site-header` | Sticky, height `--header-height`, background `--color-bg`, hairline bottom border. |
| `.site-footer` | Dark tone (same tokens as `.section[data-tone="dark"]`), `padding-block: var(--spacing-6)`, `--text-sm`. |
| `.skip-link` | Hidden off-screen until focused. |
| `.brand` | Logo image (2rem) plus brand name in `--font-display`. |
| `.site-nav` | Header links, `--text-sm`; hidden below `lg`. |
| `.cluster` | Wrapping flex row, `gap: var(--spacing-2)`. |
| `.number` | Mono step and principle numbers in `--color-accent-text` (dark: `--color-accent`). |
| `.steps` | Rollout step list; each step is a `5fr 7fr` grid at `lg` with a hairline top border. |
| `.definitions` | `<dl>` grid for the factory layer descriptions. |
| `.photo` | Square team photo, `width: var(--photo)`, `object-fit: cover`. |

### 5.3 Diagrams

Diagrams are HTML lists, not SVG, so text wraps and screen readers read them.
`<ol role="list" class="flow">`:

| Class | Rules |
|-------|-------|
| `.flow` | One column with `gap: var(--spacing-2)`. At `md`: one row (`grid-auto-flow: column`, equal columns). |
| `.flow > li` | Hairline border, `padding: var(--spacing-3)`. `data-kind="human"`: dashed border. `data-kind="accent"`: border and marker in `--color-accent`. |
| `.flow-arrow` | An `aria-hidden` `→` glyph between nodes (`↓` below `md`), color `--color-accent`. |
| `.stairs` | Maturity diagram. One column. At `lg`: 4 columns and 4 rows; item *n* takes `grid-column: n` and `grid-row: 5 − n / 5`, so the items rise like stairs. |
| `.layers` | Factory stack: one column of full-width rows, `gap: var(--spacing-1)`. Each row: name left, `<code>` tag right. Last row (`data-kind="foundation"`): dashed border, `--color-surface` background. |

The only SVG is the logo mark (`src/assets/brand/logo-mark.svg`: orange mark, transparent
background). The header and the footer inline it as an Astro SVG component (`aria-hidden`, 32×32).
`src/assets/brand/logo-tile.svg` (the orange mark on a rounded ink tile) is the alternative
variant; the site does not use it yet. No other inline SVG.
