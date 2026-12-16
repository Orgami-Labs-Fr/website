# origami-labs.fr

Static site for Origami Labs, served by GitHub Pages at https://origami-labs.fr.

## Layout

- `index.html`: home page
- `<app-slug>/`: one folder per app, with `index.html`, `icon.svg` and one subfolder per document
  (for example `markdown-editor/privacy/index.html` → https://origami-labs.fr/markdown-editor/privacy/)
- `content/<app-slug>/*.md`: the Markdown sources of each app's documents
- `assets/`: shared stylesheet and logo
- `CNAME`: custom domain for GitHub Pages

## Editing

The HTML is generated and committed, so Pages serves it with no build step.
After changing a Markdown file or the app list in `scripts/build.mjs`:

```sh
npm install
npm run build
```

To add an app: add it to `APPS` in `scripts/build.mjs`, add `<slug>/icon.svg`, and put its
documents in `content/<slug>/`.
