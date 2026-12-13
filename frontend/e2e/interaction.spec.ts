import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("riverflow-language", "es"));
});

test("reading progress and navigation follow a long projects section", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const nav = page.getByRole("navigation", { name: "Navegación principal" });
  await nav.getByRole("link", { name: "Proyectos" }).click();
  await expect(nav.getByRole("link", { name: "Proyectos" })).toHaveAttribute("aria-current", "location");
  await expect.poll(() => page.evaluate(() => Number(document.documentElement.style.getPropertyValue("--rf-progress")))).toBeGreaterThan(0);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(nav.getByRole("link", { name: "Contacto" })).toHaveAttribute("aria-current", "location");
});

test("case study exposes technical rationale and respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const opener = page.getByRole("button", { name: "Ver caso de estudio de Task Manager Pro" });
  await opener.click();
  const dialog = page.getByRole("dialog", { name: "Task Manager Pro" });
  await expect(dialog.getByRole("heading", { name: "Arquitectura" })).toBeVisible();
  await expect(dialog.getByRole("heading", { name: "Decisiones de ingeniería" })).toBeVisible();
  await expect(dialog.getByText("OpenRouter / LLM · sugerencias de tareas")).toBeVisible();
  await expect(dialog).toHaveCSS("animation-name", "none");
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
});

test("mobile menu closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Abrir menú" }).click();
  await page.keyboard.press("Escape");
  const button = page.getByRole("button", { name: "Abrir menú" });
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(button).toBeFocused();
});

test("mobile case study keeps the close button clickable after a long scroll", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 640 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const opener = page.getByRole("button", { name: "Ver caso de estudio de FreeMarket" });
  await opener.click();
  const dialog = page.getByRole("dialog", { name: "FreeMarket" });
  const close = dialog.getByRole("button", { name: "Cerrar caso de estudio" });
  await expect(close).toBeFocused();
  const initialBox = await close.boundingBox();
  expect(initialBox).not.toBeNull();
  await dialog.evaluate(el => { el.scrollTop = el.scrollHeight; });
  await expect.poll(() => dialog.evaluate(el => el.scrollTop)).toBeGreaterThan(200);
  const scrolledBox = await close.boundingBox();
  expect(scrolledBox).not.toBeNull();
  expect(Math.abs(scrolledBox!.y - initialBox!.y)).toBeLessThanOrEqual(1);
  expect(scrolledBox!.width).toBeGreaterThanOrEqual(44);
  expect(scrolledBox!.height).toBeGreaterThanOrEqual(44);
  expect(await close.evaluate(button => {
    const box = button.getBoundingClientRect();
    return button.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2));
  })).toBe(true);
  await close.click();
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
});
