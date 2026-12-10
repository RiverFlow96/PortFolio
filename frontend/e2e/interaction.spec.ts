import { expect, test } from "@playwright/test";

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
