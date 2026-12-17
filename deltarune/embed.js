(function () {
  "use strict";

  const ROOT = "https://cdn.jsdelivr.net/gh/technonyte00/deltarune@main/";
  const currentScript = document.currentScript;
  const host = document.getElementById("deltarune-root") ||
    (currentScript && currentScript.parentElement) || document.body;

  const style = document.createElement("style");
  style.textContent = `
    #deltarune-root, .deltarune-embed-root {
      width:100%; height:100%; min-height:700px; margin:0; padding:0;
      overflow:hidden; background:#000; color:#fff; box-sizing:border-box;
      font-family:monospace;
    }
    .dr-menu-screen {
      min-height:700px; height:100%; width:100%; display:flex;
      flex-direction:column; align-items:center; justify-content:center;
      box-sizing:border-box; padding:30px 12px; background:#000; color:#fff;
      font-family:Deltarune,monospace; font-size:clamp(20px,3.2vw,32px);
      letter-spacing:.5px; position:relative; overflow:auto;
    }
    .dr-menu-screen img.dr-logo {
      display:block; width:min(700px,88vw); max-height:200px;
      height:auto; object-fit:contain; margin:0 auto 12px;
    }
    .dr-menu { width:min(90vw,800px); }
    .dr-row {
      display:grid; grid-template-columns:minmax(105px,200px) minmax(0,1fr) auto;
      align-items:center; gap:clamp(8px,2vw,16px); padding:12px 0;
      color:#fff !important; text-decoration:none !important; cursor:pointer;
      outline:none; border:0; background:transparent; width:100%;
      text-align:inherit; font:inherit; letter-spacing:inherit;
    }
    .dr-row:hover,.dr-row:focus-visible,.dr-row.selected { color:#fefe00 !important; }
    .dr-row img { width:60px; height:50px; object-fit:contain; image-rendering:pixelated; }
    .dr-row:hover img,.dr-row:focus-visible img,.dr-row.selected img { filter:sepia(1) saturate(100); }
    .dr-row .dr-chapter { display:inline-block; }
    .dr-row .dr-title { text-align:center; display:inline-block; }
    .dr-disabled { opacity:.65; cursor:default; }
    .dr-credit { display:block; text-align:center; padding:10px 0; }
    .dr-mute {
      position:fixed; right:12px; top:12px; z-index:2147483000;
      border:1px solid #777; background:#222; color:#fff;
      border-radius:3px; padding:8px 12px; cursor:pointer; font:16px monospace;
    }
    .dr-loading {
      min-height:700px; height:100%; display:grid; place-content:center;
      text-align:center; background:#000; color:#fff; font:28px monospace;
      padding:20px; box-sizing:border-box;
    }
    .dr-loading small { color:#aaa; font:14px monospace; margin-top:12px; }
    @font-face { font-family:Deltarune; src:url("${ROOT}font.otf") format("opentype"); }
    @media(max-width:520px) {
      .dr-menu-screen { font-size:clamp(17px,4.4vw,24px); }
      .dr-row { grid-template-columns:95px minmax(0,1fr) 42px; padding:9px 0; }
      .dr-row img { width:42px; height:36px; }
      .dr-menu-screen img.dr-logo { max-height:150px; }
    }
  `;
  document.head.appendChild(style);

  host.classList.add("deltarune-embed-root");
  host.innerHTML = `
    <section class="dr-menu-screen">
      <img class="dr-logo" src="${ROOT}logo.png" alt="Deltarune">
      <nav class="dr-menu" aria-label="Choose a chapter">
        <button class="dr-row" data-chapter="1"><span class="dr-chapter">Chapter 1</span><span class="dr-title">The Beginning</span><img src="${ROOT}icons/1.png" alt=""></button>
        <button class="dr-row" data-chapter="2"><span class="dr-chapter">Chapter 2</span><span class="dr-title">A Cyber's World</span><img src="${ROOT}icons/2.png" alt=""></button>
        <button class="dr-row" data-chapter="3"><span class="dr-chapter">Chapter 3</span><span class="dr-title">Late Night</span><img src="${ROOT}icons/3.png" alt=""></button>
        <button class="dr-row" data-chapter="4"><span class="dr-chapter">Chapter 4</span><span class="dr-title">Prophecy</span><img src="${ROOT}icons/4.png" alt=""></button>
        <div class="dr-row dr-disabled"><span>Chapter 5</span><span class="dr-title">--</span><img src="${ROOT}icons/0.png" alt=""></div>
        <div class="dr-row dr-disabled"><span>Chapter 6</span><span class="dr-title">--</span><img src="${ROOT}icons/0.png" alt=""></div>
        <div class="dr-row dr-disabled"><span>Chapter 7</span><span class="dr-title">--</span><img src="${ROOT}icons/0.png" alt=""></div>
        <a class="dr-row dr-credit" href="https://truffled.lol" target="_blank" rel="noopener"><span></span><span class="dr-title">port by bog :o</span><span></span></a>
      </nav>
    </section>
    <audio class="dr-drone" src="${ROOT}audios/AUDIO_DRONE.ogg" loop autoplay></audio>
    <button class="dr-mute" type="button" aria-label="Toggle menu music">🔊</button>
  `;

  const audio = host.querySelector(".dr-drone");
  const mute = host.querySelector(".dr-mute");
  const moveSound = new Audio(ROOT + "audios/snd_menumove.mp3");
  const selectSound = new Audio(ROOT + "audios/snd_select.mp3");
  let selected = 0;
  let started = false;
  const rows = Array.from(host.querySelectorAll("button[data-chapter]"));

  function play(sound) {
    sound.currentTime = 0;
    sound.play().catch(() => {});
  }

  function select(index, withSound) {
    if (!rows.length) return;
    selected = (index + rows.length) % rows.length;
    rows.forEach((row, i) => row.classList.toggle("selected", i === selected));
    if (withSound) play(moveSound);
  }

  rows.forEach((row, index) => {
    row.addEventListener("mouseenter", () => select(index, true));
    row.addEventListener("focus", () => select(index, false));
    row.addEventListener("click", () => {
      if (!started) {
        play(selectSound);
        loadChapter(Number(row.dataset.chapter));
      }
    });
  });

  mute.addEventListener("click", () => {
    audio.muted = !audio.muted;
    mute.textContent = audio.muted ? "🔇" : "🔊";
    if (!audio.muted) audio.play().catch(() => {});
  });
  audio.play().catch(() => {});

  host.addEventListener("keydown", event => {
    if (started) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      select(selected + (event.key === "ArrowDown" ? 1 : -1), true);
      rows[selected].focus();
    } else if (event.key === "Enter" && document.activeElement === host) {
      rows[selected].click();
    }
  });
  select(0, false);

  async function loadChapter(chapter) {
    if (started) return;
    started = true;
    host.innerHTML = '<section class="dr-loading">LOADING CHAPTER ' + chapter +
      '<small>Downloading game files…</small></section>';
    try {
      const response = await fetch(ROOT + "chapter" + chapter + "/index.html", { cache:"no-cache" });
      if (!response.ok) throw new Error("Chapter file returned HTTP " + response.status);
      let html = await response.text();

      // Strip the ad scripts and ad bootstrap, retaining the game runtime scripts.
      html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, script =>
        /googlesyndication\.com|adsbygoogle|adConfig/i.test(script) ? "" : script
      );
      html = html.replace(/<ins\b[^>]*class=["'][^"']*adsbygoogle[^"']*["'][^>]*>[\s\S]*?<\/ins>/gi, "");

      // Run the chapter directly in this Google Sites embed document. No iframe is created.
      document.open();
      document.write(html);
      document.close();
    } catch (error) {
      started = false;
      host.innerHTML = '<section class="dr-loading">COULD NOT LOAD CHAPTER ' + chapter +
        '<small>' + String(error.message || error) + '<br>Reload the embed and try again.</small></section>';
    }
  }
})();
