// Builds the static site from content/ into the repo root (served as is by GitHub Pages).
// Usage: npm install && npm run build
//
// To add an app: add an entry to APPS below, put its icon at <slug>/icon.svg,
// its video at <slug>/media/, and its Markdown documents at content/<slug>/<doc>.md.
// Each document is published at https://origami-labs.fr/<slug>/<doc>/, and its French version,
// content/<slug>/fr/<doc>.md, at https://origami-labs.fr/fr/<slug>/<doc>/.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://origami-labs.fr";
const EMAIL = "support@origami-labs.fr";

const LANGS = ["en", "fr"];
const DOCS = ["support", "privacy", "terms"];

// name, short, platform, store and slug are shared; `en` and `fr` hold what is translated.
const APPS = [
  {
    slug: "confluence-markdown",
    name: "Native Markdown Editor for Confluence",
    short: "Confluence",
    platform: "Confluence Cloud",
    store: "Atlassian Marketplace",
    isNew: true,
    marketplace: null, // store URL, once listed
    video: { src: "media/promo.mp4", poster: "media/poster.jpg" }, // relative to the app folder
    en: {
      tagline: "Edit any Confluence page in Markdown, published as a real page. No macro.",
      summary:
        "Open any page or blog post in Markdown, with a live preview and Mermaid diagrams, and publish it back as a new version of the real page. Layouts, expands and macros are kept, and anyone can still edit the page without the app.",
      tags: ["Confluence Cloud", "Mermaid", "Forge"],
    },
    fr: {
      tagline: "Modifiez vos pages Confluence en Markdown, publiées comme de vraies pages. Sans macro.",
      summary:
        "Ouvrez une page ou un article de blog en Markdown, avec aperçu en direct et diagrammes Mermaid, puis publiez-le comme nouvelle version de la vraie page. Mises en page, blocs dépliables et macros sont conservés, et tout le monde peut encore modifier la page sans l'app.",
      tags: ["Confluence Cloud", "Mermaid", "Forge"],
    },
  },
  {
    slug: "markdown-editor",
    name: "Native Markdown for Jira",
    short: "Jira",
    platform: "Jira Cloud",
    store: "Atlassian Marketplace",
    marketplace: null,
    video: { src: "media/promo.mp4", poster: "media/poster.jpg" },
    en: {
      tagline: "Write and edit Jira descriptions in Markdown, saved as native Jira content.",
      summary:
        "Edit any issue description in plain Markdown with a live preview, and copy issues as clean Markdown for docs, READMEs and AI assistants. Mentions, images and statuses are preserved.",
      tags: ["Jira Cloud", "Free up to 10 users", "Forge"],
    },
    fr: {
      tagline: "Écrivez et modifiez vos descriptions Jira en Markdown, enregistrées comme du contenu Jira natif.",
      summary:
        "Modifiez la description de vos tickets en Markdown, avec un aperçu en direct, et copiez vos tickets en Markdown propre pour vos docs, vos README et vos assistants IA. Mentions, images et statuts sont conservés.",
      tags: ["Jira Cloud", "Gratuit jusqu'à 10 utilisateurs", "Forge"],
    },
  },
  {
    slug: "relance-devis",
    name: "Relance Devis",
    short: "Shopify",
    platform: "Shopify",
    store: "Shopify App Store",
    isNew: true,
    marketplace: null,
    video: { src: "media/promo.mp4", poster: "media/poster.jpg" },
    en: {
      tagline: "Automatic reminders for unpaid Shopify quotes.",
      summary:
        "Follows the draft orders you send as quotes, and reminds customers after 3, 7 and 14 days. Reminders stop as soon as the quote is paid or deleted. You choose the delays and messages, and the app never reads your customers' e-mail addresses.",
      tags: ["Shopify", "Draft orders", "EN / FR"],
    },
    fr: {
      tagline: "Des relances automatiques pour vos devis Shopify non payés.",
      summary:
        "L'app suit les commandes provisoires que vous envoyez comme devis et relance vos clients après 3, 7 et 14 jours. Les relances s'arrêtent dès que le devis est payé ou supprimé. Vous choisissez les délais et les messages, et l'app ne lit jamais l'adresse e-mail de vos clients.",
      tags: ["Shopify", "Commandes provisoires", "EN / FR"],
      video: { src: "media/promo-fr.mp4", poster: "media/poster-fr.jpg" },
    },
  },
];

// Texts of the site itself.
const T = {
  en: {
    overview: "Overview",
    support: "Support",
    privacy: "Privacy",
    terms: "Terms",
    studio: "Studio",
    contact: "Contact",
    allApps: "All apps",
    legal: "Legal notice",
    footer: "Small, polished apps for Atlassian and Shopify, folded with care in France.",
    trademarks: "Not affiliated with Atlassian or Shopify. Jira and Confluence are trademarks of Atlassian. Shopify is a trademark of Shopify Inc.",
    homeTitle: "Origami Labs — small, polished apps for Atlassian and Shopify",
    homeDescription: "Origami Labs is a small studio making focused, carefully crafted apps for Jira, Confluence and Shopify.",
    hero: ["Small tools,", "folded with care."],
    lede: "A small studio making focused apps for Jira, Confluence and Shopify. Each one does a single job, quietly and well, and only uses the data it needs.",
    explore: "Explore the apps",
    contactUs: "Contact us",
    features: [
      ["layers", "Works in place", "Your pages, issues and quotes stay in Atlassian or Shopify. No lock-in."],
      ["cloud", "Atlassian and Shopify", "Apps for Jira, Confluence and Shopify stores."],
      ["lock", "Only what is needed", "Minimal data access, no ads, no tracking."],
      ["chat", "A real person", "Support from the people who build the apps, EN or FR."],
    ],
    apps: "Apps",
    appsHeading: ["One job each.", "For Atlassian and Shopify."],
    appsText: "Write Jira and Confluence content in Markdown, and get unpaid Shopify quotes moving again.",
    isNew: "New",
    discover: "Discover",
    how: "How we fold",
    howHeading: ["Three folds.", "Nothing more."],
    principles: [
      ["One fold at a time", "Each app solves one problem completely, without menus you'll never open."],
      ["Only what it needs", "Each app asks for the least data possible, and its privacy policy says exactly what it uses. No tracking."],
      ["A real person", "Questions go straight to the people who build the apps, in English or French."],
    ],
    hello: "Say hello",
    helloHeading: "A question, an idea, a bug?",
    helloText: "Write to us. We usually answer within two business days.",
    demo: (name) => `${name} demo`,
    availableOn: (platform, store) => `Available for ${platform} on the ${store}`,
    comingSoon: (platform, store) => `Available for ${platform}, coming soon to the ${store}`,
    questions: "Questions:",
    docDescription: (label, name) => `${label} for ${name}, by Origami Labs.`,
    legalDescription: "Legal notice of the website origami-labs.fr.",
  },
  fr: {
    overview: "Présentation",
    support: "Aide",
    privacy: "Confidentialité",
    terms: "Conditions",
    studio: "Studio",
    contact: "Contact",
    allApps: "Toutes les apps",
    legal: "Mentions légales",
    footer: "Des petites apps soignées pour Atlassian et Shopify, pliées avec soin en France.",
    trademarks: "Sans affiliation avec Atlassian ni Shopify. Jira et Confluence sont des marques d'Atlassian. Shopify est une marque de Shopify Inc.",
    homeTitle: "Origami Labs — des petites apps soignées pour Atlassian et Shopify",
    homeDescription: "Origami Labs est un petit studio qui crée des apps simples et soignées pour Jira, Confluence et Shopify.",
    hero: ["De petits outils,", "pliés avec soin."],
    lede: "Un petit studio qui crée des apps pour Jira, Confluence et Shopify. Chacune fait une seule chose, bien et sans bruit, avec le strict minimum de données.",
    explore: "Découvrir les apps",
    contactUs: "Nous écrire",
    features: [
      ["layers", "Rien à déplacer", "Vos pages, tickets et devis restent dans Atlassian ou Shopify."],
      ["cloud", "Atlassian et Shopify", "Des apps pour Jira, Confluence et les boutiques Shopify."],
      ["lock", "Le strict nécessaire", "Un minimum de données, sans publicité ni suivi."],
      ["chat", "Une vraie personne", "Le support, c'est nous, en français ou en anglais."],
    ],
    apps: "Apps",
    appsHeading: ["Une app, une tâche.", "Pour Atlassian et Shopify."],
    appsText: "Écrivez en Markdown dans Jira et Confluence, et relancez vos devis Shopify non payés.",
    isNew: "Nouveau",
    discover: "Découvrir",
    how: "Notre façon de plier",
    howHeading: ["Trois plis.", "Rien de plus."],
    principles: [
      ["Un pli à la fois", "Chaque app règle un seul problème, entièrement, sans menus que vous n'ouvrirez jamais."],
      ["Le strict nécessaire", "Chaque app demande le moins de données possible, et sa politique de confidentialité dit exactement lesquelles. Aucun suivi."],
      ["Une vraie personne", "Vos questions arrivent directement à ceux qui créent les apps, en français ou en anglais."],
    ],
    hello: "Dites bonjour",
    helloHeading: "Une question, une idée, un bug ?",
    helloText: "Écrivez-nous. Nous répondons en général sous deux jours ouvrés.",
    demo: (name) => `Démonstration de ${name}`,
    availableOn: (platform, store) => `Disponible pour ${platform} sur ${store}`,
    comingSoon: (platform, store) => `Pour ${platform}, bientôt disponible sur ${store}`,
    questions: "Questions :",
    docDescription: (label, name) => `${label} : ${name}, par Origami Labs.`,
    legalDescription: "Mentions légales du site origami-labs.fr.",
  },
};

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

// Every page exists in both languages: English at /…, French at /fr/….
const url = (lang, path = "") => `/${lang === "en" ? "" : `${lang}/`}${path}`;
const appUrl = (lang, app, doc = "") => url(lang, `${app.slug}/${doc ? `${doc}/` : ""}`);
const other = (lang) => (lang === "en" ? "fr" : "en");

function header(lang, path) {
  const t = T[lang];
  const to = other(lang);
  return `<header class="site-header"><div class="bar">
  <a class="brand" href="${url(lang)}">${MARK}<span>Origami Labs</span></a>
  <nav class="nav">${APPS.map((a) => `<a href="${appUrl(lang, a)}">${a.short}</a>`).join("")}<a href="${url(lang)}#principles">${t.studio}</a><a class="lang" href="${url(to, path)}" hreflang="${to}" lang="${to}" aria-label="${to === "fr" ? "Français" : "English"}">${to.toUpperCase()}</a><a class="cta" href="mailto:${EMAIL}">${t.contact}</a></nav>
</div></header>`;
}

function footer(lang) {
  const t = T[lang];
  return `<footer class="site-footer"><div class="wrap">
  <div class="card">
    <div><a class="brand" href="${url(lang)}">${MARK}<span>Origami Labs</span></a><p>${t.footer}</p></div>
${APPS.map((a) => `    <div><h4>${a.short}</h4><ul><li><a href="${appUrl(lang, a)}">${t.overview}</a></li>${DOCS.map((d) => `<li><a href="${appUrl(lang, a, d)}">${t[d]}</a></li>`).join("")}</ul></div>`).join("\n")}
    <div><h4>${t.contact}</h4><ul><li><a href="mailto:${EMAIL}">${EMAIL}</a></li><li><a href="${url(lang)}#apps">${t.allApps}</a></li></ul></div>
  </div>
  <div class="legal"><span>© ${new Date().getFullYear()} Origami Labs · <a href="${url(lang, "legal/")}">${t.legal}</a></span><span>${t.trademarks}</span></div>
</div></footer>`;
}

// `path` is the English path without its leading slash, such as "legal/".
function page({ lang, path, title, description, body, home = false }) {
  const canonical = `${SITE}${url(lang, path)}`;
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#04050d">
<link rel="canonical" href="${canonical}">
${LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}${url(l, path)}">`).join("\n")}
<link rel="icon" href="/assets/logo.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/Geist-Variable.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/style.css">
${home ? '<link rel="stylesheet" href="/assets/home.css">\n' : ""}<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:type" content="website">
</head>
<body${home ? ' class="home"' : ""}>
${header(lang, path)}
${home ? body : `<div class="page-glow" aria-hidden="true"></div>\n<main class="wrap narrow">\n${body}\n</main>`}
${footer(lang)}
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

const urls = []; // for the sitemap
function writePage(options) {
  const path = url(options.lang, options.path);
  urls.push(path);
  write(`${path.slice(1)}index.html`, page(options));
}

const btn = (href, label, primary = false) =>
  `<a class="btn${primary ? " primary" : ""}" href="${esc(href)}">${label}<span class="arrow">${ICON.arrow}</span></a>`;
const link = (href, label) => `<a class="btn" href="${esc(href)}">${label}</a>`;

function video(app, lang, attrs) {
  const { src, poster } = app[lang].video || app.video;
  return `<video ${attrs} muted loop playsinline preload="metadata" poster="/${app.slug}/${poster}" aria-label="${esc(T[lang].demo(app.name))}"><source src="/${app.slug}/${src}" type="video/mp4"></video>`;
}

function docNav(app, lang, current) {
  return `<nav class="doc-nav">${["", ...DOCS].map((d) => `<a href="${appUrl(lang, app, d)}"${d === current ? ' aria-current="page"' : ""}>${T[lang][d || "overview"]}</a>`).join("")}</nav>`;
}

function readMarkdown(...path) {
  const md = readFileSync(join(ROOT, "content", ...path), "utf8");
  // Wrap tables so they scroll on small screens. GFM already autolinks URLs and emails.
  const html = marked
    .parse(md)
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, "</table></div>");
  return { title: md.match(/^#\s+(.+)$/m)[1], html };
}

// Home
const words = (text, from = 0) => text.split(" ").map((w, i) => `<span class="word" style="--i:${from + i}">${w}</span>`).join(" ");
function home(lang) {
  const t = T[lang];
  return `<section class="hero">
  <canvas id="dots" aria-hidden="true"></canvas>
  <div class="horizon" aria-hidden="true"></div>
  <div class="rim" aria-hidden="true"></div>
  <canvas id="crane" aria-hidden="true"></canvas>
  <div class="wrap copy">
    <span class="badge">${ICON.sparkle}Origami Labs · 折紙</span>
    <h1>${words(t.hero[0])} ${words(t.hero[1], t.hero[0].split(" ").length)}</h1>
    <p class="lede">${t.lede}</p>
    <div class="actions">${btn("#apps", t.explore, true)}${link(`mailto:${EMAIL}`, t.contactUs)}</div>
  </div>
  <div class="features"><div class="wrap grid">
${t.features.map(([icon, title, text], i) => `    <div class="feature" style="--i:${i}"><span class="ico">${ICON[icon]}</span><div><b>${title}</b><span>${text}</span></div></div>`).join("\n")}
  </div></div>
</section>

<main class="wrap">
<section id="apps" class="section">
  <div class="section-head reveal">
    <span class="badge">${ICON.sparkle}${t.apps}</span>
    <h2>${t.appsHeading[0]} <span class="muted">${t.appsHeading[1]}</span></h2>
    <p>${t.appsText}</p>
  </div>
  <div class="apps">
${APPS.map(
  (a, i) => `    <article class="app-card glass reveal" style="--d:${i * 0.08}s">
      <div class="info">
        <div class="tag">${a.isNew ? `<span class="new">${t.isNew}</span>` : ""}${a[lang].tags.map((x) => `<span>${esc(x)}</span>`).join("")}</div>
        <h3><img src="/${a.slug}/icon.svg" alt=""><a href="${appUrl(lang, a)}">${esc(a.name)}</a></h3>
        <p>${esc(a[lang].summary)}</p>
        <div class="links">${btn(appUrl(lang, a), t.discover, true)}${a.marketplace ? link(a.marketplace, a.store) : ""}${DOCS.map((d) => link(appUrl(lang, a, d), t[d])).join("")}</div>
      </div>
      <div class="media"><div class="frame">${video(a, lang, "data-autoplay")}</div></div>
    </article>`
).join("\n")}
  </div>
</section>

<section id="principles" class="section">
  <div class="section-head center reveal">
    <span class="badge">${ICON.sparkle}${t.how}</span>
    <h2>${t.howHeading[0]} <span class="muted">${t.howHeading[1]}</span></h2>
  </div>
  <div class="principles">
${t.principles.map(([title, text], i) => `    <div class="principle glass reveal"${i ? ` style="--d:${["", ".08s", ".16s"][i]}"` : ""}><span class="kanji" aria-hidden="true">${"一二三"[i]}</span><span class="num">0${i + 1}</span><h3>${title}</h3><p>${text}</p></div>`).join("\n")}
  </div>
</section>

<section class="section">
  <div class="cta-card reveal">
    <div>
      <span class="badge">${ICON.chat}${t.hello}</span>
      <h2>${t.helloHeading}</h2>
      <p>${t.helloText}</p>
    </div>
    ${btn(`mailto:${EMAIL}`, EMAIL, true)}
  </div>
</section>
</main>`;
}

for (const lang of LANGS) {
  const t = T[lang];
  const root = `<a href="${url(lang)}">Origami Labs</a>`;
  writePage({ lang, path: "", home: true, title: t.homeTitle, description: t.homeDescription, body: home(lang) });

  for (const app of APPS) {
    const store = app.marketplace ? `<a href="${esc(app.marketplace)}">${app.store}</a>` : app.store;
    const availability = (app.marketplace ? t.availableOn : t.comingSoon)(esc(app.platform), store);
    writePage({
      lang,
      path: `${app.slug}/`,
      title: `${app.name} — Origami Labs`,
      description: app[lang].tagline,
      body: `<article class="doc">
  <div class="crumbs">${root} / ${esc(app.name)}</div>
  <div class="app-head"><img src="/${app.slug}/icon.svg" alt=""><h1>${esc(app.name)}</h1></div>
  ${docNav(app, lang, "")}
  <p class="lead">${esc(app[lang].tagline)}</p>
  <p>${esc(app[lang].summary)}</p>
  <div class="video-wrap">${video(app, lang, "controls")}</div>
  <p>${availability}. ${t.questions} <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
</article>`,
    });

    for (const doc of DOCS) {
      const { title, html } = readMarkdown(app.slug, ...(lang === "en" ? [] : [lang]), `${doc}.md`);
      writePage({
        lang,
        path: `${app.slug}/${doc}/`,
        title: `${title} | Origami Labs`,
        description: t.docDescription(t[doc], app.name),
        body: `<article class="doc">
  <div class="crumbs">${root} / <a href="${appUrl(lang, app)}">${esc(app.name)}</a> / ${t[doc]}</div>
  ${docNav(app, lang, doc)}
  ${html}
</article>`,
      });
    }
  }

  writePage({
    lang,
    path: "legal/",
    title: `${t.legal} | Origami Labs`,
    description: t.legalDescription,
    body: `<article class="doc">
  <div class="crumbs">${root} / ${t.legal}</div>
  ${readMarkdown(...(lang === "en" ? [] : [lang]), "legal.md").html}
</article>`,
  });
}

// 404: one file for the whole site, so in both languages
write(
  "404.html",
  page({
    lang: "en",
    path: "",
    title: "Page not found — Origami Labs",
    description: "This page does not exist.",
    body: `<article class="doc" style="text-align:center;padding-top:200px"><span class="badge">${ICON.sparkle}404</span><h1 style="margin-top:20px">This page folded away.</h1><p><a href="/">Back to the home page</a></p><p lang="fr">Cette page n'existe pas. <a href="/fr/">Retour à l'accueil</a></p></article>`,
  })
);

// Sitemap
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}
</urlset>
`
);
