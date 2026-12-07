# Ganesh Nair — Portfolio

This repository now contains the **Figma Make portfolio** as the sole website implementation.

## Production source
- `index.html`
- `assets/` — Figma Make production bundle, photography, gallery and proof images
- `favicon.png`

The legacy F1/React implementation has been removed from the production repository.

## Local preview
```bash
npm install
npm run build
npm run preview
```

## Cloudflare Workers deployment
Configure the production build:
- Branch: `main`
- Build command: `npm run build`
- Output directory / static assets: `dist`

The build copies the root Figma portfolio into `dist/`. Do not deploy the legacy React app or a previous `figma-site/` subdirectory.
