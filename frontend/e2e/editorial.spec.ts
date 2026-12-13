import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("riverflow-language", "es"));
});

test("switching projects between grid and list preserves case studies", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const cards = page.locator(".rf-work-card");
  await expect(cards).toHaveCount(3);
  const top = (i: number) => cards.nth(i).evaluate(el => el.offsetTop);
  expect(await top(0)).toBe(await top(1));
  await page.getByRole("button", { name: "Lista", exact: true }).click();
  expect(await top(1)).toBeGreaterThan(await top(0));
  await cards.first().getByRole("button").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Cuadrícula" }).click();
  expect(await top(0)).toBe(await top(1));
});

for (const width of [320, 390, 780, 1440]) {
  test(`editorial layout does not clip at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const card = page.locator(".rf-work-card").first();
    await card.scrollIntoViewIfNeeded();
    const art = await card.locator(".rf-work-visual").boundingBox();
    const info = await card.locator(".rf-work-info").boundingBox();
    expect(art).not.toBeNull();
    expect(info).not.toBeNull();
    if (width < 768) expect(info!.y).toBeGreaterThanOrEqual(art!.y + art!.height - 1);
  });
}
