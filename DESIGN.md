# Design specification

## Reference review

The visual review covered Lando Norris’s home page, its On Track and Off Track pages, scrolling compositions, and mobile navigation. Mohit Sharma’s running-course portfolio was reviewed at desktop and mobile widths, including its start prompt, scroll progression, course map, stage HUD, and finish scene.

### Primary reference: Lando Norris

- The home page opens on a warm, nearly white canvas with fine topographic contour lines, a large centered portrait, compact identity marks, a bright lime action, and minimal navigation.
- The On Track experience shifts to a nearly black surface with oversized cropped uppercase type, a large helmet image, small data labels, and editorial result blocks.
- Off Track uses a lighter canvas, very large editorial type, generous spacing, and full-bleed lifestyle imagery.
- Across pages, typography and photography carry the composition. Motion supports image reveals, scroll transitions, and emphasis; decorative effects stay limited.
- The mobile menu becomes a dark olive full-screen panel with large, simple links.

### Secondary reference: Mohit Sharma

- The site organizes the story as a course rather than a list of page sections.
- Scroll moves the camera through named stages while a narrow progress indicator and compact route data establish position.
- A course map lets visitors jump to chapters, and the final scene provides a clear sense of arrival.
- Its course logic informs the portfolio’s circuit progression; Lando’s restrained editorial visual language remains the primary style reference.

## Ganesh Nair portfolio system

The result uses original page structure, color values, photographs, and code. It borrows the references’ composition principles without using Lando Norris branding or imagery.

### Color tokens

| Token | Value | Use |
| --- | --- | --- |
| Paper | `#F1EFE4` | Main canvas and editorial sections |
| Olive | `#29352C` | Personal chapter and navigation menu |
| Deep olive | `#202A23` | Dark transitions and route scene |
| Lime | `#C3D94B` | Small active details and key actions |
| Ink | `#1E2921` | Main text on paper |
| Muted ink | `#62685F` | Supporting copy |
| Hairline | `#C9C5B6` | Quiet structural rules |

### Type

- **Barlow Condensed**: large uppercase chapter and project titles.
- **Instrument Serif Italic**: short editorial emphasis, not full paragraphs.
- **DM Sans**: readable body copy.
- **IBM Plex Mono**: section labels, project status, dates, and compact metadata.

### Composition

1. **Starting grid:** portrait-led hero, oversized title, topographic texture, and a small three-chapter index.
2. **Circuit:** scroll-driven track and formula-car silhouette, then eight asymmetrical project case files. Since the linked project repositories supplied no usable screenshots, these are typographic editorial covers rather than fabricated product interfaces.
3. **Race record:** one large genuine award portrait, followed by a clear results ledger that distinguishes wins, ranked placements, selections, completion, and participation.
4. **Garage and learning log:** in-development work is separated from completed demos. Credentials retain their actual images and verification links where supplied.
5. **Off track:** genuine event photographs and personal context. The helmet-to-face lens remains interactive, but both layers are labelled placeholders until matching photographs exist.
6. **Finish line:** large Ganesh Nair wordmark, degree and institution, and direct contact links.

### Motion and access

- On desktop, scrolling advances the car along a spline and moves the camera; the course supports reverse scrolling.
- A manual 2D route is available. It is selected by default on mobile or when reduced motion is requested.
- Calm motion and theme controls remain available in navigation.
- Project evidence, certificates, and menus have buttons or links with accessible labels; images use descriptive alternative text.
- `prefers-reduced-motion` disables smooth scrolling and shortens CSS transitions. Touch devices do not receive the custom cursor.

### Asset rules

- Use only Ganesh’s repository photographs and the original certificate images currently available.
- Do not invent project screenshots or replace certificates with regenerated artwork.
- Add the Bharat Builds Tour certificate only from its original image file; the participation record may remain text-only until then.
- Add the helmet reveal photographs only as a matched pair with the same framing.
