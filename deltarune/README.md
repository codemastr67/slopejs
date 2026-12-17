# Deltarune – Google Sites embed

In Google Sites, choose **Insert → Embed → Embed code** and paste this snippet:

```html
<div id="deltarune-root"></div>
<script src="https://cdn.jsdelivr.net/gh/codemastr67/slopejs@main/deltarune/embed.js"></script>
```

This loads the launcher JavaScript directly from the `slopejs` repository. It does **not** create an iframe or embed the GitHub Pages website. The chapter game runtime and game data are fetched from the original `technonyte00/deltarune` repository at runtime.

After inserting the code, resize the Google Sites embed box to give the game enough vertical space (about 700–800 px or more).
