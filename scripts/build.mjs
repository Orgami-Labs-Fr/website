// Builds the static site from content/ into the repo root (served as is by GitHub Pages).
// Usage: npm install && npm run build
//
// To add an app: add an entry to APPS below, put its icon at <slug>/icon.svg,
// its video at <slug>/media/, and its Markdown documents at content/<slug>/<doc>.md.
// Each document is published at https://origami-labs.fr/<slug>/<doc>/.
// An app with a `fr` entry also gets French pages at /<slug>/fr/, from content/<slug>/fr/.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://origami-labs.fr";
const EMAIL = "support@origami-labs.fr";

const DOCS = [
  { file: "support", label: "Support" },
  { file: "privacy", label: "Privacy" },
  { file: "terms", label: "Terms" },
];

// Labels of the pages that exist in several languages.
const LABELS = {
  en: { overview: "Overview", support: "Support", privacy: "Privacy", terms: "Terms", other: "Français" },
  fr: { overview: "Présentation", support: "Aide", privacy: "Confidentialité", terms: "Conditions", other: "English" },
};

const APPS = [
  {
    slug: "confluence-markdown",
    name: "Native Markdown Editor for Confluence",
    short: "Confluence",
    platform: "Confluence Cloud",
    isNew: true,
    tagline: "Edit any Confluence page in Markdown, published as a real page. No macro.",
    summary:
      "Open any page or blog post in Markdown, with a live preview and Mermaid diagrams, and publish it back as a new version of the real page. Layouts, expands and macros are kept, and anyone can still edit the page without the app.",
    tags: ["Confluence Cloud", "Mermaid", "Forge"],
    store: "Atlassian Marketplace",
    marketplace: null, // store URL, once listed
    video: { src: "media/promo.mp4", poster: "media/poster.jpg" }, // relative to the app folder
    docs: DOCS,
  },
  {
    slug: "markdown-editor",
    name: "Native Markdown for Jira",
    short: "Jira",
    platform: "Jira Cloud",
    tagline: "Write and edit Jira descriptions in Markdown, saved as native Jira content.",
    summary:
      "Edit any issue description in plain Markdown with a live preview, and copy issues as clean Markdown for docs, READMEs and AI assistants. Mentions, images and statuses are preserved.",
    tags: ["Jira Cloud", "Free up to 10 users", "Forge"],
    store: "Atlassian Marketplace",
    marketplace: null,
    video: { src: "media/promo.mp4", poster: "media/poster.jpg" },
    docs: DOCS,
  },
  {
    slug: "relance-devis",
    name: "Relance Devis",
    short: "Shopify",
    platform: "Shopify",
    isNew: true,
    tagline: "Automatic reminders for your unpaid Shopify quotes.",
    summary:
      "Send a draft order as usual: Relance Devis reminds your customer after 3, 7 and 14 days, and stops as soon as the quote is paid or deleted. Choose the delays and write your own messages.",
    tags: ["Shopify", "Draft orders", "EN / FR"],
    store: "Shopify App Store",
    marketplace: null,
    image: { src: "media/timeline.svg", alt: "A quote is sent, reminders follow after 3 and 7 days, then stop once it is paid" },
    docs: DOCS,
    fr: {
      tagline: "Des relances automatiques pour vos devis Shopify non payés.",
      summary:
        "Envoyez une commande provisoire comme d'habitude : Relance Devis relance votre client après 3, 7 et 14 jours, et s'arrête dès que le devis est payé ou supprimé. Choisissez les délais et écrivez vos propres messages.",
      availability: "Bientôt sur le Shopify App Store.",
    },
  },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const MARK = `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="seal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7C9BFF"/><stop offset="1" stop-color="#5B3CFF"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="#0b0e24"/><path d="M12 12h40v40z" fill="#EEF1FF"/><path d="M12 12l40 40H12z" fill="#EEF1FF" opacity=".5"/><circle cx="42" cy="22" r="6" fill="url(#seal)"/></svg>`;
const ICON = {
  arrow: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  sparkle: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5l1.5 4.9 4.9 1.6-4.9 1.5L8 14.5l-1.5-5L1.6 8l4.9-1.6zM13 1l.5 1.5L15 3l-1.5.5L13 5l-.5-1.5L11 3l1.5-.5z" fill="currentColor"/></svg>`,
  layers: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2l6 3-6 3-6-3zM2 8l6 3 6-3M2 11l6 3 6-3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`,
  cloud: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 12.5h7a3 3 0 0 0 .4-6 4 4 0 0 0-7.7 1A2.5 2.5 0 0 0 4.5 12.5z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`,
  lock: `<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`,
  chat: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 3.5h11v7h-6l-3 2.5v-2.5h-2z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`,
};

function header() {
  return `<header class="site-header"><div class="bar">
  <a class="brand" href="/">${MARK}<span>Origami Labs</span></a>
  <nav class="nav">${APPS.map((a) => `<a href="/${a.slug}/">${a.short}</a>`).join("")}<a href="/#principles">Studio</a><a class="cta" href="mailto:${EMAIL}">Contact</a></nav>
</div></header>`;
}

function footer() {
  return `<footer class="site-footer"><div class="wrap">
  <div class="card">
    <div><a class="brand" href="/">${MARK}<span>Origami Labs</span></a><p>Small, polished apps for Atlassian and Shopify, folded with care in France.</p></div>
${APPS.map((a) => `    <div><h4>${a.short}</h4><ul><li><a href="/${a.slug}/">Overview</a></li>${a.docs.map((d) => `<li><a href="/${a.slug}/${d.file}/">${d.label}</a></li>`).join("")}</ul></div>`).join("\n")}
    <div><h4>Contact</h4><ul><li><a href="mailto:${EMAIL}">${EMAIL}</a></li><li><a href="/#apps">All apps</a></li></ul></div>
  </div>
  <div class="legal"><span>© ${new Date().getFullYear()} Origami Labs</span><span>Not affiliated with Atlassian or Shopify. Jira and Confluence are trademarks of Atlassian. Shopify is a trademark of Shopify Inc.</span></div>
</div></footer>`;
}

function page({ title, description, path, body, home = false, lang = "en", translations = [] }) {
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#04050d">
<link rel="canonical" href="${SITE}${path}">
${translations.map((t) => `<link rel="alternate" hreflang="${t.lang}" href="${SITE}${t.path}">\n`).join("")}<link rel="icon" href="/assets/logo.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/Geist-Variable.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/style.css">
${home ? '<link rel="stylesheet" href="/assets/home.css">\n' : ""}<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:type" content="website">
</head>
<body${home ? ' class="home"' : ""}>
${header()}
${home ? body : `<div class="page-glow" aria-hidden="true"></div>\n<main class="wrap narrow">\n${body}\n</main>`}
${footer()}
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

const btn = (href, label, primary = false) =>
  `<a class="btn${primary ? " primary" : ""}" href="${esc(href)}">${label}<span class="arrow">${ICON.arrow}</span></a>`;
const link = (href, label) => `<a class="btn" href="${esc(href)}">${label}</a>`;

function video(app, attrs) {
  if (!app.video) return "";
  return `<video ${attrs} muted loop playsinline preload="metadata" poster="/${app.slug}/${app.video.poster}" aria-label="${esc(app.name)} demo"><source src="/${app.slug}/${app.video.src}" type="video/mp4"></video>`;
}

const appPath = (app, lang, doc = "") => `/${app.slug}/${lang === "fr" ? "fr/" : ""}${doc ? `${doc}/` : ""}`;
const translations = (app, doc) => (app.fr ? ["en", "fr"].map((lang) => ({ lang, path: appPath(app, lang, doc) })) : []);

// Still picture, for apps without a video.
function image(app) {
  return `<img class="shot" src="/${app.slug}/${app.image.src}" alt="${esc(app.image.alt)}" width="960" height="540" loading="lazy">`;
}

function docNav(app, current, lang) {
  const labels = LABELS[lang];
  const items = ["", ...app.docs.map((d) => d.file)].map((key) => ({ key, href: appPath(app, lang, key), label: labels[key || "overview"] }));
  const other = lang === "fr" ? "en" : "fr";
  return `<nav class="doc-nav">${items.map((i) => `<a href="${i.href}"${i.key === current ? ' aria-current="page"' : ""}>${i.label}</a>`).join("")}${app.fr ? `<a href="${appPath(app, other, current)}" hreflang="${other}" lang="${other}">${labels.other}</a>` : ""}</nav>`;
}

function renderMarkdown(md) {
  // Wrap tables so they scroll on small screens. GFM already autolinks URLs and emails.
  return marked
    .parse(md)
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, "</table></div>");
}

// Home
const words = (text, from = 0) => text.split(" ").map((w, i) => `<span class="word" style="--i:${from + i}">${w}</span>`).join(" ");
const FEATURES = [
  { icon: "layers", title: "Native content", text: "Your real Jira, Confluence and Shopify content. No lock-in." },
  { icon: "cloud", title: "Right where you work", text: "Inside Atlassian and the Shopify admin, not in one more tab." },
  { icon: "lock", title: "As little data as possible", text: "No ads, no tracking. Each app says exactly what it keeps." },
  { icon: "chat", title: "A real person", text: "Support from the people who build the apps, EN or FR." },
];
write(
  "index.html",
  page({
    home: true,
    title: "Origami Labs — small, polished apps for Atlassian and Shopify",
    description: "Origami Labs is a small studio making focused, carefully crafted apps for Jira, Confluence and Shopify.",
    path: "/",
    body: `<section class="hero">
  <canvas id="dots" aria-hidden="true"></canvas>
  <div class="horizon" aria-hidden="true"></div>
  <div class="rim" aria-hidden="true"></div>
  <canvas id="crane" aria-hidden="true"></canvas>
  <div class="wrap copy">
    <span class="badge">${ICON.sparkle}Origami Labs · 折紙</span>
    <h1>${words("Small tools,")} ${words("folded with care.", 2)}</h1>
    <p class="lede">A small studio making focused apps for Jira, Confluence and Shopify. Each one does a single job, quietly and well, and keeps your data where it belongs.</p>
    <div class="actions">${btn("#apps", "Explore the apps", true)}${link(`mailto:${EMAIL}`, "Contact us")}</div>
  </div>
  <div class="features"><div class="wrap grid">
${FEATURES.map((f, i) => `    <div class="feature" style="--i:${i}"><span class="ico">${ICON[f.icon]}</span><div><b>${f.title}</b><span>${f.text}</span></div></div>`).join("\n")}
  </div></div>
</section>

<main class="wrap">
<section id="apps" class="section">
  <div class="section-head reveal">
    <span class="badge">${ICON.sparkle}Apps</span>
    <h2>One job each. <span class="muted">For Atlassian and Shopify.</span></h2>
    <p>Markdown for Jira and Confluence, and reminders for the quotes your Shopify store sends.</p>
  </div>
  <div class="apps">
${APPS.map(
  (a, i) => `    <article class="app-card glass reveal" style="--d:${i * 0.08}s">
      <div class="info">
        <div class="tag">${a.isNew ? '<span class="new">New</span>' : ""}${a.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        <h3><img src="/${a.slug}/icon.svg" alt=""><a href="/${a.slug}/">${esc(a.name)}</a></h3>
        <p>${esc(a.summary)}</p>
        <div class="links">${btn(`/${a.slug}/`, "Discover", true)}${a.marketplace ? link(a.marketplace, "Marketplace") : ""}${a.docs.map((d) => link(`/${a.slug}/${d.file}/`, d.label)).join("")}</div>
      </div>
      ${a.video ? `<div class="media"><div class="frame">${video(a, "data-autoplay")}</div></div>` : a.image ? `<div class="media"><div class="frame">${image(a)}</div></div>` : ""}
    </article>`
).join("\n")}
  </div>
</section>

<section id="principles" class="section">
  <div class="section-head center reveal">
    <span class="badge">${ICON.sparkle}How we fold</span>
    <h2>Three folds. <span class="muted">Nothing more.</span></h2>
  </div>
  <div class="principles">
    <div class="principle glass reveal"><span class="kanji" aria-hidden="true">一</span><span class="num">01</span><h3>One fold at a time</h3><p>Each app solves one problem completely, without menus you'll never open.</p></div>
    <div class="principle glass reveal" style="--d:.08s"><span class="kanji" aria-hidden="true">二</span><span class="num">02</span><h3>Only what it needs</h3><p>Our Atlassian apps store nothing on our side. Our Shopify app keeps quote numbers, amounts and dates, never your customers' names or e-mails.</p></div>
    <div class="principle glass reveal" style="--d:.16s"><span class="kanji" aria-hidden="true">三</span><span class="num">03</span><h3>A real person</h3><p>Questions go straight to the people who build the apps, in English or French.</p></div>
  </div>
</section>

<section class="section">
  <div class="cta-card reveal">
    <div>
      <span class="badge">${ICON.chat}Say hello</span>
      <h2>A question, an idea, a bug?</h2>
      <p>Write to us. We usually answer within two business days.</p>
    </div>
    ${btn(`mailto:${EMAIL}`, EMAIL, true)}
  </div>
</section>
</main>`,
  })
);

// Apps
for (const app of APPS) {
  for (const lang of app.fr ? ["en", "fr"] : ["en"]) {
    const { tagline, summary } = lang === "fr" ? app.fr : app;
    const labels = LABELS[lang];
    const home = appPath(app, lang);
    const availability =
      lang === "fr"
        ? `${esc(app.fr.availability)} Une question ? <a href="mailto:${EMAIL}">${EMAIL}</a>.`
        : `Available for ${esc(app.platform)}${app.marketplace ? ` on the <a href="${esc(app.marketplace)}">${esc(app.store)}</a>` : `, coming soon to the ${esc(app.store)}`}. Questions: <a href="mailto:${EMAIL}">${EMAIL}</a>.`;
    write(
      `${home.slice(1)}index.html`,
      page({
        title: `${app.name} — Origami Labs`,
        description: tagline,
        path: home,
        lang,
        translations: translations(app, ""),
        body: `<article class="doc">
  <div class="crumbs"><a href="/">Origami Labs</a> / ${esc(app.name)}</div>
  <div class="app-head"><img src="/${app.slug}/icon.svg" alt=""><h1>${esc(app.name)}</h1></div>
  ${docNav(app, "", lang)}
  <p class="lead">${esc(tagline)}</p>
  <p>${esc(summary)}</p>
  ${app.video ? `<div class="video-wrap">${video(app, "controls")}</div>` : app.image && lang === "en" ? `<div class="video-wrap">${image(app)}</div>` : ""}
  <p>${availability}</p>
</article>`,
      })
    );

    for (const doc of app.docs) {
      const md = readFileSync(join(ROOT, "content", app.slug, lang === "fr" ? "fr" : "", `${doc.file}.md`), "utf8");
      const label = labels[doc.file];
      const title = (md.match(/^#\s+(.+)$/m) || [, label])[1];
      const path = appPath(app, lang, doc.file);
      write(
        `${path.slice(1)}index.html`,
        page({
          title: `${title} | Origami Labs`,
          description: lang === "fr" ? `${label} : ${app.name}, par Origami Labs.` : `${label} for ${app.name}, by Origami Labs.`,
          path,
          lang,
          translations: translations(app, doc.file),
          body: `<article class="doc">
  <div class="crumbs"><a href="/">Origami Labs</a> / <a href="${home}">${esc(app.name)}</a> / ${label}</div>
  ${docNav(app, doc.file, lang)}
  ${renderMarkdown(md)}
</article>`,
        })
      );
    }
  }
}

// 404
write(
  "404.html",
  page({
    title: "Page not found — Origami Labs",
    description: "This page does not exist.",
    path: "/404.html",
    body: `<article class="doc" style="text-align:center;padding-top:200px"><span class="badge">${ICON.sparkle}404</span><h1 style="margin-top:20px">This page folded away.</h1><p><a href="/">Back to the home page</a></p></article>`,
  })
);

// Sitemap
const urls = [
  "/",
  ...APPS.flatMap((a) => (a.fr ? ["en", "fr"] : ["en"]).flatMap((lang) => ["", ...a.docs.map((d) => d.file)].map((doc) => appPath(a, lang, doc)))),
];
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}
</urlset>
`
);
