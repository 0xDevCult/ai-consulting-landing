# 04 — Analytics (Umami)

## 1. Approach

- Self-hosted Umami. It sets no cookies and stores no personal data, so the site shows no
  consent banner.
- The site ships no first-party JavaScript. Click events use Umami's `data-umami-event`
  attributes. Umami's own script records the clicks.

## 2. Injection

| Variable | Example | Source in deploy |
|----------|---------|------------------|
| `PUBLIC_UMAMI_SRC` | `https://anal.devcult.io/script.js` | GitHub repository variable |
| `PUBLIC_UMAMI_WEBSITE_ID` | UUID | GitHub repository variable |

- Both are declared in `astro.config.ts` `env.schema` as optional public client strings and
  read from `astro:env/client` in `BaseLayout.astro`.
- `src/lib/analytics.ts` `getUmamiConfig(src, websiteId)`:
  both empty → `null` (no tag; default in dev and tests); both set → config;
  exactly one set → throws `Error("Umami: set both PUBLIC_UMAMI_SRC and PUBLIC_UMAMI_WEBSITE_ID, or neither.")`,
  which fails the build.
- Tag, last in `<head>`:

```astro
<script is:inline defer src={umami.src} data-website-id={umami.websiteId}
  data-domains={new URL(SITE.url).hostname} data-do-not-track="true"></script>
```

- `data-astro-rerun` is not set because View Transitions are not used. If View
  Transitions are added later, add `data-astro-rerun` in the same change.

## 3. Events

`src/lib/analytics.ts` is the only place that defines event names:

```ts
type EventMap = {
  cta_book_call_click: { location: "header" | "hero" | "contact" | "footer" | "resource" };
  section_nav_click: { target: string; placement: "header" | "hero" };
  resource_open: { slug: string; location: "footer" };
};
export function trackEvent<N extends keyof EventMap>(name: N, data: EventMap[N]):
  Record<string, string>; // { "data-umami-event": name, "data-umami-event-<key>": value }
```

| Event | Elements |
|-------|----------|
| `cta_book_call_click` | Every link to `SITE.bookingUrl`. |
| `section_nav_click` | Header nav links, hero secondary CTA. |
| `resource_open` | Footer article links. |

## 4. Privacy rules

- Event data contains only the enum values above. No email, name, free text or query string.
- `data-do-not-track="true"` is always set.
- `data-domains` limits tracking to the configured host, so local and preview builds send
  nothing.

## 5. Tests (G-E2E)

- The default test build has no Umami variables. The test asserts that no
  `script[data-website-id]` exists.
- The analytics test loads `tests/fixtures/umami-stub.js` into the page with
  `page.addScriptTag`, clicks the hero CTAs, and asserts the recorded events, for example
  `{ name: "cta_book_call_click", data: { location: "hero" } }`. The stub records clicks on
  `[data-umami-event]` into `window.__umamiEvents` and prevents navigation for external links.
- The stub does not prove that the hosted Umami accepts events. A human checks the Umami
  dashboard once after the first deploy with the variables set.
