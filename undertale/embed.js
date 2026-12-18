(function () {
  "use strict";

  var BASE = "https://cdn.jsdelivr.net/gh/frogiee1certified/web-port@main/undertale/";
  var APP_BASE = "https://codemastr67.github.io/slopejs/undertale/";
  var PART_SIZES = [19295165, 19295165, 19295165, 19295165, 19295165, 19295165, 19295159];
  var PART_COUNT = PART_SIZES.length;
  var body = document.body;

  document.title = "UNDERTALE";

  var base = document.querySelector("base[data-undertale-base]") || document.querySelector("base");
  if (!base) {
    base = document.createElement("base");
    document.head.prepend(base);
  }
  base.setAttribute("data-undertale-base", "");
  // runner.js calls audioWorklet.addModule("audio-worklet.js") directly;
  // that relative URL does not pass through Module.locateFile().
  // Use this repo as the document base so that request reaches our real copy.
  base.href = APP_BASE;

  var style = document.createElement("style");
  style.textContent = "@-webkit-keyframes rotation {\n        from {\n          -webkit-transform: rotate(0deg);\n        }\n\n        to {\n          -webkit-transform: rotate(360deg);\n        }\n      }\n\n      @-moz-keyframes rotation {\n        from {\n          -moz-transform: rotate(0deg);\n        }\n\n        to {\n          -moz-transform: rotate(360deg);\n        }\n      }\n\n      @-o-keyframes rotation {\n        from {\n          -o-transform: rotate(0deg);\n        }\n\n        to {\n          -o-transform: rotate(360deg);\n        }\n      }\n\n      @keyframes rotation {\n        from {\n          transform: rotate(0deg);\n        }\n\n        to {\n          transform: rotate(360deg);\n        }\n      }\n\n      html {\n        background: #FFFFFF;\n      }\n\n      body {\n        font-family: arial;\n        margin: 0;\n        padding: 0;\n        min-height: 100vh;\n        min-height: -webkit-fill-available;\n        min-height: fill-available;\n        min-height: 100vh; /* Otherwise contents can be covered by an address bar in Safari on iOS 15 */\n        min-width: 100vw;\n        background: radial-gradient(\n          56.63% 56.63% at 50% 43.37%,\n          transparent 0%,\n          transparent 100%\n        );\n\t\tbackground-color: black;\n        display: flex;\n        flex-direction: column;\n        overflow-x: hidden;\n\t\tplace-items: center;\n      }\n\n      body.scrollingDisabled {\n        overflow: hidden;\n      }\n\n      .emscripten {\n        padding-right: 0;\n        display: block;\n      }\n\n      div.emscripten {\n        text-align: center;\n\t\tfont-family: \"Lucida Console\", Monaco, monospace;\n      }\n\n      /* the canvas *must not* have any border or padding, or mouse coords will be wrong */\n      canvas.emscripten {\n        display: none;\n        background-color: black;\n        position: flex;\n        transition: opacity 5s ease-in;\n        -webkit-transition: opacity 5s ease-in;\n        opacity: 0;\n        filter: blur(0) grayscale(0);\n        image-rendering: optimizeSpeed;             /* Older versions of FF          */\n        image-rendering: -moz-crisp-edges;          /* FF 6.0+                       */\n        image-rendering: -webkit-optimize-contrast; /* Safari                        */\n        image-rendering: -o-crisp-edges;            /* OS X & Windows Opera (12.02+) */\n        image-rendering: pixelated;                 /* Awesome future-browsers       */\n        -ms-interpolation-mode: nearest-neighbor;   /* IE                            */\n      }\n\n      canvas.active {\n        animation-name: fadeIn;\n        animation-duration: 2s;\n        opacity: 1;\n      }\n\n      canvas.paused {\n        animation-name: blur;\n        animation-duration: 0.5s;\n        filter: blur(2px) grayscale(1);\n      }\n\n      canvas.unpaused {\n        animation-name: none;\n      }\n\n      canvas.animatedSizeTransitions {\n        transition: width 0.3s ease, height 0.3s ease;\n      }\n\n      @keyframes fadeIn {\n        0% {\n          opacity: 0;\n        }\n\n        100% {\n          opacity: 1;\n        }\n      }\n\n      @keyframes blur {\n        0% {\n          filter: blur(0) grayscale(0);\n        }\n\n        100% {\n          filter: blur(2px) grayscale(1);\n        }\n      }\n\n      .spinner {\n        height: 30px;\n        width: 30px;\n\n        -webkit-animation: rotation 0.8s linear infinite;\n        -moz-animation: rotation 0.8s linear infinite;\n        -o-animation: rotation 0.8s linear infinite;\n        animation: rotation 0.8s linear infinite;\n\n        border: 5px solid #bdff00;\n        border-top: 5px solid #719900;\n        border-radius: 100%;\n      }\n\n      #status {\n        display: inline-block;\n        vertical-align: top;\n        font-weight: bold;\n        color: white;\n      }\n\n      #progress {\n        width: 250px;\n        height: 10px;\n        -webkit-appearance: none;\n        appearance: none;\n        padding: 5px;\n      }\n\n      /* Determines the style of the background of the progress bar */\n      progress[value]::-webkit-progress-bar {\n        background-color: #8492a6;\n        height: 10px;\n        border-radius: 15px;\n      }\n      /* Determines the style of the completed part of the progress bar */\n      progress[value]::-webkit-progress-value {\n        background-image: -webkit-linear-gradient(left, #719900, #bdff00);\n        height: 10px;\n        border-radius: 15px;\n      }\n\n      div.loading {\n        position: absolute;\n        top: 0;\n        bottom: 0;\n        left: 0;\n        right: 0;\n        display: flex;\n        flex-direction: column;\n        justify-content: center;\n        align-items: center;\n        pointer-events: none;\n      }\n      div.loading > * {\n        padding: 10px;\n        margin: 10px;\n      }\n\n      .output-container {\n        text-align: center;\n        margin-top: auto;\n      }\n      .output-button {\n        border: none;\n        width: 200px;\n        height: 25px;\n        margin: 5px;\n        border-radius: 5px;\n        cursor: pointer;\n        background-color: black;\n        color: white;\n\t\toutline-color: #20c20e;\n\t\toutline-style: dashed;\n        font-family: \"Lucida Console\", Monaco, monospace;\n      }\n\n      #output {\n        display: none;\n        height: 200px;\n        background-color: black;\n        color: white;\n        font-family: \"Lucida Console\", Monaco, monospace;\n        outline: none;\n        border: none;\n        padding: 0;\n        width: 100%;\n      }\n\n      #message-container {\n        display: none;\n        min-height: 50px;\n        background-color: rgba(20, 20, 20, 0.5);\n        outline: none;\n        border: none;\n        padding: 0;\n        width: 100%;\n        position: absolute;\n        top: 0;\n      }\n\n      #messages {\n        margin-left: 50px;\n        color: white;\n        font-family: \"Lucida Console\", Monaco, monospace;\n        outline: none;\n        border: none;\n        padding: 0;\n      }\n\n      img.qrCode {\n         opacity: 1.0;\n         width: 50%;\n         height: 50%;\n      }\n\n      #pauseMenuContainer {\n        position: absolute;\n        top: 0;\n        bottom: 0;\n        left: 0;\n        right: 0;\n        display: flex;\n        justify-content: center;\n        align-items: center;\n      }\n\n      #pauseMenuContainer[hidden] {\n        display: none !important;\n        opacity: 0;\n      }\n\n      #pauseMenuBorder {\n        background: linear-gradient(135deg, #FA1E4E, transparent 40%);\n        padding: 1px;\n        border-radius: 4px;\n        clip-path: polygon(10.5px 0, 100% 0, 100% 100%, 0 100%, 0 10.5px);\n        width: 70vw;\n        max-width: 400px;\n      }\n\n      #pauseMenu {\n        display: flex;\n        flex-direction: column;\n        padding: 60px 30px 60px 30px;\n        background: linear-gradient(180deg, #2E273F 16.15%, rgba(46, 39, 63, 0.79) 56.25%, #2E273F 91.15%);\n        border-radius: 4px;\n        clip-path: polygon(10px 0, 100% 0, 100% 100%, 0 100%, 0 10px);\n        animation-name: fadeIn;\n        animation-duration: 0.5s;\n        opacity: 1;\n      }\n\n      #pauseMenu button {\n        font-weight: 500;\n        font-size: 17px;\n        color: white;\n        background: #FA1E4E;\n        border: 1px solid #FA1E4E;\n        border-radius: 6px;\n        padding: 12px 24px;\n        margin: 5px 0;\n        -webkit-user-select: none;\n        user-select: none;\n      }\n\n      #pauseMenu button#quitButton {\n        background: #FA1E4E40;\n      }\n\n      #pauseMenu button:hover {\n        filter: brightness(1.15);\n      }\n\n      #pauseMenu button:active {\n        filter: brightness(0.85);\n      }\n\n      #pauseMenu button[hidden] {\n        display: none;\n      }\nhtml, body {\n  width: 100% !important;\n  height: 100% !important;\n  min-width: 0 !important;\n  min-height: 100% !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  overflow: hidden !important;\n}\nbody {\n  box-sizing: border-box !important;\n}\ncanvas#canvas {\n  max-width: 100vw !important;\n}\n";
  document.head.appendChild(style);

  body.innerHTML = "<canvas\n      class=\"emscripten\"\n      id=\"canvas\"\n      oncontextmenu=\"event.preventDefault()\"\n      tabindex=\"-1\"\n    >\n    </canvas>\n    <div id=\"pauseMenuContainer\" hidden>\n      <div id=\"pauseMenuBorder\">\n        <div id=\"pauseMenu\">\n          <button id=\"resumeButton\" onclick=\"resume()\">\n            Resume\n          </button>\n          <button id=\"quitButton\" onclick=\"quitIfSupported()\">\n            Quit\n          </button>\n        </div>\n        </div>\n    </div>\n    <div class=\"loading\">\n      <div class=\"spinner\" id=\"spinner\"></div>\n      <div class=\"emscripten\" id=\"status\">Downloading...</div>\n\n      <progress value=\"0\" max=\"100\" id=\"progress\" hidden=\"1\"></progress>\n    </div>\n\n    <div id=\"message-container\">\n      <div id=\"messages\">\n      </div>\n    </div>";
  body.style.cssText = "margin:0!important;padding:0!important;width:100%!important;height:100%!important;min-height:100%!important;background:#000!important;overflow:hidden!important;";

  var status = document.getElementById("status");
  var spinner = document.getElementById("spinner");
  var progress = document.getElementById("progress");
  var failed = false;

  function showError(message) {
    if (failed) return;
    failed = true;
    if (spinner) spinner.style.display = "none";
    if (progress) progress.hidden = true;
    if (status) {
      status.textContent = "UNDERTALE ERROR: " + message;
      status.style.cssText = "display:block!important;max-width:90vw!important;padding:12px!important;background:#260000!important;color:#fff!important;white-space:normal!important;overflow-wrap:anywhere!important;text-align:center!important;";
    }
    console.error("[Undertale embed]", message);
  }

  function setStage(message) {
    window.__undertaleStage = message;
    if (!failed && status) status.textContent = message;
    console.info("[Undertale embed]", message);
  }

  function loadScript(url) {
    setStage("Loading " + url.split("/").pop() + "…");
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = url;
      script.async = false;
      script.onload = resolve;
      script.onerror = function () {
        reject(new Error("Could not load " + url));
      };
      body.appendChild(script);
    });
  }

  async function loadRuntimeBinary(name, expectedSize) {
    setStage("Downloading " + name + "…");
    var response = await fetch(BASE + name, { mode: "cors", cache: "force-cache" });
    if (!response.ok) throw new Error(name + " returned HTTP " + response.status + ".");
    var contentType = (response.headers.get("content-type") || "").toLowerCase();
    if (contentType.indexOf("text/html") !== -1) throw new Error(name + " returned HTML instead of binary data.");
    var buffer = await response.arrayBuffer();
    if (buffer.byteLength !== expectedSize) {
      throw new Error(name + " had " + buffer.byteLength + " bytes; expected " + expectedSize + ".");
    }
    return buffer;
  }

  async function mergeGameData() {
    var buffers = [];
    for (var i = 1; i <= PART_COUNT; i++) {
      if (status) status.textContent = "Downloading Undertale game data (" + i + "/" + PART_COUNT + ")…";
      var url = BASE + "game.unx.part" + i;
      var response = await fetch(url, { mode: "cors", cache: "force-cache" });
      if (!response.ok) throw new Error("Game data part " + i + " returned HTTP " + response.status + ".");
      var contentType = (response.headers.get("content-type") || "").toLowerCase();
      if (contentType.indexOf("text/html") !== -1) {
        throw new Error("Game data part " + i + " returned HTML instead of binary data.");
      }
      var chunk = await response.arrayBuffer();
      if (chunk.byteLength !== PART_SIZES[i - 1]) {
        throw new Error("Game data part " + i + " had " + chunk.byteLength + " bytes; expected " + PART_SIZES[i - 1] + ".");
      }
      buffers.push(chunk);
    }
    return URL.createObjectURL(new Blob(buffers, { type: "application/octet-stream" }));
  }

  function installGameDataRedirect(gameDataUrl) {
    window.gameUnxUrl = gameDataUrl;

    function isGameDataUrl(input) {
      var value = input instanceof Request ? input.url : String(input);
      return value.indexOf("game.unx") !== -1;
    }

    var originalFetch = window.fetch.bind(window);
    window.fetch = function (input, options) {
      if (isGameDataUrl(input)) {
        input = input instanceof Request ? new Request(gameDataUrl, input) : gameDataUrl;
      }
      return originalFetch(input, options);
    };

    var originalOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url) {
      var args = Array.prototype.slice.call(arguments, 2);
      if (isGameDataUrl(url)) url = gameDataUrl;
      return originalOpen.apply(this, [method, url].concat(args));
    };
  }

  // Capture-phase error handling also sees failed scripts, worklets and other
  // resource loads (ordinary error listeners do not receive those events).
  window.addEventListener("error", function (event) {
    if (event && event.target && (event.target.src || event.target.href)) {
      showError("Resource failed to load: " + (event.target.src || event.target.href));
      return;
    }
    if (event && event.message) showError(event.message);
  }, true);

  window.addEventListener("unhandledrejection", function (event) {
    var reason = event && event.reason;
    showError("Unhandled startup promise: " + (reason && reason.message ? reason.message : String(reason || "unknown error")));
  });

  async function startGame() {
    try {
      var gameDataUrl = await mergeGameData();
      installGameDataRedirect(gameDataUrl);

      setStage("Starting Undertale runtime…");
      await loadScript(BASE + "index.js");
      if (!window.Module) throw new Error("Undertale index.js did not create its Module runtime.");

      // Match the working diagnostic launcher: discard Google Sites host query args.
      if (Array.isArray(window.Module.arguments)) window.Module.arguments = [];

      // Preload and size-check Emscripten binaries, then hand them to the runtime
      // directly. This avoids a second independent relative-URL lookup inside runner.js.
      var runnerData = await loadRuntimeBinary("runner.data", 11528658);
      var runnerWasm = await loadRuntimeBinary("runner.wasm", 5467754);

      // Emscripten loads the data package and WASM relative to Module.locateFile.
      // Keep runtime requests on the CDN base; the audio worklet is hosted in this repo.
      var module = window.Module;
      var canvas = document.getElementById("canvas");
      var loading = document.querySelector(".loading");
      module.locateFile = function (path) {
        var file = String(path);
        if (file === "audio-worklet.js") return APP_BASE + file;
        if (file.charAt(0) === "/") file = file.slice(1);
        return BASE + file;
      };
      module.getPreloadedPackage = function (url) {
        return String(url).slice(-"runner.data".length) === "runner.data" ? runnerData : null;
      };
      module.wasmBinary = new Uint8Array(runnerWasm);

      function revealCanvas() {
        if (!canvas) return;
        canvas.style.display = "block";
        canvas.style.opacity = "1";
        canvas.classList.add("active");
        if (loading) loading.style.display = "none";
      }

      // The original canvas CSS starts at opacity:0. Make sure it cannot remain
      // invisible after Emscripten clears the loading status or starts its loop.
      var originalSetStatus = module.setStatus;
      module.setStatus = function (message) {
        if (message === "") revealCanvas();
        setStage(message ? "Engine: " + message : "Engine initialized; waiting for the first frame…");
        if (typeof originalSetStatus === "function") return originalSetStatus.apply(module, arguments);
      };

      var originalPrint = module.print;
      module.print = function (message) {
        if (typeof originalPrint === "function") originalPrint.apply(module, arguments);
        if (String(message || "") === "Entering main loop.") {
          revealCanvas();
          setStage("Undertale is running.");
          window.__undertaleReady = true;
        }
      };

      // Surface Emscripten aborts and runtime errors inside Google Sites.
      var originalAbort = module.onAbort;
      module.onAbort = function (reason) {
        showError("Emscripten aborted: " + String(reason || "unknown reason"));
        if (typeof originalAbort === "function") originalAbort.apply(module, arguments);
      };

      var originalPrintErr = module.printErr;
      module.printErr = function (message) {
        if (typeof originalPrintErr === "function") originalPrintErr.apply(module, arguments);
        var value = String(message || "");
        if (/error|failed|abort|exception|unreachable|networkerror/i.test(value)) showError("Runtime: " + value);
      };

      await loadScript(BASE + "runner.js");
      window.__undertaleRunnerScriptLoaded = true;
    } catch (error) {
      showError(error && error.message ? error.message : String(error));
    }
  }

  if (!window.fetch || !window.URL || !window.Blob) {
    showError("This browser does not support the required game-loading features.");
    return;
  }

  startGame();
})();