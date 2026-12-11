# Portfolio

The personal portfolio of Anubhav Biswas. It shows his projects, skills and
contact details. It has two modes: a light portfolio, and a dark cinematic
mode built around six Infinity Stones.

**Live site:** https://anubhav-portfolio-ycud97-preview.freebuff.site

## Stack

- React 19 and Vite 7
- Tailwind CSS 4, plus custom CSS in `src/index.css` and `src/premium.css`
- three.js and `@react-three/fiber` for the 3D stones
- GSAP and `ScrollTrigger` for the scroll animations and the Snap

## Run it

```bash
npm install
npm run dev      # local site on http://127.0.0.1:5173
npm run build    # production build into dist/
npm run preview  # serve the build
npm run lint
```

## The two modes

**Light mode** is the normal page. `src/components/ImmersiveBackground.jsx`
paints a soft animated background. The sections live in `src/components/`
(`Hero`, `Skills`, `About`, `Projects`, `Footer`). Project text and links come
from `src/data.jsx`.

**Cinematic mode** opens from the "Cinematic Mode" button. Three.js loads only
here, so the first page stays light. Each of the six chapters shows one stone
over a project group:

- `src/components/CinematicPortfolio.jsx` holds the scenes, chapters and rail.
- `src/components/cinematic/Stone.jsx` renders one stone from
  `public/models/infinity-stones.glb`.
- `src/components/cinematic/SkillsOrbit.jsx` renders the orbiting skill labels.
- `src/components/SnapTransition.jsx` draws the Snap dust between modes.

If the user asks for less motion (`prefers-reduced-motion`), the site skips the
Snap, keeps the 3D view still, and opens the mode at once.

## Deploy

The repository deploys as a static site. Build with `npm run build`, then
serve `dist/`. `worker/index.js` and `sites-manifest.json` hold the Freebuff
hosting settings.

## Tuning notes

- **Snap:** `COLS`, `ROWS`, `ASH_COUNT` and `DURATION` in
  `src/components/SnapTransition.jsx`.
- **Stone size and path:** `MODEL_SCALE` and the position block in
  `src/components/cinematic/Stone.jsx`.
