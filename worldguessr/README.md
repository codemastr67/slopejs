# WorldGuessr — direct-code build

This folder contains the production frontend build captured in the supplied HAR and matched to the public GitHub Pages build ID `AoTRjMYaz4dJGx-FHyo16`.

## Google Sites

Paste the contents of [google-sites-embed.html](google-sites-embed.html) into **Google Sites → Insert → Embed → Embed code**.

The snippet creates a mount element and loads this repository's `embed.js`. The loader reads the local `index.html`, inserts the real `#__next` app markup, then loads the locally hosted Next.js JavaScript and CSS bundles. It does **not** put the WorldGuessr website in an iframe or point the game at the publisher's page.

## Standalone

Open:

https://codemastr67.github.io/slopejs/worldguessr/

## Runtime requirements

This is the game's frontend and captured static assets, not a clone of its backend. Live rounds and other online features still rely on WorldGuessr's API/WebSocket services and Google Maps Street View. Google Sites must allow JavaScript and the map service must be available.

The game uses its own Google Maps Street View embed for the panorama display. That is part of the game's map feature, not an iframe wrapper around the publisher's website.

## Attribution and license

Source project: https://github.com/codergautam/worldguessr

Required Notice: Copyright Gautam Anand (https://worldguessr.com)

The upstream project is distributed under the **PolyForm Noncommercial License 1.0.0**. The original license text is included as [LICENSE.md](LICENSE.md). This copy must be used only for permitted noncommercial purposes, and the attribution/license notice must be retained.

## Files

- `index.html` — static page shell and server-rendered app markup.
- `embed.js` — Google Sites direct-code loader.
- `google-sites-embed.html` — short paste-ready snippet.
- `_next/` — matching JS, CSS, font, and build-manifest files.
- `sounds/`, `music/`, `pins/`, `continents/` — game assets.
- `manifest.json` — build information and local asset inventory.
