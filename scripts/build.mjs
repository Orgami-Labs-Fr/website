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
    name: "Markdown Editor for Jira",
    platform: "Jira Cloud",
    tagline: "Write and edit Jira descriptions in Markdown, saved as native Jira content.",
    summary:
      "Edit any issue description in plain Markdown with a live preview, and copy issues as clean Markdown for docs, READMEs and AI assistants. Mentions, images and statuses are preserved.",
    marketplace: null, // Atlassian Marketplace URL, once listed
    docs: [
      { file: "support", label: "Support" },
      { file: "privacy", label: "Privacy" },
      { file: "terms", label: "Terms" },
    ],
  },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const MARK = `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 8h48v48z" fill="currentColor"/><path d="M8 8l48 48H8z" fill="currentColor" opacity=".55"/><circle cx="44" cy="20" r="7" fill="var(--seal)"/></svg>`;

function page({ title, description, path, body }) {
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
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:type" content="website">
</head>
<body>
<header class="site-header"><div class="wrap">
  <a class="brand" href="/">${MARK}<span>Origami Labs</span></a>
  <nav class="nav"><a href="/#apps">Apps</a><a class="hide-sm" href="mailto:${EMAIL}">Contact</a></nav>
</div></header>
<main class="wrap">
${body}
</main>
<footer class="site-footer"><div class="wrap">
  <span>© ${new Date().getFullYear()} Origami Labs</span>
  <a href="mailto:${EMAIL}">${EMAIL}</a>
</div></footer>
</body>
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
write(
  "index.html",
  page({
    title: "Origami Labs — small, polished tools for the Atlassian cloud",
    description: "Origami Labs is a small studio making focused, carefully crafted apps for Jira and the Atlassian Marketplace.",
    path: "/",
    body: `<section class="hero">
  <p class="kanji" lang="ja">折 紙</p>
  <h1>Small tools,<br>folded with care.</h1>
  <p>Origami Labs is a small studio making focused apps for the Atlassian cloud. Each one does a single job, quietly and well, and keeps your data where it belongs.</p>
</section>

<section id="apps">
  <h2 class="section-title">Apps</h2>
  <ul class="apps">
${APPS.map(
  (a) => `    <li class="app">
      <img src="/${a.slug}/icon.svg" alt="">
      <div>
        <h3><a href="/${a.slug}/" style="text-decoration:none">${esc(a.name)}</a></h3>
        <p>${esc(a.tagline)}</p>
        <div class="links">${appLinks(a)}</div>
      </div>
    </li>`
).join("\n")}
  </ul>
</section>

<section class="principles">
  <div><h4><span>一</span>One fold at a time</h4><p>Each app solves one problem completely, without menus you'll never open.</p></div>
  <div><h4><span>二</span>Nothing leaves</h4><p>Our apps run on Atlassian's platform. No servers of ours, no tracking.</p></div>
  <div><h4><span>三</span>A real person</h4><p>Questions go straight to the people who build the apps, in English or French.</p></div>
</section>`,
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
