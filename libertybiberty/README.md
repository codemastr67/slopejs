# Liberty Biberty Destroyer

This folder contains a direct-code build extracted from the supplied DangerTesting HAR capture. It does not embed an iframe or load the publisher's page.

## Files

- `embed.js` — bootstraps the local asset map, loads the captured webpack bundles, and mounts the game component.
- `style.css` — original game styling, with the external promotional link hidden.
- `assets/raw.part*.txt` — the 249 captured game assets (3D model, weapon art, posters, manifests, and sound effects), split into text parts and reconstructed locally by the loader.
- `_next/static/chunks/*.js` — captured React, Three.js, physics, and game-code bundles.
- `index.html` — standalone GitHub Pages entry point.
- `google-sites-embed.html` — short direct-code snippet for Google Sites.

## Google Sites

Paste the contents of `google-sites-embed.html` into Google Sites → Insert → Embed → Embed code. This is not an iframe wrapper around the original site; the game code and captured assets are served from this repository. HTTPS, JavaScript, and WebGL are required.

Standalone page: https://codemastr67.github.io/slopejs/libertybiberty/
