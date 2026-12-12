# Block Physics — Google Sites embed

The original WebSim page was cleaned up and its embedded Base64 media was extracted. The runtime module and stylesheet are hosted separately and loaded by the small Google Sites snippet.

## Install the package

Upload the contents of the supplied `blockphysics/` package into this folder in `codemastr67/slopejs`, preserving the `assets/` subfolder. Required files include `game.js.gz`, `style.css.gz`, `shell.html`, `embed.js`, and all six files in `assets/`.

The large binary models and sound are included in the downloadable package, but cannot be transferred directly by this GitHub connection.

## Google Sites

After the package is uploaded, paste the contents of `google-sites-embed.html` into Google Sites → Insert → Embed → Embed code.

The embed uses a 398-byte HTML snippet, loads Three.js 0.160.0 and cannon-es 0.20.0 from their CDNs, and scopes the game's UI to `#bp-root`.

Requires HTTPS, WebGL, JavaScript modules, gzip decompression support, and pointer-lock permission for mouse-look.
