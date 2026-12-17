/* Tier Chess direct-code embed. No iframe and no original-site dependency. */
(()=>{
const loader=document.currentScript;if(!loader)return;
const base=new URL("./",loader.src).href;
const root=document.getElementById("tier-chess-root");
if(!root||root.dataset.tierChessLoaded==="1")return;
root.dataset.tierChessLoaded="1";
root.style.cssText="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;width:100%;height:100vh;min-height:680px;overflow:auto;background:#1c1b22;color:#eee;position:relative;isolation:isolate";
root.innerHTML="<div id=\"bar\">\n  <span id=\"status\"></span>\n  <select id=\"game\" title=\"Game\">\n    <option value=\"chess\">Chess</option>\n    <option value=\"custom\">Custom Chess</option>\n    <option value=\"tafl\">Hnefatafl</option>\n    <option value=\"tamer\">Tamerlane Chess</option>\n    <option value=\"five\">5D Chess</option>\n  </select>\n  <select id=\"opponent\" title=\"Black is played by\">\n    <option value=\"easy\">Bot: Easy</option>\n    <option value=\"medium\" selected>Bot: Medium</option>\n    <option value=\"hard\">Bot: Hard</option>\n    <option value=\"human\">2 Players</option>\n  </select>\n  <button id=\"submit\" hidden>Submit</button>\n  <button id=\"new\">New</button>\n</div>\n<div id=\"setup\" hidden></div>\n<div id=\"wrap\"><div id=\"board\"></div><svg id=\"arrows\" viewbox=\"0 0 8 8\"></svg><div id=\"promo\" hidden></div></div>\n<div id=\"tray\" hidden></div>\n<div id=\"acc\"></div>\n<div id=\"tafl\" hidden></div>\n<div id=\"tamer\" hidden></div>\n<div id=\"five\" hidden></div>";
const style=document.createElement("link");style.rel="stylesheet";style.href=base+"style.css";document.head.appendChild(style);
const pieces=document.createElement("script");pieces.src=base+"pieces.js";
pieces.onload=()=>{const game=document.createElement("script");game.src=base+"game.js";game.async=false;root.appendChild(game)};
root.appendChild(pieces);
})();