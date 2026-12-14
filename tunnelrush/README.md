# Tunnel Rush

Tunnel Rush is mounted directly into a page container. The Google Sites embed does **not** use an iframe and does not open or load the original publisher website.

## Files

- `index.html` — local game page that mounts `embed.js`.
- `embed.js` — actual game markup, scoped CSS, UnityLoader, and startup code.
- `assets/` — the original embedded Unity data, WebAssembly code, and framework payloads, split into small text parts for GitHub upload compatibility. The loader combines these local repository assets into Blob URLs for Unity.
- `google-sites-embed.html` — paste this short snippet into Google Sites > Embed > Embed code.
- `game.part1.txt` … `game.part5.txt` — preserved source HTML chunks; they are no longer used by the game loader.
- `manifest.json` — packaging details.

The publisher's page is not requested. The only network requests made by the embed are for the game-data parts stored in this repository.
