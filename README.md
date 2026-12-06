# Ganesh Nair — 3D Interactive Developer Portfolio

An Awwwards-inspired, performance-first **3D Interactive Portfolio** built with **React 19, TypeScript, Vite, React Three Fiber, Custom GLSL Shaders, Lenis, Framer Motion, and Tailwind CSS v4**, following the **“Flashy Entry, Fast Access”** architecture.

## Highlights

- **Custom GLSL Kinetic Core (`Scene3D`)**: Iridescent procedural TorusKnot + Geodesic Cage + Orbital Telemetry Rings + 340 GPU Sparkles responding smoothly to pointer parallax and scroll progress.
- **Adaptive 2D / Reduced-Motion Fallback**: Automatically activates clean 2D aurora mode on mobile (`< 768px`) or `prefers-reduced-motion: reduce`, with an instant **View 2D / Enable 3D** toggle in the persistent top navbar and a bottom-right **Shader Palette / X-Ray / Calm** HUD dock.
- **All 25 Public Repositories**: Showcases 12 flagship case studies with 3D-tilt specular cards (`Jarvis`, `switch-AI`, `CORTEX Cloud Autopilot`, `NAYAN`, `AgriKavach`, `VOSTOK`, `AURA`, `CalmQueue`, `Carbonerra`, `QuantumRescue`, `Voxbento`, `H₂S Monitor`) plus a searchable, category-filterable archive of all 25 projects.
- **Accessible Resume Modal**: Instant structured engineering CV with Print / Save to PDF support.
- **Photo Drop-In Slots**: Drop personal/hackathon images into `public/photos/hackathon.jpg` or `public/photos/workspace.jpg` (or `public/photos/portrait.jpg`) to populate the gallery automatically.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Firebase / Vercel Deployment

```bash
npm run build
```

- **Firebase Hosting**: Update `.firebaserc` with your Firebase project ID, then run `firebase deploy --only hosting`.
- **Vercel**: Connect the repository; `vercel.json` is preconfigured for SPA routing.
