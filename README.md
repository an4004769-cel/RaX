# Portfolio Landing

Single-page dark portfolio built with React + Vite + TypeScript + Tailwind CSS,
using GSAP, Framer Motion, hls.js, and React Router.

## Stack

- React 18 + TypeScript
- Vite 5
- Tailwind CSS (custom HSL design tokens + `tailwindcss-animate`)
- GSAP (timeline entrance animation, ScrollTrigger pin/parallax, marquee)
- Framer Motion (loading screen, scroll-reveal, page transitions)
- hls.js (Mux HLS background video, hero + footer)
- react-router-dom (Home / Work / Resume routes + AnimatePresence transitions)

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (defaults to http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    LoadingScreen.tsx   # 000→100 counter + rotating word intro
    Navbar.tsx           # floating pill nav, gradient logo, "Say hi" CTA
    Hero.tsx              # HLS background video, GSAP entrance, rotating role
    SelectedWorks.tsx     # bento grid of 4 project cards
    Journal.tsx            # horizontal pill list of journal entries
    Explorations.tsx       # pinned + parallax scroll gallery with lightbox
    Stats.tsx                # 3-column stat grid
    Contact.tsx               # flipped HLS video footer, GSAP marquee, socials
  pages/
    Index.tsx    # assembles the full landing page
    Work.tsx      # "/work" — full works listing
    Resume.tsx     # "/resume" — experience timeline
  index.css   # fonts, CSS variables, .accent-gradient utility
  App.tsx      # routing + page transitions
tailwind.config.ts   # design tokens, custom keyframes/animations
```

## Notes

- All imagery in `SelectedWorks`, `Journal`, and `Explorations` uses
  `picsum.photos` seeded placeholders — swap in real project photography
  before shipping.
- The hero and footer share the same Mux HLS stream as background video.
- Colors, spacing, and animation timings follow the design tokens defined in
  `tailwind.config.ts` and `src/index.css` exactly as specified in the brief.
