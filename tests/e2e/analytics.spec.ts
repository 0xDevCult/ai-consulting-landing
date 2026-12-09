import { expect, test } from "@playwright/test";

test("hero CTA click produces the cta_book_call_click event", async ({ page }) => {
  await page.goto("/");
  await page.addScriptTag({ path: "tests/fixtures/umami-stub.js" });
  await page.getByRole("link", { name: "Discuss an AI SDLC rollout" }).click();
  const events = await page.evaluate(() => (window as unknown as { __umamiEvents: unknown[] }).__umamiEvents);
  expect(events).toEqual([{ name: "cta_book_call_click", data: { location: "hero" } }]);
});

test("hero secondary CTA produces the section_nav_click event", async ({ page }) => {
  await page.goto("/");
  await page.addScriptTag({ path: "tests/fixtures/umami-stub.js" });
  await page.getByRole("link", { name: "How the rollout works" }).click();
  const events = await page.evaluate(() => (window as unknown as { __umamiEvents: unknown[] }).__umamiEvents);
  expect(events).toEqual([
    { name: "section_nav_click", data: { target: "rollout", placement: "hero" } },
  ]);
});
