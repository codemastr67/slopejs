(function () {
  "use strict";

  var loader = document.currentScript;
  if (!loader) return;

  var pageUrl = loader.getAttribute("data-page");
  var gameTitle = loader.getAttribute("data-title") || "Web game";
  var defaultFallback = pageUrl;
  var rawPrefix = "https://raw.githubusercontent.com/codemastr67/slopejs/main/";
  if (pageUrl && pageUrl.indexOf(rawPrefix) === 0) {
    defaultFallback = "https://codemastr67.github.io/slopejs/" +
      pageUrl.slice(rawPrefix.length).replace(/index\.html(?:\?.*)?$/, "");
  }
  var fallbackUrl = loader.getAttribute("data-fallback") || defaultFallback;
  var body = document.body;

  function showMessage(message, error) {
    body.innerHTML = "";
    body.style.cssText = "margin:0!important;padding:0!important;min-height:100vh!important;background:#111!important;color:#fff!important;font:16px Arial,sans-serif!important;display:flex!important;align-items:center!important;justify-content:center!important;";
    var panel = document.createElement("div");
    panel.style.cssText = "box-sizing:border-box;width:min(680px,92vw);padding:24px;border:1px solid #555;border-radius:12px;background:#1d1d1d;text-align:center;line-height:1.5;";
    var heading = document.createElement("h2");
    heading.textContent = gameTitle + (error ? " — couldn't embed" : "");
    heading.style.cssText = "margin:0 0 12px;font-size:22px;";
    var detail = document.createElement("p");
    detail.textContent = message;
    detail.style.cssText = "margin:0 0 18px;color:#ddd;overflow-wrap:anywhere;";
    panel.appendChild(heading);
    panel.appendChild(detail);
    if (fallbackUrl) {
      var link = document.createElement("a");
      link.href = fallbackUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Open " + gameTitle;
      link.style.cssText = "display:inline-block;padding:11px 18px;border-radius:8px;background:#fff;color:#111;text-decoration:none;font-weight:bold;";
      panel.appendChild(link);
    }
    body.appendChild(panel);
  }

  function absoluteUrl(value, base) {
    try { return new URL(value, base).href; }
    catch (_) { return value; }
  }

  async function loadGame() {
    if (!pageUrl) throw new Error("The embed is missing its data-page URL.");
    var response = await fetch(pageUrl, { mode: "cors", cache: "no-cache" });
    if (!response.ok) throw new Error("The game page returned HTTP " + response.status + ".");
    var html = await response.text();
    var source = new DOMParser().parseFromString(html, "text/html");
    var sourceBase = source.querySelector("base[href]");
    var baseHref = sourceBase
      ? absoluteUrl(sourceBase.getAttribute("href"), pageUrl)
      : absoluteUrl(".", pageUrl);

    document.title = source.title || gameTitle;

    // Load the original page's asset directory into this document. This
    // injects the game's own markup and scripts; it does not create an iframe.
    document.head.querySelectorAll("base").forEach(function (node) { node.remove(); });
    var base = document.createElement("base");
    base.href = baseHref;
    document.head.prepend(base);

    Array.from(source.documentElement.attributes).forEach(function (attribute) {
      document.documentElement.setAttribute(attribute.name, attribute.value);
    });

    var stylePromises = [];
    Array.from(source.head.children).forEach(function (node) {
      var tag = node.tagName.toLowerCase();
      if (tag === "base" || tag === "title" || tag === "script") return;
      var clone = document.importNode(node, true);
      if (tag === "link" && clone.getAttribute("href")) {
        clone.href = absoluteUrl(clone.getAttribute("href"), baseHref);
        if ((clone.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes("stylesheet")) {
          stylePromises.push(new Promise(function (resolve) {
            clone.onload = resolve;
            clone.onerror = resolve;
          }));
        }
      }
      document.head.appendChild(clone);
    });

    Array.from(source.body.attributes).forEach(function (attribute) {
      body.setAttribute(attribute.name, attribute.value);
    });

    var fragment = document.createDocumentFragment();
    Array.from(source.body.childNodes).forEach(function (node) {
      if (node.nodeType === 1 && node.tagName === "SCRIPT") return;
      fragment.appendChild(document.importNode(node, true));
    });
    body.replaceChildren(fragment);

    await Promise.all(stylePromises);

    // Skip ad delivery while keeping common ad-break hooks harmless.
    window.adsbygoogle = window.adsbygoogle || [];
    if (typeof window.adBreak !== "function") window.adBreak = function () {};
    if (typeof window.adConfig !== "function") window.adConfig = function () {};

    var scripts = Array.from(source.querySelectorAll("script"));
    for (var i = 0; i < scripts.length; i++) {
      var oldScript = scripts[i];
      var src = oldScript.getAttribute("src") || "";
      if (/googlesyndication|doubleclick|adsbygoogle/i.test(src)) continue;

      var script = document.createElement("script");
      Array.from(oldScript.attributes).forEach(function (attribute) {
        if (attribute.name === "src" || attribute.name === "async" || attribute.name === "defer") return;
        script.setAttribute(attribute.name, attribute.value);
      });

      if (src) {
        script.src = absoluteUrl(src, baseHref);
        script.async = false;
        await new Promise(function (resolve, reject) {
          script.onload = resolve;
          script.onerror = function () { reject(new Error("Could not load game script: " + script.src)); };
          body.appendChild(script);
        });
      } else {
        script.textContent = oldScript.textContent || "";
        body.appendChild(script);
      }
    }

    // Re-fire load after the original page's scripts have registered handlers.
    window.dispatchEvent(new Event("load"));
    body.dispatchEvent(new Event("load"));
  }

  showMessage("Loading the playable game…", false);
  loadGame().catch(function (error) {
    console.error("[Game embed] " + gameTitle, error);
    showMessage(error && error.message ? error.message : String(error), true);
  });
})();