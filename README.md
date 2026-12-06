# Ganesh Nair — Building What’s Next

An editorial portfolio shaped around a scroll-driven racing circuit, real project records, and Ganesh’s own photographs. Built with React 19, TypeScript, Vite, React Three Fiber, Three.js, Framer Motion, Lenis, and Tailwind CSS v4.

## Experience

- A full-screen starting grid with topographic linework, a real portrait, restrained navigation, and a scroll-linked 3D circuit on desktop.
- Eight featured case files: Ship Court HQ, Signal Atlas, CORTEX Cloud Autopilot, CarbonTerra, VOSTOK, AI SRE, AURA, and CalmQueue.
- The car follows a Catmull–Rom spline in both scroll directions. A 2D route remains available for touch devices, reduced-motion preferences, and manual switching.
- An editorial race record, an image-led certificate viewer, a searchable project archive, and a separate development garage.
- An accessible helmet reveal interaction with clearly labelled image slots until the matching photo pair is supplied.
- A final identity screen with direct LinkedIn, GitHub, email, and résumé access.

Project covers are typographic editorial panels because the linked project repositories did not provide usable product screenshots. They show verified project names and details; they do not imitate application screens. Add genuine screenshots in a future update when available.

## Local development

```bash
npm ci
npm run dev
```

## Build

```bash
npm run build
```

## Media

- `public/images/portrait/ganesh-ieee-trophy.jpg` — award portrait.
- `public/images/portrait/ganesh-build-codex.jpg` — Build With Codex event portrait.
- `public/images/achievements/` — supplied event certificates and participation evidence.
- `public/images/certificates/` — available credential images. The IBM Python Project credential remains text-only and links to its credential record.

The Bharat Builds Tour participation is included as a text record; its certificate image was not present in the accessible attachment or repository files during this update. The helmet reveal needs two matching portraits before it can show a photographic reveal.

## Hosting

The app builds to `dist/`. Firebase Hosting is configured for a single-page application in `firebase.json`; `.firebaserc` still needs the intended Firebase project ID. `vercel.json` is also present for Vercel deployments.
