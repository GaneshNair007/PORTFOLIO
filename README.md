# Ganesh Nair — Portfolio

The production website is the Figma-built static site stored in **`figma-site/`**.

## Source of truth

- Edit the website in `figma-site/`.
- Production build copies `figma-site/` into `dist/`.
- Cloudflare Workers should publish the `dist/` directory.
- The legacy React/F1 experiment under `src/` is not part of the production build.

## Local preview

```bash
npm install
npm run build
npm run preview
```

The build intentionally does not compile the legacy application in `src/`. It publishes the static Figma export so the deployed website matches the current Figma-built version.

## Deployment

Configure the Cloudflare Workers build to use:

- Build command: `npm run build`
- Build output / assets directory: `dist`
- Production branch: `main`

After deployment, verify the live page and its asset URLs. If the Cloudflare build fails, inspect the Workers Builds log for the exact failing step before changing the build command.
