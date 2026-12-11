# Infinity Gauntlet Cinematic Revamp

This version is integrated into the supplied portfolio source rather than a separate placeholder app.

## Run

```bash
npm install
npm run dev
```

## Main files

- `src/App.jsx` — switches between normal and cinematic modes and owns the reversible transition.
- `src/components/Navbar.jsx` — existing navbar + Change Mode button.
- `src/components/SnapTransition.jsx` — reversible dust/snap transition.
- `src/components/CinematicPortfolio.jsx` — cinematic narrative and GSAP ScrollTrigger choreography.
- `src/components/cinematic/Gauntlet.jsx` — editable procedural 3D gauntlet.
- `src/components/cinematic/Stone.jsx` — six floating Stone indicators.
- `src/components/cinematic/CinematicProjects.jsx` — accessible project cards.
- `src/data.jsx` — content + Stone assignment.
- `src/index.css` — cinematic visual system.

## Assigning projects to Stones

Each existing project now has a `stone` field:

```js
{
  stone: 'mind',
  title: 'AI-Powered Medical Chatbot',
  ...
}
```

Valid IDs are `space`, `mind`, `reality`, `power`, `time`, and `soul`.

## Changing Stone meanings

Edit the `STONES` array in `src/data.jsx`. The accent controls the glow used throughout that chapter.

## Replacing the Gauntlet

`Gauntlet.jsx` is procedural on purpose. If you later obtain a licensed GLB, replace its geometry with `useGLTF()` from drei while keeping the component's public props:

- `activeStone`
- `openProgress`

That means the rest of the site does not need to know how the model is implemented.

## Important

The original portfolio content/components are preserved. The cinematic mode is an additional layer, not a replacement of the normal experience.
