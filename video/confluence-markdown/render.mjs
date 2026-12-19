// Renders promo.html to the app's promo.mp4 and poster.jpg: drives render(t) frame by frame
// in headless Chromium and pipes the frames into ffmpeg. Needs Playwright (with Chromium) and ffmpeg.
//   node video/confluence-markdown/render.mjs [--fps 30] [--frames 3,12.5,30]   (stills only)
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const dir = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(dir, "../../confluence-markdown/media");
const arg = (name, def) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : def; };
const fps = Number(arg("--fps", 30));
const stills = arg("--frames", null);
const POSTER_T = 17.5;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.join(dir, "promo.html")).href);
await page.evaluate(() => document.fonts.ready);
const duration = await page.evaluate(() => window.DURATION);
const at = async (t) => page.evaluate((t) => window.render(t), t);

if (stills) {
  for (const t of stills.split(",").map(Number)) {
    await at(t);
    const out = path.join(dir, `still-${t}.jpg`);
    await page.screenshot({ path: out, type: "jpeg", quality: 85 });
    console.log(out);
  }
} else {
  await at(POSTER_T);
  await page.screenshot({ path: path.join(outDir, "poster.jpg"), type: "jpeg", quality: 82 });
  const out = path.join(outDir, "promo.mp4");
  const ff = spawn("ffmpeg", [
    "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(fps), "-i", "-",
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "slow", "-crf", "22", "-movflags", "+faststart", out,
  ], { stdio: ["pipe", "inherit", "inherit"] });
  const total = Math.round(duration * fps);
  for (let f = 0; f < total; f++) {
    await at(f / fps);
    const frame = await page.screenshot({ type: "jpeg", quality: 92 });
    if (!ff.stdin.write(frame)) await new Promise((r) => ff.stdin.once("drain", r));
    if (f % (fps * 5) === 0) console.log(`frame ${f}/${total}`);
  }
  ff.stdin.end();
  await new Promise((r) => ff.on("close", r));
  console.log(out);
}
await browser.close();
