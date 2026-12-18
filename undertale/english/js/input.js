(function () {
  "use strict";

  var STEP = 8;

  function onKeyDown(event) {
    if (typeof curStage === "undefined" || curStage !== "struggling") return;

    var key = (event.key || "").toLowerCase();
    var code = event.keyCode || event.which;
    var dx = 0;
    var dy = 0;

    if (key === "arrowleft" || key === "a" || code === 37 || code === 65) dx = -1;
    else if (key === "arrowright" || key === "d" || code === 39 || code === 68) dx = 1;
    else if (key === "arrowup" || key === "w" || code === 38 || code === 87) dy = -1;
    else if (key === "arrowdown" || key === "s" || code === 40 || code === 83) dy = 1;
    else if (key === "z" || key === "enter" || key === " " || code === 90 || code === 13 || code === 32) {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (typeof floweyScriptBattle === "function") floweyScriptBattle();
      return;
    } else {
      return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();

    if (typeof battleInterface === "undefined" || !battleInterface.soul ||
        !battleInterface.box || typeof ctx === "undefined" || !ctx) return;

    var soul = battleInterface.soul;
    var box = battleInterface.box;
    var heartWidth = (images && images.soul && images.soul.width) || 14;
    var heartHeight = (images && images.soul && images.soul.height) || 14;
    var oldX = soul.x;
    var oldY = soul.y;

    var minX = box.x + 8;
    var minY = box.y + 8;
    var maxX = box.x + box.width - heartWidth - 8;
    var maxY = box.y + box.height - heartHeight - 8;

    soul.x = Math.max(minX, Math.min(maxX, soul.x + dx * STEP));
    soul.y = Math.max(minY, Math.min(maxY, soul.y + dy * STEP));

    if (soul.x === oldX && soul.y === oldY) return;

    // Clear the heart's previous position, restore any pellet underneath it,
    // then draw the heart at its new position.
    ctx.save();
    ctx.fillStyle = "#000";
    ctx.fillRect(oldX - 4, oldY - 4, heartWidth + 8, heartHeight + 8);
    if (battleInterface.pellets) {
      for (var i = 0; i < battleInterface.pellets.length; i++) {
        battleInterface.pellets[i].draw();
      }
    }
    soul.draw();
    ctx.restore();
  }

  function onCanvasClick(event) {
    if (typeof curStage !== "undefined" && curStage === "struggling") {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (typeof floweyScriptBattle === "function") floweyScriptBattle();
    }
  }

  // Capture arrow/WASD keys before the original comic handler can count them
  // as failed movement attempts and automatically advance Flowey's dialogue.
  document.addEventListener("keydown", onKeyDown, true);

  var gameCanvas = document.getElementById("game");
  if (gameCanvas) gameCanvas.addEventListener("click", onCanvasClick, true);
})();