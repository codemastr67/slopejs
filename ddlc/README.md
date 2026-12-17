# Doki Doki Literature Club! — slopejs package

This package mounts the Ren'Py browser runtime directly into a normal page or Google Sites embed. It does **not** open the original webpage and does **not** create a game iframe.

## Files

- `index.html` / `standalone.html` — standalone page entry points.
- `embed.js` — direct canvas mount and launch screen.
- `renpy-pre.js` — local copy of the MIT-licensed Ren'Py web pre-loader, with the game archive URL set to the source repository.
- `google-sites-embed.html` — short snippet for Google Sites → Embed → Embed code.
- `manifest.json` — package and runtime asset map.

## Asset loading

The game and engine data are very large, so they are not duplicated in this repository. The runtime loads the JavaScript engine locally, and fetches these large binary data files directly from the source repository:

- `renpy.js`, `renpy.data`, and `renpy.wasm`
- `game.zip` (about 77.8 MB)
- `web-presplash.jpg`

That is roughly 105 MiB for the initial game and engine downloads. This is not a request to the original page: the browser loads the runtime and data files directly. The source repository must remain public and keep those files at the same paths.

## Google Sites

Paste the current contents of `google-sites-embed.html` into **Embed → Embed code**. It uses a versioned script URL (`embed.js?v=2`) so Google Sites and the browser request the fixed loader instead of reusing an older cached copy. Set the embed region to around 640 px high or larger.

## Notes

- This is an unofficial fan-made Ren'Py web port, not an official Team Salvato release.
- The game contains disturbing psychological-horror themes, including suicide, self-harm, and graphic imagery.
- Run the standalone page over HTTPS (for example, GitHub Pages); opening it directly as a `file://` URL is not supported.
- The original project README recommends playing the official release first. See https://ddlc.moe/.
