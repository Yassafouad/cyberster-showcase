# Cyberster — Electric Roadster Showcase

A premium, photography-led brand page for the MG Cyberster electric roadster, built with React 19, TypeScript and Vite.

Earlier versions used a procedurally modelled 3D car, which looked like a toy. This version uses **real photographs of the production car** instead, with an automotive-brand layout: full-bleed hero, design story, performance figures per model, a colour selector that switches between real photos, interior gallery, model comparison, specification drawer and a test-drive request form.

This is an independent showcase. It is not affiliated with, or endorsed by, MG Motor.

## Run locally

```bash
npm install
npm run dev -- --port 5188
```

Then open `http://localhost:5188/`.

Production build and preview:

```bash
npm run build
npm run preview
```

## What is on the page

- **Hero** — studio photograph of a red Cyberster, headline and key figures.
- **Design** — scissor doors, electric soft top, tail and headlights.
- **Performance** — switch between Trophy and GT to see power, torque, 0–100 km/h and WLTP range.
- **Colours** — four paint colours, each shown on a real photograph of the car.
- **Interior** — cockpit, steering wheel and seats.
- **Models** — Trophy and GT cards with indicative prices.
- **Specifications drawer** and a **test-drive form** (local demonstration only; nothing is sent or stored).
- Photo credits and licences are listed in the page footer as well as below.

## Verified content

Figures were checked against published MG Cyberster material:

- Trophy RWD: 250 kW / 340 PS, 475 Nm, 507 km WLTP, 5.0 s, 195 km/h, 1,885 kg, 19-inch Lightning wheels.
- GT AWD: 375 kW / 510 PS, 725 Nm, 443 km WLTP, 3.2 s, 200 km/h, 1,985 kg, 20-inch Jetstream wheels.
- 77 kWh nominal / 74.4 kWh usable battery, 249 L boot, 4,535 × 1,913 × 1,329 mm, 2,690 mm wheelbase, 144 kW DC peak, 10–80% in 38 minutes.
- Paint names shown: Diamond Red, Inca Yellow, Cosmic Silver, Andes Grey. Only colours with a real photograph are offered; on-screen colour depends on the photo's lighting.

Prices and availability are indicative and vary by market and retailer.

## Photo credits and licences

All photographs come from [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:MG_Cyberster). They were downloaded as Commons-resized JPEGs (1280 px and 1920 px wide) and are displayed cropped with CSS. Under the ShareAlike terms, these resized copies are shared under the same licence as their originals. CC0 images are public domain and need no attribution, but are credited anyway.

| Files in `public/photos/` | Source | Author | Licence |
| --- | --- | --- | --- |
| `hero-red-*.jpg` | [2023 MG Cyberstar.jpg](https://commons.wikimedia.org/wiki/File:2023_MG_Cyberstar.jpg) | Calreyn88 | [CC0 1.0 (public domain)](https://creativecommons.org/publicdomain/zero/1.0/) |
| `paint-red-*.jpg` | [MG Cyberster 005 (cropped).jpg](https://commons.wikimedia.org/wiki/File:MG_Cyberster_005_(cropped).jpg) | JustAnotherCarDesigner | [CC0 1.0 (public domain)](https://creativecommons.org/publicdomain/zero/1.0/) |
| `paint-yellow-*.jpg` | [MG Cyberster IMG 3473 (cropped).jpg](https://commons.wikimedia.org/wiki/File:MG_Cyberster_IMG_3473_(cropped).jpg) | Alexander Migl | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `paint-silver-*.jpg` | [2024 MG Cyberster 4.jpg](https://commons.wikimedia.org/wiki/File:2024_MG_Cyberster_4.jpg) | Calreyn88 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `paint-grey-*.jpg` | [MG Cyberster, 2026 (5).jpg](https://commons.wikimedia.org/wiki/File:MG_Cyberster,_2026_(5).jpg) | Ssu | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `doors-*.jpg` | [MG Cyberster in Adelaide, Australia - 02.jpg](https://commons.wikimedia.org/wiki/File:MG_Cyberster_in_Adelaide,_Australia_-_02.jpg) | Pangalau | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `rear-silver-*.jpg` | [2024 MG Cyberster Rear.jpg](https://commons.wikimedia.org/wiki/File:2024_MG_Cyberster_Rear.jpg) | MrWalkr | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `profile-grey-*.jpg` | [MG Cyberster, 2026 (4).jpg](https://commons.wikimedia.org/wiki/File:MG_Cyberster,_2026_(4).jpg) | Ssu | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `cockpit-*.jpg` | [MG Cyberster IAA 2023 1X7A0266.jpg](https://commons.wikimedia.org/wiki/File:MG_Cyberster_IAA_2023_1X7A0266.jpg) | Alexander-93 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `seats-*.jpg` | [MG Cyberster, 2026 (2).jpg](https://commons.wikimedia.org/wiki/File:MG_Cyberster,_2026_(2).jpg) | Ssu | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `steering-*.jpg` | [Auto 2025, Zurich (20251029-P1074578).jpg](https://commons.wikimedia.org/wiki/File:Auto_2025,_Zurich_(20251029-P1074578).jpg) | Matti Blume | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `show-grey-*.jpg` | [MG Cyberster, Auto 2024, Zurich (PANA0282).jpg](https://commons.wikimedia.org/wiki/File:MG_Cyberster,_Auto_2024,_Zurich_(PANA0282).jpg) | Matti Blume | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `rear-red-*.jpg` | [MG Cyberster IMG02.jpg](https://commons.wikimedia.org/wiki/File:MG_Cyberster_IMG02.jpg) | Michaelwilsherejr | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `closing-grey-*.jpg` | [MG Cyberster autoMOBIL Tübingen 2025 DSC 2753 (cropped).jpg](https://commons.wikimedia.org/wiki/File:MG_Cyberster_autoMOBIL_T%C3%BCbingen_2025_DSC_2753_(cropped).jpg) | Alexander Migl | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |

## Fonts

Local WOFF2 files in `public/fonts/`: Manrope and Barlow Condensed, both under the SIL Open Font License 1.1.

## Implementation notes

- `src/data/photos.ts` holds every photo's alt text, source, author and licence; the footer credits are generated from it.
- Images use `srcset` (1280 w / 1920 w) and lazy loading; the hero image is preloaded.
- Section reveal uses `IntersectionObserver`; `prefers-reduced-motion` disables all animation.
- The previous 3D version was removed along with its `three` / React Three Fiber dependencies.
