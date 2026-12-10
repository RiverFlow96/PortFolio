import { expect, test } from "@playwright/test";

test("tablet layout keeps navigation separate and shows the full featured image", async ({ page }) => {
  await page.setViewportSize({ width: 780, height: 500 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const logo = page.getByRole("navigation", { name: "Navegación principal" }).getByRole("link").first();
  const hero = page.getByRole("region", { name: "Sección de presentación" });
  const badge = hero.getByText("Disponible para proyectos", { exact: true });
  const preview = page.getByRole("region", { name: "Proyectos." })
    .getByRole("img", { name: "Captura de FreeMarket" });
  const [logoBox, badgeBox] = await Promise.all([logo.boundingBox(), badge.boundingBox()]);
  await expect(hero.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(hero.getByRole("link", { name: "Ver proyectos" })).toBeVisible();
  await preview.scrollIntoViewIfNeeded();
  const previewBox = await preview.boundingBox();

  expect(logoBox).not.toBeNull();
  expect(badgeBox).not.toBeNull();
  expect(previewBox).not.toBeNull();
  expect(badgeBox!.y).toBeGreaterThan(logoBox!.y + logoBox!.height);
  expect(previewBox!.width).toBeGreaterThan(0);
  expect(previewBox!.height).toBeGreaterThan(0);
  await expect(preview).toHaveJSProperty("naturalWidth", 1905);
  await expect(preview).toHaveCSS("object-fit", "contain");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(780);
});

test("SEO metadata and crawler files use the active Render domain", async ({ page, request }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const siteUrl = "https://portfolio-p6iv.onrender.com/";
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", siteUrl);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", siteUrl);
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    "content",
    `${siteUrl}Ecommerce-Screenshot.png`,
  );
  const structuredData = await page.locator('script[type="application/ld+json"]').textContent();
  expect(structuredData).toContain(siteUrl);
  await expect(page.locator('script[src*="G-XXXXXXXXXX"]')).toHaveCount(0);

  const [robots, sitemap] = await Promise.all([
    request.get("/robots.txt"),
    request.get("/sitemap.xml"),
  ]);
  expect(await robots.text()).toContain(`${siteUrl}sitemap.xml`);
  expect(await sitemap.text()).toContain(siteUrl);
});

test("mobile navigation opens and the page has no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const menuButton = page.getByRole("button", { name: "Abrir menú" });
  await menuButton.click();
  await expect(page.getByRole("button", { name: "Cerrar menú" })).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("navigation", { name: "Navegación móvil" }).getByRole("link", { name: "Sobre mí" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});

test("editorial signal respects reduced motion and sticky navigation remains opaque", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const signal = page.locator(".rf-flow-signal").first();
  await expect(signal).toHaveCSS("animation-name", "rf-signal-pass");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(signal).toHaveCSS("animation-name", "none");

  const navigation = page.getByRole("navigation", { name: "Navegación principal" });
  await page.evaluate(() => scrollTo(0, 100));
  await expect(navigation).toHaveCSS("background-color", "rgb(21, 19, 17)");
});

test("the hero presents a real featured project on mobile without hiding the primary action", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const hero = page.getByRole("region", { name: "Sección de presentación" });
  const primary = hero.getByRole("link", { name: "Ver proyectos", exact: true });
  await expect(primary).toBeInViewport();
  await expect(primary).toHaveAttribute("href", "#projects");
  const image = hero.getByRole("img", { name: "Vista de la interfaz real de FreeMarket" });
  await expect(image).toHaveJSProperty("naturalWidth", 1905);
  await expect(image).toBeInViewport();
  await hero.getByRole("link", { name: "Ver FreeMarket en Proyectos" }).click();
  await expect(page).toHaveURL(/#featured-project$/);
  const featured = page.locator("#featured-project");
  await expect(featured.getByRole("heading", { name: "FreeMarket" })).toBeInViewport();
  await expect(featured).toBeFocused();
});
