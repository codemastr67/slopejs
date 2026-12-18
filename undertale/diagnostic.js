(function () {
  "use strict";

  var VERSION = "1.1.0";
  var CDN = "https://cdn.jsdelivr.net/gh/frogiee1certified/web-port@main/undertale/";
  var APP = "https://codemastr67.github.io/slopejs/undertale/";
  var EXPECTED = {
    "index.js": 18367,
    "runner.js": 146853,
    "runner.data": 11528658,
    "runner.wasm": 5467754,
    "audio-worklet.js": 491,
    "game.unx.part1": 19295165,
    "game.unx.part2": 19295165,
    "game.unx.part3": 19295165,
    "game.unx.part4": 19295165,
    "game.unx.part5": 19295165,
    "game.unx.part6": 19295165,
    "game.unx.part7": 19295159
  };

  var old = document.getElementById("undertale-diagnostic-panel");
  if (old) old.remove();

  var host = document.createElement("div");
  host.id = "undertale-diagnostic-panel";
  host.style.cssText = "position:fixed!important;inset:6px!important;z-index:2147483647!important;display:block!important;pointer-events:auto!important;";
  document.documentElement.appendChild(host);

  var shadow = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
  shadow.innerHTML = "\n<style>\n  :host { all: initial; }\n  * { box-sizing: border-box; }\n  .panel { position:fixed; inset:0; overflow:auto; background:#101318; color:#e8edf5; border:1px solid #394150; border-radius:12px; padding:16px; font:14px/1.45 system-ui,-apple-system,Segoe UI,sans-serif; box-shadow:0 12px 50px #000b; }\n  h1 { margin:0 0 5px; font-size:20px; color:#fff; }\n  .sub { color:#a9b4c4; margin-bottom:14px; font-size:12px; }\n  .actions { display:flex; flex-wrap:wrap; gap:8px; margin:12px 0; }\n  button { border:1px solid #566174; background:#252d39; color:white; border-radius:8px; padding:9px 12px; font:600 13px system-ui; cursor:pointer; }\n  button.primary { background:#2459a6; border-color:#3e7bd1; }\n  .summary { padding:10px 12px; border:1px solid #394150; border-radius:8px; background:#191f28; margin:10px 0 14px; white-space:pre-wrap; overflow-wrap:anywhere; }\n  .row { display:grid; grid-template-columns:78px minmax(0,1fr); gap:10px; padding:9px 0; border-top:1px solid #303846; }\n  .status { font-weight:800; letter-spacing:.04em; font-size:11px; padding-top:2px; }\n  .ok { color:#67db9b; } .warn { color:#ffd166; } .bad { color:#ff7777; }\n  .detail { min-width:0; overflow-wrap:anywhere; }\n  .detail b { display:block; color:#fff; font-size:13px; margin-bottom:2px; }\n  .muted { color:#9ca9bb; font-size:12px; }\n  textarea { width:100%; min-height:110px; margin-top:12px; border:1px solid #394150; border-radius:8px; background:#090c10; color:#d9e2ef; padding:10px; font:11px/1.4 ui-monospace,SFMono-Regular,Consolas,monospace; }\n  .foot { color:#99a6b8; font-size:11px; margin-top:12px; }\n</style>\n<section class=\"panel\">\n  <h1>Undertale embed diagnostics</h1>\n  <div class=\"sub\">Diagnostic build 1.1.0 · No iframe · Checks CDN compression and verifies decoded script sizes.</div>\n  <div class=\"summary\" id=\"summary\">Preparing diagnostics…</div>\n  <div class=\"actions\">\n    <button class=\"primary\" id=\"run\">Run checks again</button>\n    <button id=\"copy\">Copy report</button>\n    <button id=\"close\">Close panel</button>\n  </div>\n  <div id=\"results\" aria-live=\"polite\"></div>\n  <textarea id=\"report\" readonly spellcheck=\"false\" aria-label=\"Diagnostic report\"></textarea>\n  <div class=\"foot\">Send the copied report back here. It includes browser and request results, not passwords or account data.</div>\n</section>\n";

  var $ = function (id) { return shadow.querySelector("#" + id); };
  var results = $("results");
  var summary = $("summary");
  var reportBox = $("report");
  var report = [];
  var running = false;

  function add(label, state, detail) {
    var row = document.createElement("div");
    row.className = "row";
    var mark = document.createElement("div");
    mark.className = "status " + state;
    mark.textContent = state === "ok" ? "PASS" : state === "bad" ? "FAIL" : "WARN";
    var body = document.createElement("div");
    body.className = "detail";
    var title = document.createElement("b");
    title.textContent = label;
    var text = document.createElement("div");
    text.className = "muted";
    text.textContent = detail;
    body.appendChild(title);
    body.appendChild(text);
    row.appendChild(mark);
    row.appendChild(body);
    results.appendChild(row);
    report.push(state.toUpperCase() + " | " + label + " | " + detail);
    reportBox.value = report.join("\n");
  }

  function setSummary(text) { summary.textContent = text; }

  function checkApi(name, value, detail) {
    add(name, value ? "ok" : "bad", detail || (value ? "Available" : "Not available"));
  }

  function headProbe(url, expectedSize) {
    return new Promise(function (resolve) {
      var controller = typeof AbortController === "function" ? new AbortController() : null;
      var timer = controller ? setTimeout(function () { controller.abort(); }, 12000) : null;
      fetch(url, {
        method: "HEAD",
        mode: "cors",
        cache: "no-store",
        signal: controller ? controller.signal : undefined
      }).then(function (response) {
        if (timer) clearTimeout(timer);
        var size = response.headers.get("content-length");
        var type = response.headers.get("content-type") || "not exposed";
        var encoding = response.headers.get("content-encoding") || "identity/not exposed";
        var numericSize = size === null ? null : Number(size);
        var detail = "HTTP " + response.status + " · type " + type + " · transfer size " + (size || "not exposed") + " · content-encoding " + encoding;
        if (!response.ok) {
          resolve({ state: "bad", detail: detail });
        } else if (type.toLowerCase().indexOf("text/html") !== -1) {
          resolve({ state: "bad", detail: detail + " · server returned HTML, not the expected asset" });
        } else if (expectedSize && numericSize !== null && numericSize !== expectedSize) {
          resolve({ state: "ok", detail: detail + " · transfer size differs from original " + expectedSize + "-byte file; normal when compressed. fetch() transparently decodes it." });
        } else if (expectedSize && numericSize === null) {
          resolve({ state: "warn", detail: detail + " · expected original size " + expectedSize + " bytes; HEAD did not expose Content-Length" });
        } else {
          resolve({ state: "ok", detail: detail + (expectedSize ? " · size matches" : "") });
        }
      }).catch(function (error) {
        if (timer) clearTimeout(timer);
        resolve({ state: "bad", detail: (error && error.name ? error.name + ": " : "") + (error && error.message ? error.message : String(error)) + " · likely CORS, network, or browser sandbox restriction" });
      });
    });
  }

  function decodedBodyProbe(url, expectedSize) {
    return fetch(url, { mode: "cors", cache: "no-store" }).then(function (response) {
      if (!response.ok) throw new Error("HTTP " + response.status);
      var type = response.headers.get("content-type") || "not exposed";
      if (type.toLowerCase().indexOf("text/html") !== -1) throw new Error("Got HTML instead of a file.");
      return response.arrayBuffer().then(function (body) {
        var detail = "GET returned HTTP " + response.status + " · decoded body " + body.byteLength + " bytes · expected " + expectedSize + " bytes · type " + type;
        return { state: body.byteLength === expectedSize ? "ok" : "bad", detail: detail };
      });
    }).catch(function (error) {
      return { state: "bad", detail: error && error.message ? error.message : String(error) };
    });
  }

  function testWorklet() {
    var Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return Promise.resolve({ state: "warn", detail: "AudioContext is unavailable in this browser." });
    var context;
    try { context = new Audio(); }
    catch (error) { return Promise.resolve({ state: "warn", detail: "AudioContext could not be created: " + error.message }); }
    if (!context.audioWorklet || typeof context.audioWorklet.addModule !== "function") {
      if (context.close) context.close();
      return Promise.resolve({ state: "bad", detail: "AudioWorklet API is not available. The game runtime calls audioWorklet.addModule()." });
    }
    return context.audioWorklet.addModule(APP + "audio-worklet.js").then(function () {
      if (context.close) context.close();
      return { state: "ok", detail: "audioWorklet.addModule() loaded the Undertale worklet from GitHub Pages." };
    }).catch(function (error) {
      if (context.close) context.close();
      return { state: "bad", detail: "audioWorklet.addModule() failed: " + (error.message || String(error)) };
    });
  }

  async function run() {
    if (running) return;
    running = true;
    results.innerHTML = "";
    report = [];
    reportBox.value = "";
    setSummary("Running browser checks…");
    var pass = 0, fail = 0, warn = 0;

    function record(label, result) {
      add(label, result.state, result.detail);
      if (result.state === "ok") pass++;
      else if (result.state === "bad") fail++;
      else if (result.state === "warn") warn++;
    }

    var topLevel = window.top === window.self;
    record("Google Sites execution context", {
      state: "ok",
      detail: topLevel ? "This script is running as the top-level document." : "This script is running inside an embed frame (normal for Google Sites). Referrer: " + (document.referrer || "not provided")
    });
    record("Page details", {
      state: "ok",
      detail: "URL " + location.href + " · viewport " + innerWidth + "×" + innerHeight + " · secure context " + isSecureContext + " · visibility " + document.visibilityState
    });

    record("Fetch API", { state: typeof fetch === "function" ? "ok" : "bad", detail: typeof fetch === "function" ? "Available." : "Required to download game files." });
    record("Blob + object URLs", { state: typeof Blob === "function" && !!(window.URL && URL.createObjectURL) ? "ok" : "bad", detail: "Used to combine the split game-data files." });
    record("WebAssembly", { state: typeof WebAssembly === "object" && WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0])) ? "ok" : "bad", detail: "The runtime needs WebAssembly support." });
    record("WebGL 1", { state: !!(function () { try { var c = document.createElement("canvas"); return c.getContext("webgl") || c.getContext("experimental-webgl"); } catch (_) { return null; } })() ? "ok" : "bad", detail: "The game uses a WebGL canvas." });
    record("WebGL 2", { state: !!(function () { try { var c = document.createElement("canvas"); return c.getContext("webgl2"); } catch (_) { return null; } })() ? "ok" : "warn", detail: "WebGL 2 is optional; WebGL 1 is the important check." });
    record("ResizeObserver", { state: typeof ResizeObserver === "function" ? "ok" : "warn", detail: "Used for canvas resizing; browsers without it may still run the game." });
    record("AudioWorklet API", { state: !!((window.AudioContext || window.webkitAudioContext) && (window.AudioContext || window.webkitAudioContext).prototype && "audioWorklet" in (window.AudioContext || window.webkitAudioContext).prototype) ? "ok" : "warn", detail: "Only needed for the game's microphone/audio-capture feature, not normal gameplay." });
    record("Frame sandbox", {
      state: topLevel ? "ok" : "warn",
      detail: topLevel ? "Not inside another frame." : "Embedded frame detected. This is expected in Google Sites; the browser may still restrict APIs inside this frame."
    });

    var urls = [
      ["Current GitHub Pages loader", APP + "embed.js?v=7df370d", null],
      ["Audio worklet", APP + "audio-worklet.js", EXPECTED["audio-worklet.js"]],
      ["Game bootstrap", CDN + "index.js", EXPECTED["index.js"]],
      ["Emscripten runner", CDN + "runner.js", EXPECTED["runner.js"]],
      ["WASM binary", CDN + "runner.wasm", EXPECTED["runner.wasm"]],
      ["Runtime data package", CDN + "runner.data", EXPECTED["runner.data"]]
    ];
    Object.keys(EXPECTED).filter(function (name) { return name.indexOf("game.unx.part") === 0; }).forEach(function (name) {
      urls.push(["Game data " + name, CDN + name, EXPECTED[name]]);
    });

    setSummary("Checking " + urls.length + " asset URLs with HEAD requests…");
    var assetResults = await Promise.all(urls.map(function (item) {
      return headProbe(item[1], item[2]).then(function (result) {
        return { item: item, result: result };
      });
    }));
    assetResults.forEach(function (entry) {
      record(entry.item[0], entry.result);
    });

    setSummary("Checking decoded sizes for the small JavaScript files…");
    var smallFiles = [
      ["Decoded Undertale bootstrap", CDN + "index.js", EXPECTED["index.js"]],
      ["Decoded Emscripten runner", CDN + "runner.js", EXPECTED["runner.js"]],
      ["Decoded audio worklet", APP + "audio-worklet.js", EXPECTED["audio-worklet.js"]]
    ];
    var decodedResults = await Promise.all(smallFiles.map(function (item) {
      return decodedBodyProbe(item[1], item[2]).then(function (result) {
        return { item: item, result: result };
      });
    }));
    decodedResults.forEach(function (entry) { record(entry.item[0], entry.result); });

    setSummary("Testing the exact audio worklet loading call…");
    record("Audio worklet runtime test", await testWorklet());

    var totals = "Completed · " + pass + " passed · " + warn + " warnings · " + fail + " failed";
    setSummary(totals + "\nHEAD transfer sizes can be smaller than original files because CDN compression is automatic. The decoded-body checks verify actual bytes for the small scripts.");
    report.unshift("UNDERTALE DIAGNOSTIC " + VERSION, new Date().toISOString(), "User agent: " + navigator.userAgent, "Referrer: " + (document.referrer || "none"), totals, "");
    reportBox.value = report.join("\n");
    running = false;
  }

  $("run").addEventListener("click", run);
  $("copy").addEventListener("click", function () {
    var value = reportBox.value;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(function () {
        $("copy").textContent = "Copied!";
      }).catch(function () { fallbackCopy(value); });
    } else fallbackCopy(value);
  });
  function fallbackCopy(value) {
    reportBox.focus();
    reportBox.select();
    try {
      var ok = document.execCommand("copy");
      $("copy").textContent = ok ? "Copied!" : "Select report to copy";
    } catch (_) {
      $("copy").textContent = "Select report to copy";
    }
  }
  $("close").addEventListener("click", function () { host.remove(); });

  run().catch(function (error) {
    setSummary("Diagnostic script error: " + (error && error.message ? error.message : String(error)));
  });
})();