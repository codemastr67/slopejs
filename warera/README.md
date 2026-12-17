# War Era captured frontend

This folder contains the static client resources reconstructed from the HAR inside `app.warera.io.zip`.

- `embed.js` mounts the captured app markup directly into the current document, loads the local GitHub-hosted stylesheets, and runs the local Next.js client chunks in order.
- `index.html` is a minimal standalone test page that uses the same embed loader.
- `_next/`, `map/`, `font/`, and the host-named asset folders contain captured frontend resources.
- `embed-code.txt` contains the Google Sites script snippet.
- `assets-manifest.json` lists every saved resource and its SHA-256.

The embed loader does not fetch `index.html`, call `document.open()`, call `document.write()`, or create an iframe. It inserts the app root into the existing document and loads frontend files from this repository. The captured `assetPrefix` is deliberately omitted from `__NEXT_DATA__`; the patched Turbopack runtime already has the correct GitHub Pages chunk base, and setting both prefixes caused malformed double-prefixed lazy-chunk URLs.

## Backend

Live API and WebSocket requests remain external. The captured HAR shows `api2.warera.io` returning an `Access-Control-Allow-Origin` value for `https://app.warera.io`, and the client connects to `wss://ws.warera.io/connection/websocket`. The app's login and live features may therefore be blocked by browser CORS/origin rules when embedded on Google Sites. This frontend extraction does not copy API response bodies, request headers, cookies, or session data.
