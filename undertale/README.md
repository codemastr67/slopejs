# Undertale Google Sites embed

Paste the contents of [google-sites-embed.html](google-sites-embed.html) into Google Sites → Insert → Embed → Embed code.

This is a direct canvas/script embed: no iframe tag and no link to the original site's HTML page.

The embed loads the game's original JavaScript, fonts, graphics, and audio files from the public source repository. It includes two compatibility fixes:
- Calls the original startup routine directly, because an embed snippet can be evaluated after its document's `load` event.
- Fixes the source image preload callback so the game waits for actual image load events instead of marking images loaded immediately.

The source game assets remain hosted by the original repository. The original source repository's redistribution license was not established.
