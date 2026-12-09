type EventMap = {
  cta_book_call_click: { location: "header" | "hero" | "contact" | "footer" | "resource" };
  section_nav_click: { target: string; placement: "header" | "hero" };
  resource_open: { slug: string; location: "footer" };
};

export type TrackAttrs = Record<string, string>;

/** Returns Umami data attributes. Umami's script records the click; the site ships no JS. */
export function trackEvent<N extends keyof EventMap>(name: N, data: EventMap[N]): TrackAttrs {
  const attrs: TrackAttrs = { "data-umami-event": name };
  for (const [key, value] of Object.entries(data)) {
    attrs[`data-umami-event-${key}`] = String(value);
  }
  return attrs;
}

export type UmamiConfig = { src: string; websiteId: string };

/** Both values set: tracker config. Both empty: null. Exactly one set: build fails. */
export function getUmamiConfig(
  src: string | undefined,
  websiteId: string | undefined,
): UmamiConfig | null {
  if (!src && !websiteId) return null;
  if (!src || !websiteId) {
    throw new Error(
      "Umami: set both PUBLIC_UMAMI_SRC and PUBLIC_UMAMI_WEBSITE_ID, or neither.",
    );
  }
  return { src, websiteId };
}
