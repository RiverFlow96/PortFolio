import { test, expect } from "@playwright/test";

test("English is the default and Spanish selection persists", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", {level:1})).toHaveText("Full Stack Developer");
  await expect(page.getByRole("button", {name:"English"})).toHaveAttribute("aria-pressed","true");
  await expect(page.getByRole("heading", {name:"Demos and apps in development."})).toBeVisible();
  await expect(page.getByText("My contribution",{exact:true})).toHaveCount(0);
  const posImage = page.getByRole("img", {name:"Actual POS operational dashboard, empty store state"});
  await posImage.scrollIntoViewIfNeeded();
  await expect(posImage).toHaveJSProperty("naturalWidth",855);
  await expect(page.getByRole("link", {name:"Request a demonstration"})).toHaveAttribute("href","#contact");
  await expect(page.getByRole("link", {name:"Download CV (PDF)"})).toHaveAttribute("href", /CV-EN\.pdf$/);
  await page.getByRole("button", {name:"Español"}).click();
  await expect(page.locator("html")).toHaveAttribute("lang","es");
  await expect(page).toHaveURL(/\/es\/$/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href","https://riverflow.dpdns.org/es/");
  await expect(page.getByRole("link", {name:"Descargar CV (PDF)"})).toHaveAttribute("href", /CV-ES\.pdf$/);
  await expect(page.getByRole("heading", {level:1})).toHaveText("Desarrollador Full Stack");
  await expect(page.getByRole("heading", {name:"Demos y aplicaciones en desarrollo."})).toBeVisible();
  await expect(page.getByText("Mi aportación",{exact:true})).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole("button", {name:"Español"})).toHaveAttribute("aria-pressed","true");
  await page.getByRole("button", {name:"English"}).click();
  await expect(page.getByRole("heading", {name:"Projects."})).toBeVisible();
  await expect(page).toHaveTitle(/Full-stack web product development/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href","https://riverflow.dpdns.org/");
  await page.getByRole("button",{name:"View case study for FreeMarket"}).click();
  await expect(page.getByRole("dialog").getByRole("heading",{name:"Engineering decisions"})).toBeVisible();
  await expect(page.getByRole("dialog").getByText("My contribution",{exact:true})).toHaveCount(0);
});

test("mobile language selector preserves contact input and translates validation", async ({page}) => {
  await page.setViewportSize({width:375,height:812});
  await page.goto("./");
  await page.getByLabel("Your name",{exact:true}).fill("RiverFlow QA");
  await page.getByRole("button",{name:"Send message",exact:true}).click();
  await expect(page.getByText("Email is required",{exact:true})).toBeVisible();
  await page.getByRole("button",{name:"Español"}).click();
  await expect(page.getByLabel("Tu nombre",{exact:true})).toHaveValue("RiverFlow QA");
  await expect(page.getByText("El email es requerido",{exact:true})).toBeVisible();
  await expect(page.getByRole("button",{name:"English"})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test("direct Spanish route works for a first-time visitor", async ({page}) => {
  await page.goto("/es/");
  await expect(page.getByRole("heading",{level:1})).toHaveText("Desarrollador Full Stack");
  await expect(page.locator("html")).toHaveAttribute("lang","es");
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href","https://riverflow.dpdns.org/");
});
