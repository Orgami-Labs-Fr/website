# origami-labs.fr

Static site for Origami Labs, served by GitHub Pages at https://origami-labs.fr.

## Layout

- `index.html`: home page
- `<app-slug>/`: one folder per app, with `index.html`, `icon.svg` and one subfolder per document
  (for example `markdown-editor/privacy/index.html` → https://origami-labs.fr/markdown-editor/privacy/)
- `content/<app-slug>/*.md`: the Markdown sources of each app's documents
- `assets/`: shared stylesheet, home page motion (`home.css`, `home.js`), logo and the Geist fonts (SIL OFL)
- `video/<app-slug>/`: source of an app's motion-design promo (`promo.html`) and its renderer (`render.mjs`, needs Playwright and ffmpeg)
- `CNAME`: custom domain for GitHub Pages

## Editing

The HTML is generated and committed, so Pages serves it with no build step.
After changing a Markdown file or the app list in `scripts/build.mjs`:

```sh
npm install
npm run build
```

The whole site exists in English (`/…`) and French (`/fr/…`). The texts of the site are in `T` and those of the
apps in `APPS`, both in `scripts/build.mjs`. The French documents are in `content/<slug>/fr/`, and the legal
notice in `content/legal.md` and `content/fr/legal.md`.

To add an app: add it to `APPS` in `scripts/build.mjs`, add `<slug>/icon.svg` and `<slug>/media/`
(promo video and poster), and put its documents in `content/<slug>/` and `content/<slug>/fr/`.

To re-render the Relance Devis promo, in both languages: `node video/relance-devis/render.mjs`.

To re-render the Confluence promo: `node video/confluence-markdown/render.mjs` (writes
`confluence-markdown/media/promo.mp4` and `poster.jpg`).
