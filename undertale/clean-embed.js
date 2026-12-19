(function () {
  "use strict";

  // Silent production companion to the known-working diagnostic launcher.
  // Keep the same Module hooks/timing, but do not create a diagnostic panel.
  var APP = "https://codemastr67.github.io/slopejs/undertale/";
  var lastModule = null;
  var lastDeps = null;
  var wrapped = false;

  function wrapModule(module) {
    if (!module || module === lastModule) return;
    lastModule = module;

    if (Array.isArray(module.arguments)) module.arguments = [];

    function wrap(name) {
      var original = module[name];
      if (typeof original !== "function") return;
      module[name] = function () {
        return original.apply(module, arguments);
      };
    }

    wrap("setStatus");
    wrap("print");
    wrap("printErr");
    wrap("monitorRunDependencies");
    wrap("onAbort");

    var previousInit = module.onRuntimeInitialized;
    module.onRuntimeInitialized = function () {
      if (typeof previousInit === "function") return previousInit.apply(module, arguments);
    };

    module.postRun = module.postRun || [];
    module.postRun.push(function () {});
    wrapped = true;
  }

  var poll = setInterval(function () {
    if (window.Module && window.Module !== lastModule) wrapModule(window.Module);
    if (window.__undertaleReady) {
      clearInterval(poll);
      return;
    }
    // If Module has been hooked and the runner is loaded, keep polling until
    // the game enters its main loop, matching the diagnostic launcher's timing.
  }, 100);

  var script = document.createElement("script");
  script.src = APP + "embed.js?v=clean-game-3";
  script.async = false;
  document.head.appendChild(script);
})();