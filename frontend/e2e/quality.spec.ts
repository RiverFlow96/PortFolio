import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("riverflow-language", "es"));
});

test("initial HTML exposes canonical metadata before scripts execute", async ({ browser, request }) => {
  const response = await request.get("/");
  expect(response.ok()).toBeTruthy();
  const html = await response.text();
  // Playwright text locators intentionally skip noscript content; verify the server response directly.
  expect(html).toMatch(/<noscript>[^]*Enable JavaScript[^]*<\/noscript>/i);
  expect(html).toContain('href="https://github.com/RiverFlow96"');
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveCount(1);
    await expect(canonical).toHaveAttribute("href", "https://riverflow.dpdns.org/");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /applications for sales, operations, and customer service/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /https:\/\/riverflow\.dpdns\.org\//);
    const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) || "{}");
    expect(data.alternateName).toBe("RiverFlow");
    expect(data.url).toBe("https://riverflow.dpdns.org/");
    expect(data["@type"]).toBe("Person");
    await expect(page.locator("#root")).toBeEmpty();
    const fallback = page.locator("body noscript");
    await expect(fallback).toHaveCount(1);
    expect(await fallback.textContent()).toContain("Enable JavaScript");
  } finally {
    await context.close();
  }
});

for (const width of [375, 780, 1440]) {
  test(`visual evidence and layout at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: width === 1440 ? 900 : 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.route("https://api.github.com/**", route => route.fulfill({ status: 503, body: "Unavailable for deterministic screenshot" }));
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.evaluate(async () => { await document.fonts.ready; });
    for (const image of await page.locator("#projects img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    expect(errors).toEqual([]);
    await page.screenshot({ path: testInfo.outputPath("portfolio.png"), fullPage: true, animations: "disabled" });
  });
}

test("project demo links use the custom domains", async ({ page }) => {
  await page.goto("/");
  const projects = page.locator("#projects");
  await expect(projects.locator('a[href="https://freemarket.riverflow.dpdns.org/demo"]').first()).toBeAttached();
  await expect(projects.locator('a[href="https://fullstack-todolist.pages.dev/demo"]').first()).toBeAttached();
  await expect(projects.locator('a[href="https://restaurant.riverflow.dpdns.org/"]').first()).toBeAttached();
});
