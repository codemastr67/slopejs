# Subway Surfers — slopejs package

This folder contains the original WebGL game packaged for direct mounting in a normal HTML page or Google Sites. It does **not** open the publisher website and does **not** create an iframe.

## Files

- `index.html` — GitHub Pages launch page.
- `standalone.html` — one-file offline version with the JavaScript, CSS, images, and background music embedded.
- `embed.js` — direct-mount game bundle. It loads the asset parts stored in this folder and initializes the game inside `#subwaysurfers-root`.
- `assets/*.part*.txt` — Base64 asset chunks; the large ground texture and music are split for GitHub upload compatibility.
- `google-sites-embed.html` — the short snippet to paste into Google Sites → Embed → Embed code.
- `LICENSE` — original MIT license.

## Controls

- Jump: Space
- Move left: A or Left Arrow
- Move right: D or Right Arrow

The game requires browser WebGL support. The embed decodes textures and music into Blob URLs before startup. The restart button starts a fresh game without reloading the Google Sites page.

## Source

Original game: https://github.com/RohanChacko/Subway-Surfers  
The original project is distributed under the MIT License. The JavaScript libraries and game code are bundled into `embed.js`.
