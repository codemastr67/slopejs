(function () {
  "use strict";
  var current = document.currentScript;
  var base = current && current.src ? new URL("./", current.src).href : "https://codemastr67.github.io/slopejs/warera/";
  fetch(base + "index.html", { cache: "no-store", credentials: "omit" })
    .then(function (response) {
      if (!response.ok) throw new Error("Could not load the local War Era page (" + response.status + ").");
      return response.text();
    })
    .then(function (page) {
      document.open();
      document.write(page);
      document.close();
    })
    .catch(function (error) {
      document.body.innerHTML = "";
      var panel = document.createElement("div");
      panel.style.cssText = "box-sizing:border-box;min-height:100vh;padding:24px;background:#101719;color:#f4f7f7;font:15px/1.5 system-ui,sans-serif";
      panel.textContent = "War Era embed could not start: " + error.message;
      document.body.appendChild(panel);
    });
})();