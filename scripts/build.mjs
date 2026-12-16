// Builds the static site from content/ into the repo root (served as is by GitHub Pages).
// Usage: npm install && npm run build
//
// To add an app: add an entry to APPS below, put its icon at <slug>/icon.svg,
// and its Markdown documents at content/<slug>/<doc>.md. Each document is
// published at https://origami-labs.fr/<slug>/<doc>/.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://origami-labs.fr";
const EMAIL = "support@origami-labs.fr";

const APPS = [
  {
    slug: "markdown-editor",
    name: "Native Markdown for Jira",
    platform: "Jira Cloud",
    tagline: "Write and edit Jira descriptions in Markdown, saved as native Jira content.",
    summary:
      "Edit any issue description in plain Markdown with a live preview, and copy issues as clean Markdown for docs, READMEs and AI assistants. Mentions, images and statuses are preserved.",
    marketplace: null, // Atlassian Marketplace URL, once listed
    video: { src: "media/promo.mp4", poster: "media/poster.jpg" }, // relative to the app folder
    docs: [
      { file: "support", label: "Support" },
      { file: "privacy", label: "Privacy" },
      { file: "terms", label: "Terms" },
    ],
  },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const MARK = `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 8h48v48z" fill="currentColor"/><path d="M8 8l48 48H8z" fill="currentColor" opacity=".55"/><circle cx="44" cy="20" r="7" fill="var(--seal)"/></svg>`;

function page({ title, description, path, body, home = false }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${path}">
<link rel="icon" href="/assets/logo.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/style.css">
${home ? '<link rel="stylesheet" href="/assets/home.css">\n<meta name="theme-color" content="#0f0e0d">\n' : ""}<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:type" content="website">
</head>
<body${home ? ' class="home"' : ""}>
<header class="site-header"><div class="wrap">
  <a class="brand" href="/">${MARK}<span>Origami Labs</span></a>
  <nav class="nav"><a href="/#apps">Apps</a><a class="hide-sm" href="mailto:${EMAIL}">Contact</a></nav>
</div></header>
${home ? body : `<main class="wrap">\n${body}\n</main>`}
<footer class="site-footer"><div class="wrap">
  <span>© ${new Date().getFullYear()} Origami Labs</span>
  <a href="mailto:${EMAIL}">${EMAIL}</a>
</div></footer>
${home ? '<script src="/assets/home.js" defer></script>\n' : ""}</body>
</html>
`;
}

function write(rel, html) {
  const out = join(ROOT, rel);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log("wrote", rel);
}

function appLinks(app) {
  const links = app.docs.map((d) => `<a href="/${app.slug}/${d.file}/">${d.label}</a>`);
  if (app.marketplace) links.unshift(`<a href="${esc(app.marketplace)}">Atlassian Marketplace</a>`);
  return links.join("");
}

const ARROW = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`;

function video(app, attrs) {
  if (!app.video) return "";
  return `<video ${attrs} muted loop playsinline preload="metadata" poster="/${app.slug}/${app.video.poster}" aria-label="${esc(app.name)} demo"><source src="/${app.slug}/${app.video.src}" type="video/mp4"></video>`;
}

function docNav(app, current) {
  const items = [{ href: `/${app.slug}/`, label: "Overview", key: "" }, ...app.docs.map((d) => ({ href: `/${app.slug}/${d.file}/`, label: d.label, key: d.file }))];
  return `<nav class="doc-nav">${items.map((i) => `<a href="${i.href}"${i.key === current ? ' aria-current="page"' : ""}>${i.label}</a>`).join("")}</nav>`;
}

function renderMarkdown(md) {
  // Wrap tables so they scroll on small screens. GFM already autolinks URLs and emails.
  return marked
    .parse(md)
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, "</table></div>");
}

// Home
const KANJI = ["一", "二", "三", "四", "五", "六", "七", "八", "九"];
const marqueeRun = `<span>Origami Labs <i>●</i> <span class="outline">Small tools</span> <i>●</i> 折紙 <i>●</i> <span class="outline">Folded with care</span> <i>●</i> Atlassian Cloud <i>●</i></span>`;
write(
  "index.html",
  page({
    home: true,
    title: "Origami Labs — small, polished tools for the Atlassian cloud",
    description: "Origami Labs is a small studio making focused, carefully crafted apps for Jira and the Atlassian Marketplace.",
    path: "/",
    body: `<section class="stage">
  <div class="glow" aria-hidden="true"></div>
  <canvas id="crane" aria-hidden="true"></canvas>
  <div class="wrap copy">
    <p class="kicker">Origami Labs · 折紙</p>
    <h1 class="display"><span class="line"><span>Small tools,</span></span><span class="line"><span><em>folded</em></span></span><span class="line"><span>with care.</span></span></h1>
    <p class="lede">A small studio making focused apps for the Atlassian cloud. Each one does a single job, quietly and well, and keeps your data where it belongs.</p>
  </div>
  <div class="scroll-cue" aria-hidden="true">Scroll</div>
</section>

<div class="marquee" aria-hidden="true"><div>${marqueeRun}${marqueeRun}</div></div>

<main class="wrap">
<section id="apps" class="block">
  <div class="eyebrow reveal"><b>Apps</b><span>${String(APPS.length).padStart(2, "0")}</span></div>
${APPS.map(
  (a, i) => `  <article class="app-feature">
    <div class="product">
      <h2 class="reveal"><img src="/${a.slug}/icon.svg" alt="">${esc(a.name)}</h2>
      <div class="reveal" style="--d:.12s">
        <p>${esc(a.summary)}</p>
        <div class="pills">
          <a class="pill primary" href="/${a.slug}/">Discover ${ARROW}</a>
          ${a.marketplace ? `<a class="pill" href="${esc(a.marketplace)}">Marketplace ${ARROW}</a>` : ""}
          ${a.docs.map((d) => `<a class="pill" href="/${a.slug}/${d.file}/">${d.label}</a>`).join("")}
        </div>
      </div>
    </div>
    ${a.video ? `<div class="showcase"><div class="frame">${video(a, "data-autoplay")}</div></div>` : ""}
  </article>`
).join("\n")}
</section>

<section class="block">
  <div class="eyebrow reveal"><b>How we fold</b><span>${KANJI[0]} ${KANJI[1]} ${KANJI[2]}</span></div>
  <div class="principles-x">
    <div class="principle reveal"><span class="num">一</span><h3>One fold at a time</h3><p>Each app solves one problem completely, without menus you'll never open.</p></div>
    <div class="principle reveal" style="--d:.12s"><span class="num">二</span><h3>Nothing leaves</h3><p>Our apps run on Atlassian's platform. No servers of ours, no tracking.</p></div>
    <div class="principle reveal" style="--d:.24s"><span class="num">三</span><h3>A real person</h3><p>Questions go straight to the people who build the apps, in English or French.</p></div>
  </div>
</section>

<section class="closing reveal">
  <p>Say hello</p>
  <a class="big" href="mailto:${EMAIL}">${EMAIL}</a>
</section>
</main>`,
  })
);

// Apps
for (const app of APPS) {
  write(
    `${app.slug}/index.html`,
    page({
      title: `${app.name} — Origami Labs`,
      description: app.tagline,
      path: `/${app.slug}/`,
      body: `<article class="doc">
  <div class="crumbs"><a href="/">Origami Labs</a> / ${esc(app.name)}</div>
  <div class="app-head"><img src="/${app.slug}/icon.svg" alt=""><h1>${esc(app.name)}</h1></div>
  ${docNav(app, "")}
  <p style="font-size:19px">${esc(app.tagline)}</p>
  <p>${esc(app.summary)}</p>
  ${app.video ? `<div class="video-wrap">${video(app, "controls")}</div>` : ""}
  <p>Available for ${esc(app.platform)}${app.marketplace ? ` on the <a href="${esc(app.marketplace)}">Atlassian Marketplace</a>` : ", coming soon to the Atlassian Marketplace"}. Questions: <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
</article>`,
    })
  );

  for (const doc of app.docs) {
    const md = readFileSync(join(ROOT, "content", app.slug, `${doc.file}.md`), "utf8");
    const title = (md.match(/^#\s+(.+)$/m) || [, doc.label])[1];
    write(
      `${app.slug}/${doc.file}/index.html`,
      page({
        title: `${title} | Origami Labs`,
        description: `${doc.label} for ${app.name}, by Origami Labs.`,
        path: `/${app.slug}/${doc.file}/`,
        body: `<article class="doc">
  <div class="crumbs"><a href="/">Origami Labs</a> / <a href="/${app.slug}/">${esc(app.name)}</a> / ${doc.label}</div>
  ${docNav(app, doc.file)}
  ${renderMarkdown(md)}
</article>`,
      })
    );
  }
}

// 404
write(
  "404.html",
  page({
    title: "Page not found — Origami Labs",
    description: "This page does not exist.",
    path: "/404.html",
    body: `<section class="hero"><p class="kanji">四 〇 四</p><h1>This page folded away.</h1><p><a href="/">Back to the home page</a></p></section>`,
  })
);

// Sitemap
const urls = ["/", ...APPS.flatMap((a) => [`/${a.slug}/`, ...a.docs.map((d) => `/${a.slug}/${d.file}/`)])];
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}
</urlset>
`
);
