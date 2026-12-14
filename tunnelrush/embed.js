/* Tunnel Rush: mount the actual game into the page (no iframe, no redirect). */
(async()=>{
  const root=document.getElementById("tunnelrush-root");
  if(!root||root.dataset.loaded)return;
  root.dataset.loaded="1";
  root.style.cssText="position:relative;width:100%;height:100vh;min-height:560px;overflow:hidden;background:#000;color:#fff;isolation:isolate";
  const parts=["game.part1.txt","game.part2.txt","game.part3.txt","game.part4.txt","game.part5.txt"];
  const status=document.createElement("div");
  status.textContent="Loading Tunnel Rush…";
  status.style.cssText="position:absolute;inset:0;display:grid;place-items:center;background:#000;color:#fff;font:16px system-ui";
  root.appendChild(status);
  try{
    const base="https://raw.githubusercontent.com/codemastr67/slopejs/main/tunnelrush/";
    const responses=await Promise.all(parts.map(name=>fetch(base+name,{cache:"force-cache"})));
    for(let i=0;i<responses.length;i++)if(!responses[i].ok)throw new Error("Could not load game data part "+(i+1)+" (HTTP "+responses[i].status+")");
    const html=(await Promise.all(responses.map(r=>r.text()))).join("");
    if(html.length!==12293361)throw new Error("Game data is incomplete ("+html.length+" characters).");
    const parsed=new DOMParser().parseFromString(html,"text/html");
    root.replaceChildren();
    const styles=[...parsed.head.querySelectorAll("style"),...parsed.body.querySelectorAll("style")];
    for(const style of styles){const copy=document.createElement("style");copy.textContent=style.textContent;document.head.appendChild(copy);}
    const links=[...parsed.head.querySelectorAll('link[rel="stylesheet"]')];
    for(const link of links){const copy=document.createElement("link");copy.rel="stylesheet";copy.href=new URL(link.getAttribute("href"),base).href;document.head.appendChild(copy);}
    root.innerHTML=parsed.body.innerHTML;
    root.querySelectorAll("script").forEach(s=>s.remove());
    const scripts=[...parsed.head.querySelectorAll("script"),...parsed.body.querySelectorAll("script")];
    for(const original of scripts){
      const script=document.createElement("script");
      for(const attr of original.attributes)script.setAttribute(attr.name,attr.value);
      if(original.src){script.src=new URL(original.getAttribute("src"),base).href;await new Promise((resolve,reject)=>{script.onload=resolve;script.onerror=()=>reject(new Error("Could not load "+script.src));document.body.appendChild(script);});}
      else{script.textContent=original.textContent;document.body.appendChild(script);}
    }
    const game=root.querySelector("#gameContainer");
    if(game)game.style.cssText+=";position:absolute;inset:0;width:100%;height:100%";
    const loader=root.querySelector("#loader");
    if(loader)loader.style.cssText+=";position:absolute;inset:0";
    document.documentElement.style.overflow="hidden";
  }catch(error){
    root.replaceChildren();
    const message=document.createElement("div");
    message.textContent="Tunnel Rush could not load: "+(error&&error.message?error.message:String(error));
    message.style.cssText="position:absolute;inset:0;display:grid;place-items:center;padding:24px;box-sizing:border-box;background:#000;color:#fff;text-align:center;font:14px system-ui";
    root.appendChild(message);
    console.error(error);
  }
})();