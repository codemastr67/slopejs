(function () {
  "use strict";

  const scriptTag = document.currentScript;
  const root = document.getElementById("ddlc-root") ||
    (scriptTag && scriptTag.previousElementSibling);
  if (!root) {
    console.error("DDLC embed: add a #ddlc-root mount element before embed.js.");
    return;
  }

  const folder = new URL(".", scriptTag.src).href;
  const source = "https://raw.githubusercontent.com/EmeraldGreenR/EmeraldGreenR.github.io/main/";
  root.style.position = "relative";
  root.style.display = "block";
  root.style.width = "100%";
  root.style.height = root.style.height || "640px";
  root.style.minHeight = "560px";
  root.style.overflow = "hidden";
  root.style.background = "#000";

  const style = document.createElement("style");
  style.textContent = `
    .ddlc-gate,.ddlc-shell{position:relative;width:100%;height:100%;min-height:560px;overflow:hidden;background:#000;color:#eee;font-family:Arial,Helvetica,sans-serif}
    .ddlc-gate{display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;background:radial-gradient(ellipse at center,#292333 0,#111018 65%,#050507 100%)}
    .ddlc-gate-card{width:min(620px,100%);box-sizing:border-box;padding:28px;border:1px solid #765b72;border-radius:14px;background:rgba(13,11,18,.94);box-shadow:0 18px 70px #000a}
    .ddlc-gate-kicker{color:#f0a6d1;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}
    .ddlc-gate h2{margin:10px 0 12px;font-size:clamp(24px,4vw,34px);line-height:1.1}
    .ddlc-gate p{margin:9px 0;color:#d0cbd5;line-height:1.5;font-size:14px}
    .ddlc-gate button{margin-top:15px;border:0;border-radius:8px;padding:13px 20px;background:#ed9bc8;color:#1a1018;font-weight:700;font-size:15px;cursor:pointer}
    .ddlc-gate button:hover{filter:brightness(1.08)}
    .ddlc-gate small{display:block;margin-top:15px;color:#9992a1;line-height:1.4}
    .ddlc-shell{position:relative}
    .ddlc-shell canvas#canvas{position:absolute;inset:0;width:100%;height:100%;background:#000;border:0;outline:0}
    .ddlc-shell #presplash{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:contain}
    .ddlc-shell .visible{visibility:visible;opacity:1;transition:opacity .1s linear}
    .ddlc-shell .hidden{visibility:hidden;opacity:0;transition:visibility 0s .25s,opacity .25s linear}
    .ddlc-shell #inputDiv,.ddlc-shell #statusDiv{box-sizing:border-box;background:rgba(0,0,0,.78);width:min(65%,720px);margin:auto;min-width:0;padding:10px;position:absolute;top:0;left:0;right:0;border-radius:0 0 7px 7px;z-index:5}
    .ddlc-shell #statusDiv{width:min(58%,720px)}
    .ddlc-shell #statusTextDiv{overflow:auto;max-height:40vh;color:#ccc;font-size:14px;line-height:1.4}
    .ddlc-shell #statusProgress{display:none;width:100%;margin-top:8px}
    .ddlc-shell #inputPrompt{color:#eee;font-size:150%;margin:1em 0}
    .ddlc-shell #inputText{box-sizing:border-box;width:100%;font-size:150%;padding:7px;background:#19171e;color:#eee;border:1px solid #8f8293;border-radius:4px}
    .ddlc-shell #ContextContainer{position:absolute;left:0;top:0;color:#fff;z-index:8}
    .ddlc-shell #ContextContainer.shown{background:rgba(0,0,0,.55);border-radius:0 0 5px 0}
    .ddlc-shell #ContextButton{text-decoration:none;color:#eee;font-size:30px;cursor:pointer;user-select:none;padding:8px 12px;opacity:.8;display:inline-block}
    .ddlc-shell #ContextButton:focus{outline:0;color:#fff;opacity:1}
    .ddlc-shell #ContextMenu a{text-decoration:none;color:#eee;background:#39343f;min-height:42px;width:220px;max-width:calc(100vw - 32px);border-radius:5px;border:1px solid #888;display:flex;align-items:center;justify-content:center;margin:5px;padding:4px;box-sizing:border-box}
    .ddlc-shell #ContextMenu a:hover{background:#57505e;color:#fff}
    @media(max-width:600px){.ddlc-shell #inputDiv,.ddlc-shell #statusDiv{width:94%}.ddlc-gate-card{padding:20px}}
  `;
  document.head.appendChild(style);

  root.innerHTML = `
    <section class="ddlc-gate">
      <div class="ddlc-gate-card">
        <div class="ddlc-gate-kicker">Content warning</div>
        <h2>Doki Doki Literature Club!</h2>
        <p>This is a psychological-horror game with disturbing themes, including suicide, self-harm, and graphic imagery. It is not suitable for younger players.</p>
        <p>The first launch downloads roughly 105 MiB of game and engine files. A stable connection is recommended.</p>
        <button type="button" id="ddlc-start">Load game</button>
        <small>Unofficial Ren’Py browser port. Not affiliated with Team Salvato. Game data is served directly from the original public source repository; this embed does not open that website or create a game iframe.</small>
      </div>
    </section>`;

  root.querySelector("#ddlc-start").addEventListener("click", startGame, { once: true });

  function startGame() {
    root.innerHTML = `
      <div class="ddlc-shell">
        <canvas id="canvas" oncontextmenu="event.preventDefault()" tabindex="-1"></canvas>
        <img id="presplash" alt="Loading Doki Doki Literature Club" src="${source}web-presplash.jpg">
        <div id="ContextContainer">
          <a id="ContextButton" aria-label="Game menu">≡</a><br>
          <div id="ContextMenu" style="display:none">
            <input id="ID_SavegamesImport" accept="application/zip" onchange="onSavegamesImport(this)" style="display:none" type="file">
            <a href="javascript:document.getElementById('ID_SavegamesImport').click();">Import Saves</a>
            <a href="javascript:onSavegamesExport();">Export Saves</a>
            <a href="javascript:FSDownload('/log.txt','text/plain');">Download Log</a>
            <a href="https://www.renpy.org/" target="_blank" rel="noopener">Powered by Ren’Py</a>
          </div>
        </div>
        <div id="statusDiv" class="hidden">
          <div id="statusTextDiv"></div>
          <progress id="statusProgress" max="100" value="0"></progress>
        </div>
        <div id="inputDiv" class="hidden">
          <form id="inputForm">
            <div id="inputPrompt"></div>
            <input id="inputText" autocomplete="off">
          </form>
        </div>
      </div>`;

    window.Module = window.Module || {};
    window.Module.locateFile = function (path) { return source + path; };
    window.Module.preRun = window.Module.preRun || [];

    const pre = document.createElement("script");
    pre.src = folder + "renpy-pre.js";
    pre.onload = function () {
      const runtime = document.createElement("script");
      runtime.src = source + "renpy.js";
      runtime.crossOrigin = "anonymous";
      runtime.onerror = function () {
        const box = root.querySelector("#statusTextDiv");
        if (box) box.textContent = "Could not load the Ren’Py runtime. Check the source repository and network connection.";
        const status = root.querySelector("#statusDiv");
        if (status) { status.classList.remove("hidden"); status.classList.add("visible"); }
      };
      document.body.appendChild(runtime);
    };
    pre.onerror = function () {
      const gate = document.createElement("div");
      gate.className = "ddlc-gate";
      gate.textContent = "Could not load the local game loader from slopejs/ddlc/renpy-pre.js.";
      root.replaceChildren(gate);
    };
    document.body.appendChild(pre);
  }
})();