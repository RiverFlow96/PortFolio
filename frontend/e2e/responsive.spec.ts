import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("riverflow-language", "es"));
});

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

test("SEO metadata and crawler files use the active custom domain", async ({ page, request }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const siteUrl = "https://riverflow.dpdns.org/";
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", siteUrl + "es/");
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", siteUrl + "es/");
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

for (const width of [390, 1440]) {
  test(`source preview and project navigation at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const editor = page.locator(".editor");
    await expect(editor).toContainText("URLSearchParams");
    await expect(editor).toContainText("fetch(getApiUrl(url))");
    await expect(editor.getByRole("link")).toHaveAttribute("href", /ProductsPage\.tsx#L290-L300$/);
    await editor.getByRole("button", { name: "views.py" }).click();
    await expect(editor).toContainText("get_queryset");
    await expect(editor.getByRole("link")).toHaveAttribute("href", /views.py#L28-L36$/);
    await page.evaluate(() => window.scrollTo(0, 0));
    const primary = page.getByRole("link", { name: "Ver proyectos", exact: true });
    await expect(primary).toBeInViewport();
    await primary.click();
    await expect(page).toHaveURL(/#projects$/);
    await expect(page.locator("#projects-heading")).toBeInViewport();
    await expect(page.locator("header")).toHaveCSS("background-color", "rgb(248, 249, 252)");
  });
}

test("mobile list hides previews and keeps demos accessible", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Lista", exact: true }).click();
  await expect(page.locator(".rf-work-visual").first()).toBeHidden();
  await expect(page.getByRole("link", { name: /Demo de FreeMarket/ })).toBeVisible();
});

test("source walkthrough follows the request and stops on manual selection", async ({page}) => {
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/");
  const demo = page.locator(".walkthrough");
  await expect(page.locator(".lead em")).toHaveCSS("animation-name", "none");
  await demo.click();
  await expect(page.locator(".source-row[data-highlight=true]").first()).toContainText("URLSearchParams");
  await demo.click();
  await expect(demo).toContainText("Continuar");
  await demo.click();
  await expect(demo).toContainText("Django prepara", {timeout:10000});
  await page.getByRole("button",{name:"ProductsPage.tsx"}).click();
  await expect(demo).toContainText("Ver flujo de búsqueda");
  await expect(page.locator(".source-row[data-highlight=true]")).toHaveCount(0);
});
