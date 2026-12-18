# Game ports imported from genizy/web-port

This folder documents the game pages added to this repository.

## How the pages work

Each game has its own `index.html` and `google-sites-embed.html`. The original game HTML is stored in this repository. The large Unity, Godot, Ren'Py, and other game data files are **not mirrored here**; the HTML uses the CDN paths configured by the upstream project to load those assets. This keeps the repository from ballooning by multiple gigabytes, but game startup still depends on the upstream CDN remaining available.

Each Google Sites snippet loads `shared/genizy-embed-loader.js`. The loader fetches that game's HTML from this repository and injects its markup and scripts into the Google Sites embed document. It does not create an iframe. If the HTML fetch is blocked, the snippet offers a link to the game's GitHub Pages page.

## Added games

- [amanda-the-adventurer](../amanda-the-adventurer/) — embed: `amanda-the-adventurer/google-sites-embed.html`
- [andys-apple-farm](../andys-apple-farm/) — embed: `andys-apple-farm/google-sites-embed.html`
- [baldi-plus](../baldi-plus/) — embed: `baldi-plus/google-sites-embed.html`
- [baldi-remaster](../baldi-remaster/) — embed: `baldi-remaster/google-sites-embed.html`
- [bendy](../bendy/) — embed: `bendy/google-sites-embed.html`
- [bergentruck](../bergentruck/) — embed: `bergentruck/google-sites-embed.html`
- [bloodmoney](../bloodmoney/) — embed: `bloodmoney/google-sites-embed.html`
- [buckshot-roulette](../buckshot-roulette/) — embed: `buckshot-roulette/google-sites-embed.html`
- [class-of-09](../class-of-09/) — embed: `class-of-09/google-sites-embed.html`
- [dead-plate](../dead-plate/) — embed: `dead-plate/google-sites-embed.html`
- [deadseat](../deadseat/) — embed: `deadseat/google-sites-embed.html`
- [deltatraveler](../deltatraveler/) — embed: `deltatraveler/google-sites-embed.html`
- [donottakethiscathome](../donottakethiscathome/) — embed: `donottakethiscathome/google-sites-embed.html`
- [fears-to-fathom/home-alone](../fears-to-fathom/home-alone/) — embed: `fears-to-fathom/home-alone/google-sites-embed.html`
- [getting-over-it](../getting-over-it/) — embed: `getting-over-it/google-sites-embed.html`
- [happy-sheepies](../happy-sheepies/) — embed: `happy-sheepies/google-sites-embed.html`
- [hotline-miami](../hotline-miami/) — embed: `hotline-miami/google-sites-embed.html`
- [human-expenditure-program](../human-expenditure-program/) — embed: `human-expenditure-program/google-sites-embed.html`
- [jelly-drift](../jelly-drift/) — embed: `jelly-drift/google-sites-embed.html`
- [karlson](../karlson/) — embed: `karlson/google-sites-embed.html`
- [kindergarten/1](../kindergarten/1/) — embed: `kindergarten/1/google-sites-embed.html`
- [kindergarten/2](../kindergarten/2/) — embed: `kindergarten/2/google-sites-embed.html`
- [lacysflashgames](../lacysflashgames/) — embed: `lacysflashgames/google-sites-embed.html`
- [milkman-karlson](../milkman-karlson/) — embed: `milkman-karlson/google-sites-embed.html`
- [minesweeperplus](../minesweeperplus/) — embed: `minesweeperplus/google-sites-embed.html`
- [omori-fixed](../omori-fixed/) — embed: `omori-fixed/google-sites-embed.html`
- [people-playground](../people-playground/) — embed: `people-playground/google-sites-embed.html`
- [pizza-tower](../pizza-tower/) — embed: `pizza-tower/google-sites-embed.html`
- [raft](../raft/) — embed: `raft/google-sites-embed.html`
- [repo](../repo/) — embed: `repo/google-sites-embed.html`
- [schoolboy-runaway](../schoolboy-runaway/) — embed: `schoolboy-runaway/google-sites-embed.html`
- [slender](../slender/) — embed: `slender/google-sites-embed.html`
- [sonic.exe](../sonic.exe/) — embed: `sonic.exe/google-sites-embed.html`
- [speed-stars](../speed-stars/) — embed: `speed-stars/google-sites-embed.html`
- [tattletail](../tattletail/) — embed: `tattletail/google-sites-embed.html`
- [thats-not-my-neighbor](../thats-not-my-neighbor/) — embed: `thats-not-my-neighbor/google-sites-embed.html`
- [the-man-in-the-window](../the-man-in-the-window/) — embed: `the-man-in-the-window/google-sites-embed.html`
- [ultrakill](../ultrakill/) — embed: `ultrakill/google-sites-embed.html`
- [undertale-yellow](../undertale-yellow/) — embed: `undertale-yellow/google-sites-embed.html`
- [web-fishing](../web-fishing/) — embed: `web-fishing/google-sites-embed.html`
- [witch-heart](../witch-heart/) — embed: `witch-heart/google-sites-embed.html`
- [yandere-simulator](../yandere-simulator/) — embed: `yandere-simulator/google-sites-embed.html`
- [yume-nikki](../yume-nikki/) — embed: `yume-nikki/google-sites-embed.html`

## Credits

The source project is [genizy/web-port](https://github.com/genizy/web-port). Game and port credits belong to the original game creators and the port contributors listed in that project's README, including genizy, 98Corbins, bog/aukak, burnedpopcorn, Ashen Arrow, koi/_flixel, and slqnt. This import does not claim authorship of those games or ports.

The original Undertale folder was no longer present in the source repository. The replacement in `undertale/` points to the current [Undertale web port](https://undertale.win/) by .shortpie.; its embed attempts an inline no-iframe load and provides a direct launch link if cross-origin restrictions prevent it. Undertale Yellow remains a separate game at `undertale-yellow/`.
