(function () {
  "use strict";

  var APP = "https://codemastr67.github.io/slopejs/undertale/";
  var LOG = [];
  var MAX_LOG = 120;
  var startedAt = Date.now();
  var panel = document.createElement("div");

  panel.id = "undertale-runtime-debug-panel";
  panel.style.cssText = "position:fixed!important;top:8px!important;left:8px!important;z-index:2147483647!important;width:min(560px,calc(100vw - 16px))!important;max-height:48vh!important;display:flex!important;flex-direction:column!important;gap:6px!important;padding:10px!important;background:rgba(8,12,18,.97)!important;border:1px solid #64748b!important;border-radius:9px!important;color:#f8fafc!important;font:12px/1.4 monospace!important;box-shadow:0 5px 25px #000b!important;pointer-events:auto!important;overflow:hidden!important;";
  var heading = document.createElement("div");
  heading.textContent = "UNDERTALE RUNTIME DIAGNOSTIC";
  heading.style.cssText = "font-weight:bold!important;color:#93c5fd!important;";
  var buttons = document.createElement("div");
  buttons.style.cssText = "display:flex!important;gap:6px!important;";
  var copy = document.createElement("button");
  copy.textContent = "Copy trace";
  copy.style.cssText = "padding:5px 9px!important;background:#243449!important;color:#fff!important;border:1px solid #64748b!important;border-radius:5px!important;";
  var close = document.createElement("button");
  close.textContent = "Hide";
  close.style.cssText = copy.style.cssText;
  var view = document.createElement("pre");
  view.style.cssText = "margin:0!important;white-space:pre-wrap!important;overflow:auto!important;max-height:40vh!important;color:#e2e8f0!important;font:11px/1.35 monospace!important;";
  buttons.appendChild(copy);
  buttons.appendChild(close);
  panel.appendChild(heading);
  panel.appendChild(buttons);
  panel.appendChild(view);
  document.documentElement.appendChild(panel);

  function log(label, detail) {
    var line = (Date.now() - startedAt) + "ms " + label + (detail ? " | " + detail : "");
    LOG.push(line);
    if (LOG.length > MAX_LOG) LOG.shift();
    view.textContent = LOG.join("\n");
    window.__undertaleRuntimeTrace = LOG.slice();
    console.info("[UT runtime diagnostic]", line);
  }

  function copyText(value) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(function () {
        copy.textContent = "Copied!";
      }).catch(function () {
        view.textContent = value;
        copy.textContent = "Select trace manually";
      });
    } else {
      view.textContent = value;
      copy.textContent = "Select trace manually";
    }
  }

  copy.addEventListener("click", function () { copyText(LOG.join("\n")); });
  close.addEventListener("click", function () { panel.style.display = "none"; });

  log("BOOT", "Diagnostic wrapper loaded inside Google Sites.");
  log("CONTEXT", "href=" + location.href + " | referrer=" + (document.referrer || "none") + " | viewport=" + innerWidth + "x" + innerHeight);

  window.addEventListener("error", function (event) {
    var detail = event && event.message ? event.message : "resource error";
    if (event && event.filename) detail += " | " + event.filename + ":" + event.lineno;
    if (event && event.target && (event.target.src || event.target.href)) detail = "resource failed: " + (event.target.src || event.target.href);
    log("WINDOW ERROR", detail);
  }, true);

  window.addEventListener("unhandledrejection", function (event) {
    var reason = event && event.reason;
    log("UNHANDLED REJECTION", reason && reason.stack ? reason.stack : String(reason));
  });

  var originalFetch = window.fetch.bind(window);
  window.fetch = function (input, options) {
    var url = input instanceof Request ? input.url : String(input);
    var isGame = url.indexOf("game.unx") !== -1;
    var isKnownAsset = /undertale|runner\.(data|wasm|js)|index\.js|audio-worklet/i.test(url);
    if (isKnownAsset) log("FETCH START", url);
    return originalFetch(input, options).then(function (response) {
      if (isKnownAsset) {
        log("FETCH RESULT", response.status + " | " + (response.headers.get("content-type") || "?") + " | " + url);
      }
      return response;
    }).catch(function (error) {
      if (isKnownAsset || isGame) log("FETCH FAILED", url + " | " + (error.message || String(error)));
      throw error;
    });
  };

  var originalOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url) {
    var target = String(url);
    if (target.indexOf("game.unx") !== -1) {
      log("GAME DATA XHR OPEN", method + " " + target);
      this.addEventListener("load", function () {
        log("GAME DATA XHR LOAD", "HTTP " + this.status + " | responseType=" + this.responseType + " | bytes=" + (this.response && this.response.byteLength ? this.response.byteLength : "?"));
      });
      this.addEventListener("error", function () { log("GAME DATA XHR ERROR", target); });
      this.addEventListener("abort", function () { log("GAME DATA XHR ABORT", target); });
    }
    return originalOpen.apply(this, arguments);
  };

  var originalConsoleError = console.error.bind(console);
  console.error = function () {
    try { log("CONSOLE ERROR", Array.prototype.slice.call(arguments).map(String).join(" ")); } catch (_) {}
    return originalConsoleError.apply(console, arguments);
  };

  var lastModule = null;
  var lastDeps = null;
  var wrapped = false;

  function wrapModule(module) {
    if (!module || module === lastModule) return;
    lastModule = module;
    log("MODULE FOUND", "keys=" + Object.keys(module).slice(0, 45).join(","));
    if (Array.isArray(module.arguments)) {
      log("MODULE ARGS", "Google Sites URL arguments were " + JSON.stringify(module.arguments) + "; clearing them.");
      module.arguments = [];
    }

    function wrap(name, handler) {
      var original = module[name];
      if (typeof original !== "function") return;
      module[name] = function () {
        try { handler.apply(module, arguments); } catch (_) {}
        return original.apply(module, arguments);
      };
    }

    wrap("setStatus", function (message) {
      if (message !== undefined && message !== null && String(message)) log("ENGINE STATUS", String(message));
    });
    wrap("print", function (message) {
      if (message !== undefined && message !== null && String(message)) log("ENGINE PRINT", String(message));
    });
    wrap("printErr", function (message) {
      if (message !== undefined && message !== null && String(message)) log("ENGINE STDERR", String(message));
    });
    wrap("monitorRunDependencies", function (left) {
      if (left !== lastDeps) {
        lastDeps = left;
        log("DEPENDENCIES", String(left) + " remaining");
      }
    });
    wrap("onAbort", function (reason) {
      log("EMSCRIPTEN ABORT", String(reason || "no reason supplied"));
    });

    var previousInit = module.onRuntimeInitialized;
    module.onRuntimeInitialized = function () {
      log("RUNTIME INITIALIZED", "Emscripten onRuntimeInitialized fired.");
      if (typeof previousInit === "function") return previousInit.apply(module, arguments);
    };

    module.postRun = module.postRun || [];
    module.postRun.push(function () { log("POST RUN", "Emscripten postRun callback fired."); });
    wrapped = true;
  }

  var poll = setInterval(function () {
    if (window.Module && window.Module !== lastModule) wrapModule(window.Module);
    if (window.__undertaleStage) {
      var stage = String(window.__undertaleStage);
      if (stage !== window.__undertaleLastLoggedStage) {
        window.__undertaleLastLoggedStage = stage;
        log("LOADER STAGE", stage);
      }
    }
    if (window.__undertaleReady) {
      log("GAME READY", "The engine entered its main loop.");
      clearInterval(poll);
      return;
    }
    if (window.__undertaleRunnerScriptLoaded && !window.__undertaleRunnerSeen) {
      window.__undertaleRunnerSeen = true;
      log("RUNNER LOADED", "runner.js script finished loading; waiting for Emscripten.");
    }
  }, 100);

  setTimeout(function () {
    var module = window.Module || {};
    var canvas = document.getElementById("canvas");
    var status = document.getElementById("status");
    log("120 SECOND SNAPSHOT", JSON.stringify({
      loaderStage: window.__undertaleStage || "not exposed",
      runnerScriptLoaded: !!window.__undertaleRunnerScriptLoaded,
      moduleFound: !!window.Module,
      hooksWrapped: wrapped,
      calledRun: module.calledRun,
      runtimeInitialized: module.runtimeInitialized,
      runDependencies: module.runDependencies,
      totalDependencies: module.totalDependencies,
      arguments: module.arguments,
      canvas: canvas ? {
        width: canvas.width,
        height: canvas.height,
        display: getComputedStyle(canvas).display,
        opacity: getComputedStyle(canvas).opacity
      } : null,
      status: status ? status.textContent : "no status element"
    }));
    log("NEXT", "Copy this trace and send it back. Do not close the embed before copying.");
  }, 120000);

  var script = document.createElement("script");
  script.src = APP + "embed.js?v=debug-1";
  script.async = false;
  script.onload = function () { log("LOADER SCRIPT", "The game loader script itself finished loading."); };
  script.onerror = function () { log("LOADER SCRIPT FAILED", "Could not load embed.js."); };
  document.head.appendChild(script);
})();