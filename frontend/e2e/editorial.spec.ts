import { expect, test } from "@playwright/test";

test("editorial edition gives work and process a distinct paper treatment", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".rf-editorial")).toBeVisible();
  await expect(page.locator("#projects")).toHaveCSS("background-color", "rgb(241, 237, 227)");
  await expect(page.locator("#process")).toHaveCSS("background-color", "rgb(241, 237, 227)");
  const projects = page.locator(".rf-work-card");
  await expect(projects).toHaveCount(3);
  const first = projects.nth(0), second = projects.nth(1);
  const [firstArt, firstText, secondArt, secondText] = await Promise.all([
    first.locator(".rf-work-visual").boundingBox(), first.locator(".rf-work-info").boundingBox(),
    second.locator(".rf-work-visual").boundingBox(), second.locator(".rf-work-info").boundingBox(),
  ]);
  expect(firstArt!.x).toBeLessThan(firstText!.x);
  expect(secondArt!.x).toBeGreaterThan(secondText!.x);
  await first.getByRole("button", { name: "Ver caso de estudio de FreeMarket" }).click();
  await expect(page.getByRole("dialog")).toHaveCSS("background-color", "rgb(27, 27, 25)");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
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

test("cinematic sculpture is generated locally and remains static with reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const field = page.locator(".rf-hero-signature");
  const sculpture = field.locator('[data-rf-sculpture="torus-knot"]');
  await expect(sculpture).toBeVisible();
  await expect(sculpture.locator("path:not(.rf-flow-signal)")).toHaveCount(1344);
  await expect(sculpture).toHaveCSS("animation-name", "none");
  await field.dispatchEvent("pointermove", { pointerType: "mouse", clientX: 50, clientY: 50 });
  expect(await field.evaluate(el => el.style.getPropertyValue("--rf-tilt-x"))).toBe("");
  await expect(page.getByRole("link", { name: "Ver proyectos", exact: true })).toBeInViewport();
});
