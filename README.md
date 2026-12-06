# Ganesh Nair — The Racing Portfolio

An editorial, driver-profile style portfolio for Ganesh Nair, with a cinematic race photograph, verified project and achievement records, and Ganesh’s own photographs. Built with React 19, TypeScript, Vite, Framer Motion, Lenis, and Tailwind CSS v4.

## Experience

- A full-screen, photo-led racing opening with oversized editorial typography, a restrained lime accent, and minimal navigation.
- Eight featured case files: Ship Court HQ, Signal Atlas, CORTEX Cloud Autopilot, CarbonTerra, VOSTOK, AI SRE, AURA, and CalmQueue.
- A fine scroll-progress indicator leads through project stories, race results, certificates, and a personal editorial chapter.
- An editorial race record, an image-led certificate viewer, a searchable project archive, and a separate development garage.
- An accessible personal-photo reveal that uses Ganesh’s genuine Build With Codex portrait; the missing helmet image remains a clearly labelled placeholder.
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

- `public/images/portrait/ganesh-ieee-trophy.jpg` — shown only as IEEE second-place achievement evidence.
- `public/images/portrait/ganesh-build-codex.jpg` — genuine personal portrait and Build With Codex event photo.
- `public/images/achievements/` — supplied event certificates and participation evidence.
- `public/images/certificates/` — available credential images. The IBM Python Project credential remains text-only and links to its credential record.
- The cinematic racing image is hosted by Unsplash: [race-car photo](https://unsplash.com/photos/race-car-on-track-with-crew-ZBuqZqCxvAY). The site credits the photo in the hero.

The referenced `IMG_1899.jpeg` was not present in the accessible attachment or repository folders. The available genuine Build With Codex photograph is used for Ganesh’s personal portrait. The Bharat Builds Tour participation is included as a text record; its certificate image was not present in the accessible files. The helmet image remains a placeholder until Ganesh supplies it.

## Hosting

The app builds to `dist/`. Firebase Hosting is configured for a single-page application in `firebase.json`; `.firebaserc` still needs the intended Firebase project ID. `vercel.json` is also present for Vercel deployments.
