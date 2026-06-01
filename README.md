# Chaku Wasa: — Landing Page

React + Vite + Tailwind implementation of the Chaku Wasa: brand landing page, ported from the design handoff in `design_handoff_chaku_wasa_rebrand/`.

## Stack

- Vite 5 + React 19
- Tailwind CSS 3
- Self-hosted brand fonts (Tsukimi Rounded, Pompiere, Mynerve)
- Google Fonts: Geist, Geist Mono, Tiro Devanagari Hindi

## Getting started

```bash
cd chaku-wasa-app
npm install
npm run dev
```

Open http://localhost:5173.

> Requires Node 20.18+. Vite is pinned to 5.x for compatibility — bump to a newer Vite if you move to Node 20.19+.

### Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run preview` — preview the production build
- `npm run lint` — run ESLint

## Project layout

```
chakuwasa/
├── design_handoff_chaku_wasa_rebrand/    # original HTML/CSS reference
└── chaku-wasa-app/
    ├── public/fonts/                     # Tsukimi, Pompiere, Mynerve TTFs
    ├── src/
    │   ├── components/                   # Nav, Hero, Marquee, Features,
    │   │                                 # Story, Process, Dosage, Ingredients,
    │   │                                 # Jars, Maker, Heritage, Reviews,
    │   │                                 # Newsletter, Footer, IconSprite
    │   ├── App.jsx                       # composes the page
    │   ├── index.css                     # design tokens + ported component CSS
    │   └── main.jsx
    ├── tailwind.config.js                # theme extended with paper/ink/signal/ember
    └── index.html
```

## Design tokens

CSS custom properties live in `src/index.css` under `:root`. The full palette mirrors the handoff:

- **paper** — `#F4F1EA`, `#ECE7DC`, `#E3DDCE`, `#FAF8F2`
- **ink** — `#1A1A1A` (+ alpha tiers)
- **signal** (marigold) — `#F2A81E`, deep `#8A5200`, soft `#FBE6B6`
- **ember** — `#C14A2B`, soft `#F4D7CB`
- **dark** — `#14130F`, `#1E1C18`, `#EFEBE0`

Tailwind theme exposes the same colors and the six font families (`font-display`, `font-poster`, `font-hand`, `font-body`, `font-mono`, `font-dv`).

## What's stubbed

- **Photography** — every product image is a placeholder `.img-slot` (paper-3 background with a label). Replace with real `<img>` tags and apply the warm filter:
  ```css
  filter: grayscale(.16) sepia(.22) saturate(.84) contrast(1.04) brightness(.98);
  ```
  Keep the maker portrait full B&W.
- **Newsletter form** — `preventDefault()` only; wire to your ESP.
- **Order CTAs** — link to `instagram.com/chakuwasa`. Swap for real checkout when available.

## Notes

- Mobile nav toggles `body.nav-open` (same hook the original prototype used).
- The marquee and hero "floating nuts" respect `prefers-reduced-motion`.
- Smooth in-page anchor scrolling via `scroll-behavior: smooth`.
