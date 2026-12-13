import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("riverflow-language", "es"));
});

test("offscreen content reveals once when entering the viewport", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 800 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const heading = page.locator("#about [data-rf-reveal='heading']");
  await expect(heading).toHaveAttribute("data-rf-reveal-state", "pending");
  // Waiting content is never hidden or removed from the accessibility tree.
  await expect(heading).toHaveCSS("opacity", "1");

  await heading.scrollIntoViewIfNeeded();
  await expect(heading).toHaveAttribute("data-rf-reveal-state", "animated");
  await expect(heading).toHaveCSS("animation-name", "rf-scroll-rise");
  await expect(heading).toHaveCSS("opacity", "1");

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await heading.scrollIntoViewIfNeeded();
  await expect(heading).toHaveAttribute("data-rf-reveal-state", "animated");
  await expect(heading).toHaveCSS("opacity", "1");
});

test("reduced motion keeps every reveal visible without animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const targets = page.locator("[data-rf-reveal]");
  await expect(targets.first()).toHaveAttribute("data-rf-reveal-state", "shown");
  expect(await targets.count()).toBeGreaterThan(10);
  for (const target of await targets.all()) {
    await expect(target).toHaveAttribute("data-rf-reveal-state", "shown");
    await expect(target).toHaveCSS("animation-name", "none");
    await expect(target).toHaveCSS("opacity", "1");
  }
});

test("keyboard focus cancels motion on an interactive card", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 800 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const card = page.locator(".rf-work-card").first();
  await expect(card).toHaveAttribute("data-rf-reveal-state", "pending");
  const button = card.getByRole("button", { name: "Ver caso de estudio de FreeMarket" });
  await button.focus();
  await expect(button).toBeFocused();
  await expect(card).toHaveAttribute("data-rf-reveal-state", "shown");
  await expect(card).toHaveCSS("opacity", "1");
});
