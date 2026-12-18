# UNDERTALE — direct browser build

This replaces the previous story-only Undertale page and the broken redirect to the promotional homepage.

## Files

- `index.html` — standalone GitHub Pages launch page.
- `embed.js` — initializes the game directly inside the current document.
- `google-sites-embed.html` — paste its one script tag into Google Sites > Embed > Embed code.

## How it works

The embed creates the game's canvas and loading UI directly in the Google Sites embed document. It downloads the seven split `game.unx` data segments, combines them into a Blob, then loads the original game runtime and WASM assets. It does not create an iframe, navigate to another website, or show an external-page fallback.

The seven split game-data files, runner JavaScript, WASM, and data package are served from this public mirror. The required audio worklet was missing from the mirror's Undertale folder, so the exact matching worklet (verified against the port's MD5 manifest) is stored in this repository and loaded locally:

- `audio-worklet.js` — MD5 `e8f1e8db8cf996f8715a6f2164c2e44e`

The game data/runtime are served from this public mirror:
https://github.com/frogiee1certified/web-port/tree/main/undertale

The original Undertale port is credited in the source collection to burnedpopcorn. This repository only adapts its browser loader for direct, no-iframe embedding. It is a fan port, not an official Toby Fox release.

## Controls

Click the game canvas to focus it. The game uses keyboard controls; the in-game help/options describe the key bindings.
