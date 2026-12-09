export const SITE = {
  brand: "DevCult",
  legalEntity: "Developer Culture OÜ",
  url: "https://staging.devcult.io",
  title: "DevCult — AI SDLC for engineering teams",
  description:
    "DevCult implements an AI SDLC: over three months, we integrate AI agents into the development process for a pilot team, measure the impact on speed and quality, and prepare the system for scaling.",
  ogDescription:
    "Over 3 months, we build an AI SDLC with a pilot team: we integrate AI agents into the development process and measure the impact on speed and quality.",
  ogImage: null as string | null,
  email: "hi@devcult.io",
  bookingUrl: "https://cal.com/tripleight/25min",
} as const;

export const NAV = [
  { id: "problem", label: "Problem" },
  { id: "maturity", label: "Maturity" },
  { id: "factory", label: "Software Factory" },
  { id: "trust", label: "Trust" },
  { id: "rollout", label: "Rollout" },
  { id: "cases", label: "Cases" },
  { id: "team", label: "Team" },
] as const;
