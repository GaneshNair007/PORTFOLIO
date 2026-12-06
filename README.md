# Ganesh Nair — portfolio

A personal portfolio for selected software projects, experiments, and notes. The visual direction pairs an editorial paper-and-forest palette with a playful, animated 3D form and a searchable project archive.

## The experience

- An oversized introduction with a lightweight 3D scene and a reduced-motion-friendly 2D version.
- Four selected projects presented as illustrated, interactive story cards.
- A complete searchable archive of all 25 projects, with category filters.
- About, toolkit, contact, and résumé views, designed for desktop and mobile.
- Keyboard-accessible navigation, project details, and reduced-motion support.

The art direction takes cues from the spatial play of [Bruno Simon’s portfolio](https://bruno-simon.com/) and the scroll-led world building of [Aimee Xu’s Papercraft World](https://aimees-papercraft-world.com/). It uses those ideas as inspiration rather than copying either site.

## Built with

React, TypeScript, Vite, React Three Fiber, Three.js, Framer Motion, Tailwind CSS, and Lucide.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with:

```sh
npm run build
npm run preview
```

## Hosting

The repository includes Firebase Hosting configuration for the Vite `dist` output. Before deploying, replace the placeholder project ID in `.firebaserc` with the Firebase project you want to use, then run the Firebase deploy command from an authenticated environment.
