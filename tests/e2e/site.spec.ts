import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { SITE } from "../../src/config/site";

const SECTION_IDS = [
  "top",
  "problem",
  "maturity",
  "factory",
  "trust",
  "rollout",
  "cases",
  "principles",
  "team",
  "contact",
];

function collectConsoleProblems(page: Page): string[] {
  const problems: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error" || message.type() === "warning") problems.push(message.text());
  });
  page.on("pageerror", (error) => problems.push(error.message));
  return problems;
}

test("home page renders all sections in order without console problems", async ({ page }) => {
  const problems = collectConsoleProblems(page);
  await page.goto("/");
  const ids = await page.locator("main > section").evaluateAll((nodes) => nodes.map((n) => n.id));
  expect(ids).toEqual(SECTION_IDS);
  await expect(page.locator("h1")).toHaveCount(1);
  for (const id of SECTION_IDS.slice(1)) {
    await expect(page.locator(`#${id} h2`)).toHaveCount(1);
  }
  expect(problems).toEqual([]);
});

test("content counts match the spec", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#problem .grid-2 > li")).toHaveCount(4);
  await expect(page.locator("#maturity .stairs > li")).toHaveCount(4);
  await expect(page.locator("#maturity .grid-4 > li")).toHaveCount(4);
  await expect(page.getByText("Pilot target", { exact: true })).toHaveCount(1);
  await expect(page.locator("#factory .layers > li")).toHaveCount(5);
  await expect(page.locator("#trust .grid-2 > li")).toHaveCount(4);
  await expect(page.locator("#rollout .steps > li")).toHaveCount(5);
  await expect(page.locator("#rollout .grid-3 > li")).toHaveCount(6);
  await expect(page.locator("#cases article")).toHaveCount(2);
  await expect(page.locator("#principles ol.grid-2 > li")).toHaveCount(5);
  await expect(page.locator("#principles ul:not([role]) > li")).toHaveCount(2);
  await expect(page.locator("#team .item")).toHaveCount(1);
});

test("team photo loads", async ({ page }) => {
  await page.goto("/");
  const photo = page.getByRole("img", { name: "Denis Pisarev" });
  await photo.scrollIntoViewIfNeeded();
  await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
});

test("every booking link points to the booking URL and is tracked", async ({ page }) => {
  await page.goto("/");
  const links = page.locator(`a[href="${SITE.bookingUrl}"]`);
  expect(await links.count()).toBeGreaterThanOrEqual(4);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute("data-umami-event", "cta_book_call_click");
  }
});

test("no Umami tag without configuration", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("script[data-website-id]")).toHaveCount(0);
});

test("article and legal pages are reachable from the footer", async ({ page }) => {
  await page.goto("/");
  const articleLink = page.locator('footer a[href^="/resources/"]').first();
  const articleTitle = (await articleLink.textContent())?.trim() ?? "";
  await articleLink.click();
  await expect(page.locator("h1")).toHaveText(articleTitle);
  await page.locator("footer").getByRole("link", { name: "Legal & Privacy" }).click();
  await expect(page.locator("h1")).toHaveText("Legal & Privacy");
  await expect(page.getByText("Developer Culture OÜ").first()).toBeVisible();
});

for (const path of ["/", "/resources/ai-sdlc/", "/legal/", "/404.html"]) {
  test(`no horizontal overflow, no console problems and no axe violations on ${path}`, async ({ page }) => {
    const problems = collectConsoleProblems(page);
    await page.goto(path);
    expect(problems).toEqual([]);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
  });
}

test("narrow 360px viewport has no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});
