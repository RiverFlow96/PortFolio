import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("riverflow-language", "es"));
});

test("engineering lab presents verified public repositories on narrow screens", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const lab = page.getByRole("region", { name: "Open source." });
  await expect(lab.getByRole("heading", { name: "SDD Workflow Kit" })).toBeVisible();
  await expect(lab.getByRole("heading", { name: "UML Class Diagram Generator" })).toBeVisible();
  await expect(lab.getByRole("link", { name: "Código de SDD Workflow Kit (nueva pestaña)" })).toHaveAttribute("href", "https://github.com/RiverFlow96/sdd-workflow-kit");
  await expect(lab.getByRole("link", { name: "Código de UML Class Diagram Generator (nueva pestaña)" })).toHaveAttribute("href", "https://github.com/RiverFlow96/uml-generator");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test("keyboard navigation skips to main content and restores focus after case study", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const skip = page.getByRole("link", { name: "Saltar al contenido" });
  // DOMContentLoaded can precede React committing the initial tree.
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(skip).toBeAttached();
  await page.keyboard.press("Tab");
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  const opener = page.getByRole("button", { name: "Ver caso de estudio de FreeMarket" });
  await opener.click();
  const dialog = page.getByRole("dialog", { name: "FreeMarket" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Cerrar caso de estudio" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
});
