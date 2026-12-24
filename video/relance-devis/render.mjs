// Renders promo.html to the app's videos and posters, in English (promo.mp4, poster.jpg) and
// French (promo-fr.mp4, poster-fr.jpg). Needs Playwright (with Chromium) and ffmpeg.
//   node video/relance-devis/render.mjs [--lang en|fr] [--fps 30] [--frames 3,12.5,30]   (stills only)
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const dir = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(dir, "../../relance-devis/media");
const arg = (name, def) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : def; };
const fps = Number(arg("--fps", 30));
const stills = arg("--frames", null);
const langs = arg("--lang", "en,fr").split(",");
const POSTER_T = 17.4;
const WORKERS = 4; // browsers rendering consecutive frames side by side

const browsers = await Promise.all(Array.from({ length: stills ? 1 : WORKERS }, () => chromium.launch()));
for (const lang of langs) {
  const suffix = lang === "en" ? "" : `-${lang}`;
  const pages = await Promise.all(
    browsers.map(async (browser) => {
      const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
      await page.goto(`${pathToFileURL(path.join(dir, "promo.html")).href}?lang=${lang}`);
      await page.evaluate(() => document.fonts.ready);
      return page;
    })
  );
  const shot = async (page, t, options) => {
    await page.evaluate((t) => window.render(t), t);
    return page.screenshot({ type: "jpeg", quality: 92, ...options });
  };

  if (stills) {
    for (const t of stills.split(",").map(Number)) await shot(pages[0], t, { path: path.join(dir, `still-${lang}-${t}.jpg`) });
  } else {
    await shot(pages[0], POSTER_T, { path: path.join(outDir, `poster${suffix}.jpg`), quality: 82 });
    const out = path.join(outDir, `promo${suffix}.mp4`);
    const ff = spawn("ffmpeg", [
      "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(fps), "-i", "-",
      "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "slow", "-crf", "22", "-movflags", "+faststart", out,
    ], { stdio: ["pipe", "inherit", "inherit"] });
    const total = Math.round((await pages[0].evaluate(() => window.DURATION)) * fps);
    for (let f = 0; f < total; f += WORKERS) {
      const batch = pages.slice(0, total - f).map((page, i) => shot(page, (f + i) / fps));
      for (const frame of await Promise.all(batch)) if (!ff.stdin.write(frame)) await new Promise((r) => ff.stdin.once("drain", r));
    }
    ff.stdin.end();
    const code = await new Promise((r) => ff.on("close", r));
    if (code) throw new Error(`ffmpeg exited with code ${code}`);
    console.log(out);
  }
  await Promise.all(pages.map((page) => page.close()));
}
await Promise.all(browsers.map((browser) => browser.close()));
