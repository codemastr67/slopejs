# Undertale Google Sites embed

Paste the complete contents of [google-sites-embed.html](google-sites-embed.html) into Google Sites → Insert → Embed → Embed code, then click Next and Insert.

This is a direct HTML/canvas/script embed. It contains no iframe tag and does not navigate to or embed the original site's HTML page.

## Hosting

JavaScript, fonts, and game graphics are requested from jsDelivr's GitHub CDN using the source repository's public `master` branch. This avoids using GitHub's raw text endpoints for JavaScript and CSS, which can be blocked by strict MIME-type checking.

## Compatibility changes

- Loads the game's JavaScript sequentially from jsDelivr.
- Starts the game directly instead of relying on the original page's `window.onload` and cookie branch.
- Fixes the source image preloader's immediately-called `onload` assignment.
- Skips audio initialization in the embed build so audio loading does not block startup.
- Keeps a visible status banner and reports script/image failures.

The actual game logic and original assets remain in the upstream repository. This embed has been statically checked against the upstream file tree, but still needs a live Google Sites preview test to confirm that Google's embed sandbox and the viewer's network allow the CDN requests.


## English translation

The English localization lives in `english/js/`. The Google Sites embed now loads those English stage scripts and the adjusted dialogue renderer. The translation covers the intro, Flowey's dialogue, the long battle sequence, and the ending. For updates, replace the complete contents of your Google Sites Embed code panel with [google-sites-embed.html](google-sites-embed.html).
