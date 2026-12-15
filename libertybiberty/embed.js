(()=>{
"use strict";
const root=document.getElementById("game-root");
if(!root||root.dataset.libertyBibertyLoaded)return;
root.dataset.libertyBibertyLoaded="1";
root.style.cssText="position:relative;width:100%;height:100vh;min-height:560px;overflow:hidden;background:#efede6";
const base="https://codemastr67.github.io/slopejs/libertybiberty";
const error=document.getElementById("startup-error")||(()=>{const e=document.createElement("div");e.id="startup-error";document.body.appendChild(e);return e})();
function fail(e){console.error("Liberty Biberty Destroyer failed:",e);error.textContent="The game could not start: "+(e&&e.message||e)}
function loadScript(src){return new Promise((resolve,reject)=>{const s=document.createElement("script");s.src=src;s.async=false;s.onload=resolve;s.onerror=()=>reject(new Error("Could not load game code: "+src));document.head.appendChild(s)})}
const css=document.createElement("link");css.rel="stylesheet";css.href=base+"/style.css";css.onload=boot;css.onerror=()=>fail(new Error("Could not load the game stylesheet."));document.head.appendChild(css);
async function boot(){
 try{
  const partPaths=["assets/raw.part01.txt","assets/raw.part02.txt","assets/raw.part03.txt","assets/raw.part04.txt","assets/raw.part05.txt","assets/raw.part06.txt","assets/raw.part07.txt","assets/raw.part08.txt","assets/raw.part09.txt"];
  const parts=await Promise.all(partPaths.map(async p=>{const r=await fetch(base+"/"+p);if(!r.ok)throw new Error("Missing asset data: "+p);return r.text()}));
  const raw=JSON.parse(parts.join(""));
  const local=Object.create(null);
  for(const [p,v] of Object.entries(raw))local[p]="data:"+v[0]+";base64,"+v[1];
  const origin="https://libertybiberty.vercel.app";
  function key(v){try{const x=v&&typeof v==="object"&&"url"in v?v.url:String(v);return new URL(x,origin).pathname}catch(_){return""}}
  const nativeFetch=window.fetch.bind(window);
  window.fetch=(input,init)=>{const k=key(input);if(local[k])return nativeFetch(local[k],init);const x=input&&typeof input==="object"&&"url"in input?input.url:String(input);if(/^(https?:)?\/\//i.test(x)||x.startsWith("/"))return Promise.resolve(new Response("",{status:404,statusText:"Offline asset not included"}));return nativeFetch(input,init)};
  for(const C of [window.HTMLImageElement,window.HTMLMediaElement])if(C){const d=Object.getOwnPropertyDescriptor(C.prototype,"src");if(d&&d.get&&d.set)Object.defineProperty(C.prototype,"src",{configurable:true,enumerable:d.enumerable,get(){return d.get.call(this)},set(v){d.set.call(this,local[key(v)]||v)}})}
  const cp=window.CSSStyleDeclaration&&CSSStyleDeclaration.prototype;if(cp){const sp=cp.setProperty;cp.setProperty=function(n,v,p){return sp.call(this,n,String(v).replace(/url\((['"]?)(.*?)\1\)/gi,(m,q,u)=>'url("'+(local[key(u)]||u)+'")'),p)}}
  window.__LOCAL_GAME_ASSET_COUNT__=Object.keys(local).length;
  const chunkPaths=["_next/static/chunks/webpack-894d6cd434c3e1a5.js","_next/static/chunks/4bd1b696-c023c6e3521b1417.js","_next/static/chunks/255-2077a48cdb132ab0.js","_next/static/chunks/b536a0f1.c8af0baaa4d5a287.js","_next/static/chunks/bd904a5c.db54303232c8a55b.js","_next/static/chunks/f739f9f4.cf041f03d9b3a163.js","_next/static/chunks/e49654ac.93142be7ebab2ce2.js","_next/static/chunks/341.89851920280661d2.js","_next/static/chunks/89.7ad5bc96392a9e06.js"];
  for(const p of chunkPaths)await loadScript(base+"/"+p);
  const req=window.__GAME_REQUIRE__;
  if(!req)throw new Error("Webpack runtime did not initialize");
  req.p=base+"/_next/";
  const React=req(2115),ReactDOM=req(9248),Game=req(6470).default;
  if(!React||!ReactDOM||!Game)throw new Error("Game modules did not load");
  const app=ReactDOM.createRoot(root);
  app.render(React.createElement(Game));
  window.__GAME_ROOT__=app;
 }catch(e){fail(e)}
}
})();