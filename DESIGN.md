# DESIGN.md — Ganesh Nair Portfolio (Awwwards Kinetic Editorial)

## Direction
Combine Dennis Snellenberg's full-bleed interactive hover-row index, Rauno Freiberg's `Cmd+K` developer command palette and sub-pixel precision, and Lusion's real-time WebGL sculpture. Zero generic AI dark-blue/purple gradients, zero glass-on-everything, zero pill-badge clutter.

## Color System
- **Obsidian Theme (Default):**
  - Canvas: `#0B0B0D`
  - Elevated Surface: `#131317`
  - Structural Hairline: `#24242B`
  - Primary Ink: `#F4F2ED`
  - Secondary Ink: `#9A978F`
- **Editorial Paper Theme (Toggle):**
  - Canvas: `#F4F2ED`
  - Elevated Surface: `#EAE6DD`
  - Structural Hairline: `#D2CEC4`
  - Primary Ink: `#111113`
  - Secondary Ink: `#5A5750`
- **Single Deliberate Accent:** Signal Vermilion (`#FF4D29` on dark / `#D93817` on light), used strictly for primary CTAs, active hover highlights, and active WebGL energy rim.

## Typography
- **Display Sans:** `Syne` (bold geometric headings with tight `-0.03em` tracking)
- **Editorial Contrast Accent:** `Instrument Serif` italic (for subtle human contrast inside display titles)
- **Body:** `Plus Jakarta Sans` (clear, readable prose)
- **Telemetry / Specs:** `IBM Plex Mono` (years, coordinates, repository metadata, keyboard shortcuts)

## Radii & Surfaces
- Surfaces sit flat on `#0B0B0D` / `#F4F2ED` separated by `1px` architectural hairlines (`border-radius: 4px` or `0px` for editorial rows, `8px` for primary action buttons, `12px` for modals).
- Glassmorphism is capped to 1 floating overlay (Command Palette / Nav pill on scroll).

## Motion & 3D
- **WebGL Core:** Sculpted procedural Ferrofluid Sphere / Twisted Toroid with custom GLSL specular matcap/fresnel shader reacting to pointer velocity, scroll progress, and active hovered project index.
- **No endless decorative pulses or emoji.** All motion is tied to user pointer, hover, or scroll.
- **2D / Reduced Motion Fallback:** Instant editorial CSS layout on `<768px` or `prefers-reduced-motion: reduce`, with manual toggle in the top bar and `Cmd+K`.
