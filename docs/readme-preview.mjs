import { createRequire } from "node:module";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join, resolve } from "node:path";
const root = resolve(fileURLToPath(new URL("../", import.meta.url)));
const require = createRequire(join(root, "frontend/package.json"));
const { chromium } = require("@playwright/test");
const lang = process.argv[2];
if (!["es", "en"].includes(lang)) throw new Error("Pass an explicit README language: es or en");
const output = join(root, "readme-evidence", lang);
await mkdir(output, { recursive: true });
const markup = await readFile(join(output, "rendered.html"), "utf8");
const browser = await chromium.launch({ executablePath: process.env.README_CHROMIUM, args: ["--no-sandbox"] });
const results = [];
try {
  for (const theme of ["light", "dark"]) {
    const palette = theme === "dark" ? ["#0d1117","#e6edf3","#30363d","#161b22","#58a6ff"] : ["#ffffff","#1f2328","#d1d9e0","#f6f8fa","#0969da"];
    const [bg, fg, line, code, link] = palette;
    const css = `*{box-sizing:border-box} body{margin:0;background:${bg};color:${fg};font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif} article{max-width:980px;margin:auto;padding:32px;overflow-wrap:break-word} h1,h2{border-bottom:1px solid ${line};padding-bottom:.3em;line-height:1.25} h1{font-size:2em} h2{font-size:1.5em;margin-top:24px} p,ul,pre,table{margin:0 0 16px} a{color:${link}} img{max-width:100%;height:auto;vertical-align:middle} p[align=center]{text-align:center} pre{padding:16px;background:${code};overflow:auto} code{background:${code}} table{display:block;overflow:auto;border-collapse:collapse;max-width:100%} td,th{border:1px solid ${line};padding:6px 13px} hr{border:0;border-top:3px solid ${line}} details{margin:16px 0}@media(max-width:600px){article{padding:16px}}`;
    for (const [width, motion] of [1440, 390].flatMap(width => ["no-preference", "reduce"].map(motion => [width, motion]))) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme: theme, reducedMotion: motion });
      await page.route("http://readme.local/**", async route => {
        const pathname = decodeURIComponent(new URL(route.request().url()).pathname);
        if (pathname === "/") return route.fulfill({ contentType: "text/html", body: `<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${css}</style><article>${markup}</article></html>` });
        const path = resolve(root, "." + pathname);
        if (!path.startsWith(root + "/")) return route.abort();
        const type = path.endsWith(".svg") ? "image/svg+xml" : path.endsWith(".gif") ? "image/gif" : path.endsWith(".jpg") ? "image/jpeg" : "application/octet-stream";
        try { return route.fulfill({ contentType: type, body: await readFile(path) }); }
        catch { return route.fulfill({ status: 404, body: "not found" }); }
      });
      await page.goto("http://readme.local/");
      await page.evaluate(() => Promise.all([...document.images].map(i => i.decode().catch(() => {}))));
      // Open secondary technical details for the full-document audit.
      await page.locator("details").evaluateAll(items => items.forEach(item => item.open = true));
      const metrics = await page.evaluate(() => ({
        viewport: innerWidth, document: document.documentElement.scrollWidth,
        localImages: [...document.images].filter(i => i.currentSrc.startsWith("http://readme.local/")).map(i => ({ src: i.getAttribute("src"), currentSrc: i.currentSrc, loaded: i.complete && i.naturalWidth > 0, width: i.naturalWidth, height: i.naturalHeight, alt: i.alt })),
        links: [...document.querySelectorAll("a[href]")].map(a => a.getAttribute("href"))
      }));
      results.push({ theme, motion, ...metrics });
      if (metrics.document > width || metrics.localImages.length !== 7 || metrics.localImages.some(i => !i.loaded || !i.alt)) throw new Error("README visual validation failed " + theme + " " + width);
      const tour = metrics.localImages.find(i => i.src.endsWith("/tour.gif"));
      if (!tour || !tour.currentSrc.endsWith(motion === "reduce" ? "/case-study.jpg" : "/tour.gif")) {
        throw new Error("README reduced-motion source not selected: " + lang + " " + motion);
      }
      await page.screenshot({ path: join(output, theme + "-" + motion + "-" + width + ".png"), fullPage: true, animations: "disabled" });
      await page.close();
    }
  }
  await writeFile(join(output, "validation.json"), JSON.stringify(results, null, 2));
} finally { await browser.close(); }
