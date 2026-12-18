(function () {
  "use strict";

  var STEP = 8;
  var DAMAGE_PER_HIT = 4;
  var INVULNERABLE_MS = 800;
  var invulnerableUntil = 0;
  var lastHurtMessageUntil = 0;

  function directionFor(event) {
    var code = event.code || "";
    var key = (event.key || "").toLowerCase();
    var legacy = event.keyCode || event.which;

    if (code === "ArrowLeft" || code === "KeyA" || key === "arrowleft" || key === "a" || legacy === 37 || legacy === 65) return [-1, 0];
    if (code === "ArrowRight" || code === "KeyD" || key === "arrowright" || key === "d" || legacy === 39 || legacy === 68) return [1, 0];
    if (code === "ArrowUp" || code === "KeyW" || key === "arrowup" || key === "w" || legacy === 38 || legacy === 87) return [0, -1];
    if (code === "ArrowDown" || code === "KeyS" || key === "arrowdown" || key === "s" || legacy === 40 || legacy === 83) return [0, 1];
    return null;
  }

  function heartSize() {
    return {
      width: (typeof images !== "undefined" && images.soul && images.soul.width) || 14,
      height: (typeof images !== "undefined" && images.soul && images.soul.height) || 14
    };
  }

  function isTouchingPellet(soul, pellet, size) {
    var heartCX = soul.x + size.width / 2;
    var heartCY = soul.y + size.height / 2;
    var pelletCX = pellet.x + pellet.size / 2;
    var pelletCY = pellet.y + pellet.size / 2;
    var radius = Math.max(size.width, size.height) / 2 + pellet.size / 2 - 1;
    var dx = heartCX - pelletCX;
    var dy = heartCY - pelletCY;
    return dx * dx + dy * dy <= radius * radius;
  }

  function paintArena() {
    if (typeof battleInterface === "undefined" || !battleInterface) return;
    var box = battleInterface.box;
    if (!box || typeof ctx === "undefined" || !ctx) return;

    box.draw();
    if (battleInterface.pellets) {
      for (var i = 0; i < battleInterface.pellets.length; i++) {
        battleInterface.pellets[i].draw();
      }
    }
    battleInterface.soul.draw();
    battleInterface.statusBar.draw();

    if (Date.now() < lastHurtMessageUntil) {
      ctx.save();
      ctx.fillStyle = "#ff5b5b";
      ctx.font = "bold 16px Arial";
      ctx.fillText("OUCH! -4 HP", box.x + 58, box.y + box.height - 14);
      ctx.restore();
    }
  }

  function checkPelletCollision() {
    if (typeof curStage === "undefined" || curStage !== "struggling") return;
    if (typeof battleInterface === "undefined" || !battleInterface ||
        !battleInterface.soul || !battleInterface.pellets ||
        !battleInterface.pellets.length || !battleInterface.statusBar) return;

    var now = Date.now();
    if (now < invulnerableUntil || battleInterface.statusBar.hp <= 0) return;

    var soul = battleInterface.soul;
    var size = heartSize();
    for (var i = 0; i < battleInterface.pellets.length; i++) {
      if (isTouchingPellet(soul, battleInterface.pellets[i], size)) {
        battleInterface.statusBar.hp = Math.max(0, battleInterface.statusBar.hp - DAMAGE_PER_HIT);
        invulnerableUntil = now + INVULNERABLE_MS;
        lastHurtMessageUntil = now + 550;
        paintArena();
        setTimeout(function () {
          if (typeof curStage === "undefined" || curStage !== "struggling") return;
          paintArena();
        }, 600);
        break;
      }
    }
  }

  function onKeyDown(event) {
    if (typeof curStage === "undefined" || curStage !== "struggling") return;

    var direction = directionFor(event);
    if (!direction) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    if (typeof battleInterface === "undefined" || !battleInterface.soul ||
        !battleInterface.box || typeof ctx === "undefined" || !ctx) return;

    var soul = battleInterface.soul;
    var box = battleInterface.box;
    var size = heartSize();
    var oldX = soul.x;
    var oldY = soul.y;

    var minX = box.x + 8;
    var minY = box.y + 8;
    var maxX = box.x + box.width - size.width - 8;
    var maxY = box.y + box.height - size.height - 8;

    soul.x = Math.max(minX, Math.min(maxX, soul.x + direction[0] * STEP));
    soul.y = Math.max(minY, Math.min(maxY, soul.y + direction[1] * STEP));

    if (soul.x !== oldX || soul.y !== oldY) {
      paintArena();
      checkPelletCollision();
    }
  }

  function onCanvasClick(event) {
    if (typeof curStage !== "undefined" && curStage === "struggling") {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (typeof floweyScriptBattle === "function") floweyScriptBattle();
    }
  }

  window.addEventListener("keydown", onKeyDown, true);

  var gameCanvas = document.getElementById("game");
  if (gameCanvas) gameCanvas.addEventListener("click", onCanvasClick, true);

  window.setInterval(checkPelletCollision, 80);
})();