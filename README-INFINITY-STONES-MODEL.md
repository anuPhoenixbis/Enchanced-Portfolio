# Infinity Stones cinematic mode

## CRT Warp removed

The CRT Warp background and CRT transition layer were removed because they were causing rendering issues. The Snap now uses a lightweight particle/dust effect.

## Using the supplied Sketchfab model

The cinematic scene loads:

`public/models/infinity-stones.glb`

Copy the licensed GLB downloaded from the supplied Sketchfab page into that location. The code is prepared to use the six individual stone objects and make the active one glow based on the current chapter.

The Sketchfab URL supplied for the asset is kept in `public/models/README.md`.

## Object names

The loader searches for names containing the Stone ID. If the model uses other names, edit `modelObjectNames` on each Stone in `src/data.jsx`.
