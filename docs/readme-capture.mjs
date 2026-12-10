import { createRequire } from "node:module";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { spawn, execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { tmpdir } from "node:os";

const root = fileURLToPath(new URL("../", import.meta.url));
const frontend = join(root, "frontend");
const require = createRequire(join(frontend, "package.json"));
const { chromium } = require("@playwright/test");
const assets = join(root, "docs/assets/readme");
const shots = join(assets, "screenshots");
const demos = join(assets, "demos");
const frames = await mkdtemp(join(tmpdir(), "riverflow-readme-"));
const url = "http://127.0.0.1:4188/";
await mkdir(shots, { recursive: true });
await mkdir(demos, { recursive: true });
const server = spawn(process.execPath, ["node_modules/vite/bin/vite.js", "preview", "--host", "127.0.0.1", "--port", "4188", "--strictPort"], {
  cwd: frontend, env: { ...process.env, VITE_BASE_PATH: "/" }, stdio: "inherit"
});
let browser;
try {
  for (let i = 0; i < 50; i++) {
    try { if ((await fetch(url)).ok) break; } catch {}
    if (i === 49) throw new Error("Preview server unavailable");
    await new Promise(r => setTimeout(r, 200));
  }
  browser = await chromium.launch({ executablePath: process.env.README_CHROMIUM, args: ["--no-sandbox"] });
  const setup = async (width, height, reducedMotion = "reduce") => {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1, reducedMotion });
    // Avoid dependency on a live GitHub API during deterministic docs captures.
    await page.route("https://api.github.com/**", route => route.fulfill({ status: 503, body: "Unavailable for documentation capture" }));
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await page.locator("h1").waitFor({ state: "visible" });
    await page.evaluate(() => document.fonts.ready);
    // The hero screenshot is meaningful evidence, not an optional placeholder.
    const feature = page.locator(".rf-hero-feature-image img");
    await feature.evaluate(async img => {
      await img.decode();
      if (!img.complete || !img.naturalWidth) throw new Error("Featured screenshot did not decode");
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });
    return page;
  };
  const jump = async (page, selector) => {
    await page.locator(selector).first().evaluate(el => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 110, behavior: "instant" }));
    await page.waitForTimeout(250);
  };
  const shot = (page, name) => page.screenshot({ path: join(shots, name + ".jpg"), type: "jpeg", quality: 87, animations: "disabled" });
  const desktop = await setup(1440, 900);
  await shot(desktop, "desktop");
  await jump(desktop, "#projects");
  await desktop.getByRole("img", { name: "Captura de FreeMarket" }).evaluate(img => img.decode());
  await shot(desktop, "projects");
  await desktop.getByRole("button", { name: "Ver caso de estudio de FreeMarket" }).click();
  await desktop.getByRole("dialog", { name: "FreeMarket" }).waitFor();
  await shot(desktop, "case-study");
  await desktop.keyboard.press("Escape");
  await jump(desktop, "#stack");
  await shot(desktop, "stack");
  await desktop.close();
  const mobile = await setup(390, 844);
  await shot(mobile, "mobile");
  await mobile.close();

  const tour = await setup(1200, 760, "no-preference");
  let n = 0;
  const record = async (count) => {
    for (let i = 0; i < count; i++) {
      await tour.screenshot({ path: join(frames, String(n++).padStart(4, "0") + ".png") });
      await tour.waitForTimeout(120);
    }
  };
  await record(6);
  await tour.getByRole("link", { name: "Ver proyectos" }).click();
  await record(12);
  await tour.getByRole("button", { name: "Ver caso de estudio de FreeMarket" }).click();
  await tour.getByRole("dialog", { name: "FreeMarket" }).waitFor();
  await record(9);
  await tour.keyboard.press("Escape");
  await tour.getByRole("navigation", { name: "Navegación principal" }).getByRole("link", { name: "Tecnologías" }).click();
  await record(12);
  await tour.close();
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", "6", "-i", join(frames, "%04d.png"), "-filter_complex", "scale=600:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=112[p];[b][p]paletteuse=dither=bayer", "-loop", "-1", join(demos, "tour.gif")], { stdio: "inherit" });
  console.log("Captured real portfolio stills and " + n + " browser frames.");
} finally {
  await browser?.close();
  server.kill();
  await rm(frames, { recursive: true, force: true });
}
