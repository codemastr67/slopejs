/* WorldGuessr direct-code embed.
   Loads the local static build from this GitHub Pages folder.
   It does not create an iframe or load the publisher's website. */
(() => {
  "use strict";

  const BASE = "https://codemastr67.github.io/slopejs/worldguessr/";
  const root = document.getElementById("worldguessr-root");
  if (!root || root.dataset.worldguessrStarted === "1") return;
  root.dataset.worldguessrStarted = "1";
  root.style.cssText = "position:relative;width:100%;height:80vh;min-height:650px;overflow:hidden;background:#000";

  const absolute = (value) => {
    if (typeof value !== "string") return value;
    if (/^\/(?!\/)/.test(value)) return BASE.replace(/\/$/, "") + value;
    return value;
  };
  const rewriteCss = (value) => String(value).replace(/url\((['"]?)(\/(?!\/)[^)'"]+)\1\)/gi,
    (_match, _quote, path) => 'url("' + absolute(path) + '")');

  // Resolve root-relative asset paths against this project folder, not the
  // Google Sites page hosting the embed.
  const nativeFetch = window.fetch.bind(window);
  window.fetch = (input, init) => {
    if (typeof Request !== "undefined" && input instanceof Request) {
      const url = absolute(input.url);
      if (url !== input.url) input = new Request(url, input);
    } else {
      input = absolute(input);
    }
    return nativeFetch(input, init);
  };

  const nativeOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function(method, url, ...args) {
    return nativeOpen.call(this, method, absolute(url), ...args);
  };

  const nativeSetAttribute = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function(name, value) {
    const key = String(name).toLowerCase();
    if (key === "src" || key === "poster" || key === "srcset") {
      value = key === "srcset"
        ? String(value).split(",").map(part => {
            const bits = part.trim().split(/\s+/);
            bits[0] = absolute(bits[0]);
            return bits.join(" ");
          }).join(", ")
        : absolute(value);
    }
    return nativeSetAttribute.call(this, name, value);
  };

  function patchProperty(proto, property) {
    if (!proto) return;
    const descriptor = Object.getOwnPropertyDescriptor(proto, property);
    if (!descriptor || !descriptor.set || !descriptor.get || descriptor.configurable === false) return;
    Object.defineProperty(proto, property, {
      configurable: true,
      enumerable: descriptor.enumerable,
      get() { return descriptor.get.call(this); },
      set(value) { descriptor.set.call(this, absolute(value)); }
    });
  }
  patchProperty(HTMLImageElement.prototype, "src");
  patchProperty(HTMLMediaElement.prototype, "src");
  patchProperty(HTMLSourceElement.prototype, "src");
  patchProperty(HTMLScriptElement.prototype, "src");
  patchProperty(HTMLLinkElement.prototype, "href");

  const styleProto = window.CSSStyleDeclaration && CSSStyleDeclaration.prototype;
  if (styleProto) {
    const setProperty = styleProto.setProperty;
    styleProto.setProperty = function(name, value, priority) {
      return setProperty.call(this, name, rewriteCss(value), priority);
    };
    const cssText = Object.getOwnPropertyDescriptor(styleProto, "cssText");
    if (cssText && cssText.set && cssText.configurable !== false) {
      Object.defineProperty(styleProto, "cssText", {
        configurable: true,
        enumerable: cssText.enumerable,
        get() { return cssText.get.call(this); },
        set(value) { cssText.set.call(this, rewriteCss(value)); }
      });
    }
  }

  function showError(error) {
    console.error("[WorldGuessr embed]", error);
    root.innerHTML = "";
    const box = document.createElement("div");
    box.style.cssText = "padding:18px;color:#fff;background:#361919;font:14px/1.5 monospace;white-space:pre-wrap";
    box.textContent = "WorldGuessr could not start.\n" + (error && error.message ? error.message : String(error));
    root.appendChild(box);
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = false;
      script.onload = resolve;
      script.onerror = () => reject(new Error("Could not load " + src));
      document.body.appendChild(script);
    });
  }

  async function start() {
    try {
      const response = await nativeFetch(BASE + "index.html", { cache: "no-store" });
      if (!response.ok) throw new Error("Could not load the local game shell (HTTP " + response.status + ").");
      const html = await response.text();
      const source = new DOMParser().parseFromString(html, "text/html");
      const app = source.getElementById("__next");
      const data = source.getElementById("__NEXT_DATA__");
      if (!app || !data) throw new Error("The hosted Next.js page shell is incomplete.");

      document.documentElement.lang = "en";
      document.documentElement.classList.add("notranslate");
      document.body.classList.add("mainBody", "notranslate");
      document.body.setAttribute("translate", "no");

      root.replaceChildren(app.cloneNode(true));

      const nextData = JSON.parse(data.textContent);
      nextData.assetPrefix = BASE.replace(/\/$/, "");
      nextData.basePath = "";
      const dataScript = document.createElement("script");
      dataScript.id = "__NEXT_DATA__";
      dataScript.type = "application/json";
      dataScript.textContent = JSON.stringify(nextData);
      root.appendChild(dataScript);

      for (const original of source.querySelectorAll('link[rel="stylesheet"]')) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = absolute(original.getAttribute("href"));
        document.head.appendChild(link);
      }

      const scripts = [...source.querySelectorAll("script[src]")].filter(s => !s.noModule);
      for (const original of scripts) {
        const src = absolute(original.getAttribute("src"));
        await loadScript(src);
      }
      root.dataset.worldguessrReady = "1";
    } catch (error) {
      showError(error);
    }
  }

  start();
})();