# War Era captured frontend

This folder contains the static client resources reconstructed from the HAR inside app.warera.io.zip.

- index.html is the captured app shell with local GitHub Pages asset paths.
- _next/, map/, font/, and the host-named asset folders contain captured frontend resources.
- embed.js loads the local shell into a Google Sites code-embed document without adding an iframe.
- embed-code.txt contains the one-line Google Sites snippet.
- assets-manifest.json lists every saved resource and its SHA-256.

## Important backend limitation

The HAR shows api2.warera.io returning Access-Control-Allow-Origin: https://app.warera.io with credentials enabled. The client also connects to wss://ws.warera.io/connection/websocket. A static GitHub Pages copy or Google Sites code embed has a different browser origin, so the live API/authentication and WebSocket features are not expected to work without an authorized reverse proxy or an origin approved by War Era.

Only static frontend responses were copied. API response bodies, request headers, cookies, and session data were deliberately excluded.
