# Subway Surfers — slopejs package

This folder contains the original WebGL game packaged for direct mounting in a normal HTML page or Google Sites. It does **not** open the publisher website and does **not** create an iframe.

## Files

- `index.html` — GitHub Pages launch page.
- `standalone.html` — standalone game-page entry point. It loads the bundled runtime and asset parts from this folder in `codemastr67/slopejs`.
- `embed.js` — direct-mount game bundle, including the original JavaScript libraries and game source.
- `assets/*.part*.txt` — Base64 asset chunks; the large ground texture and background music are split for GitHub upload compatibility.
- `google-sites-embed.html` — the short snippet to paste into Google Sites → Embed → Embed code.
- `LICENSE` — original MIT license.

## Controls

- Jump: Space
- Move left: A or Left Arrow
- Move right: D or Right Arrow

The game requires browser WebGL support and an internet connection to load this folder's packaged asset parts. It does not request files from the original game website. Textures and music are decoded into Blob URLs before startup, and the restart button resets the game without reloading the host page.

## Source

Original game: https://github.com/RohanChacko/Subway-Surfers  
The original project is distributed under the MIT License. The license notice is preserved in `LICENSE`.
