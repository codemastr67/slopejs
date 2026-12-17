(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,999213,e=>{"use strict";let t,i,o,r,n,s,a,l,c,u,d,f,p,h;var g=e.i(391398),m=e.i(254163),v=e.i(238936),_=e.i(945623),y=e.i(336910),x=e.i(168489),b=e.i(191788),w=e.i(261576),P=e.i(298007),C=e.i(726192),S=e.i(757230),L=e.i(923267),M=e.i(830685);let E={line:M.Q.horizontalStrips("blackAlpha75"),texture:M.Q.texture("blackAlpha75")};function A(e){let t,i=(0,w.c)(3),{right:o}=e,r=(0,C.U)(I);if("none"===r)return null;let n=E[r];return i[0]!==o||i[1]!==n?(t=(0,g.jsx)(L.f,{position:"absolute",overflow:"hidden",pointerEvents:"none",style:{top:0,left:0,bottom:0,right:o,backgroundImage:n,backgroundPosition:"center"}}),i[0]=o,i[1]=n,i[2]=t):t=i[2],t}function I(e){return e.appPattern}function T(){let e,t,i,o=(0,w.c)(8),r=(0,C.U)(z),n=(0,C.U)(k),s=(0,C.U)(O),a=(0,C.U)(R),l=(0,S.f)(),c=(0,P.K)(),u=l||"/world"===n||c&&"/"===n||a||"globe"===s?0:r,d=l||0===u?"none":`${r}px 0 0 rgba(0,0,0,0.42)`;return o[0]!==u||o[1]!==d?(e=(0,g.jsx)(L.f,{style:{position:"absolute",top:0,left:0,bottom:0,right:u,boxShadow:d,background:"radial-gradient(ellipse at center, rgba(0,0,0,0.0) 60%, rgba(0,0,0,0.6) 100%)",pointerEvents:"none"}}),o[0]=u,o[1]=d,o[2]=e):e=o[2],o[3]!==u?(t=(0,g.jsx)(A,{right:u}),o[3]=u,o[4]=t):t=o[4],o[5]!==e||o[6]!==t?(i=(0,g.jsxs)(g.Fragment,{children:[e,t]}),o[5]=e,o[6]=t,o[7]=i):i=o[7],i}function R(e){return!!e.regionSelectionState.isActive}function O(e){return e.mapOptions.projection}function k(e){return e.pathname}function z(e){return e.mainWindowWidth}var j=e.i(318085);function B(e,t){return e.matches[t]=!1,e.mediaQueries[t]={},e}function D(e){let t=Object.keys(e);return"u"<typeof window?t.reduce(B,{mediaQueries:{},matches:{}}):t.reduce((t,i)=>{let o=window.matchMedia(e[i]);return t.mediaQueries[i]=o,t.matches[i]=o.matches,t},{mediaQueries:{},matches:{}})}function F(e,t){switch(t.type){case"updateMatches":return{matches:Object.keys(e.mediaQueries).reduce(function(t,i){return t[i]=e.mediaQueries[i].matches,t},{}),mediaQueries:e.mediaQueries};case"setQueries":return D(t.queries)}}let N={};var U=e.i(715299),V=e.i(469908),G=e.i(536724),W=e.i(597191),$=e.i(888008),H=e.i(839600),Z=e.i(91647),q=e.i(80412),Y=e.i(985810),K=e.i(321489);let J=e=>(0,Y.Z)(e)||(0,K.M)(e),X=async e=>{let t,i={hasImage:()=>!1,getPixelRatio:()=>window.devicePixelRatio||1,addImage:(e,i,o)=>{t={tile:i,pixelRatio:o?.pixelRatio??1}}};return(0,K.M)(e)?(0,K.N)(i,e):await (0,Y.w)(i,e),t},Q=new Set;async function ee(e){if(Q.has(e)||!J(e))return;Q.add(e);let t=await X(e);if(!t)return void Q.delete(e);let i=window.devicePixelRatio||1;(0,q.Z)(e,((e,t,i)=>{let o=(({width:e,height:t,data:i})=>{let o=document.createElement("canvas");return o.width=e,o.height=t,o.getContext("2d")?.putImageData(new ImageData(new Uint8ClampedArray(i),e,t),0,0),o})(e),r=Math.max(1,Math.round(e.width/t*i)),n=Math.max(1,Math.round(e.height/t*i));if(r===e.width&&n===e.height)return o.toDataURL("image/png").slice(22);let s=document.createElement("canvas");s.width=r,s.height=n;let a=s.getContext("2d");if(a){let t=r/e.width;a.imageSmoothingEnabled=!(t>=1&&Number.isInteger(t)),a.imageSmoothingQuality="high",a.drawImage(o,0,0,r,n)}return s.toDataURL("image/png").slice(22)})(t.tile,t.pixelRatio,i),i)}let et=[$.G,"region-fill"],ei={inner:V.t.globeBackgroundInner,outer:V.t.globeBackgroundOuter,halo:V.t.globeHalo},eo="nativeAttackedRegions",er="nativeUnlinkedRegions",en={type:"FeatureCollection",features:[]},es=e=>Object.fromEntries(Object.entries("paint"in e&&e.paint||{}).map(([e,t])=>[e,JSON.stringify(t)])),ea=e=>({type:"FeatureCollection",features:e.regions.features.map(e=>({type:"Feature",geometry:e.geometry,properties:{regionId:e.properties?.regionId}}))}),el=(e,t)=>(e?.regions.features??[]).filter(e=>t(e.properties??{})).map(e=>e.properties?.regionId).join(","),ec=(e,t)=>{if(!e||!t)return en;let i=new Set(t.split(","));return{type:"FeatureCollection",features:e.features.filter(e=>i.has(e.properties?.regionId))}},eu={[$.h]:U.b,[$.Q]:(0,$.C)(U.b)};function ed({baseStyle:e,layers:t,selectedFeatures:i,shapeTolerance:o,camera:r,globe:n,clouds:s,curvedLabels:a}){var l;let c=(0,W.n)(e=>e.model),u=(0,W.n)(e=>e.loadId),d=(0,W.m)(u,ea),f=(0,U.V)("graticule"),p=(0,U.n)(),h=(0,C.U)(e=>!!e.mapOptions.hideInnerCountries),g=(0,C.U)(e=>(0,G.o)(e.mapOptions.type)),v=(0,j.t)(),_=(0,U.M)(),y=(0,Z.f)(e=>a?e.names:null),x=y?.layers,w=y?.beforeId,S=y?.textScaleLayers,L=a&&!y,M=(0,U.P)(),E=c?.countriesLabelData,A=(0,b.useMemo)(()=>E&&(M.size?{...E,features:E.features.map(e=>{let t=M.get(e.properties?.countryId);return void 0===t?e:{...e,properties:{...e.properties,localName:t}}})}:E),[E,M]),I=el(c,e=>!!e.activeBattleId),T=el(c,e=>!1===e.isLinkedToCapital),R=(0,b.useMemo)(()=>ec(d,I),[d,I]),O=(0,b.useMemo)(()=>ec(d,T),[d,T]),k=(0,b.useMemo)(()=>c&&d?[...(0,$.o)({geoData:c,innerCountries:h?en:c.innerCountries,graticule:f,selectedFeatures:i,regionLabelData:p,shapeTolerance:o}).map(e=>e.id!==G.i.regions||g?e.id===G.i.countryLabels&&A?{...e,data:A}:e:{...e,data:d}),{id:eo,type:"geojson",data:R,tolerance:o},{id:er,type:"geojson",data:O,tolerance:o},...v?[(0,$.p)(_)]:[],...y?[{id:y.sourceId,type:"geojson",data:y.letters}]:[]]:[],[c,d,g,R,O,h,f,i,p,o,v,_,y,A]),z=(0,b.useMemo)(()=>{let e={[$._]:eo,[$.d]:er},i=t.map(t=>{let i=eu[t.id];if(i&&"symbol"===t.type)return{...t,layout:{...t.layout,"text-field":i}};let o=e[t.id];if(!o||!("source"in t))return t;let{filter:r,...n}=t;return{...n,source:o}}),o=x?i.findIndex(e=>e.id===w):-1,r=x?o<0?[...i,...x]:[...i.slice(0,o),...x,...i.slice(o)]:i;return v?[...r,$.q]:r},[t,v,x,w]),B=(0,b.useRef)(null),V=(0,b.useRef)(new Map),Y=(0,b.useRef)(void 0),K=(0,b.useRef)(0),X=(0,b.useRef)(r);X.current=r,(0,b.useEffect)(()=>()=>clearTimeout(Y.current),[]),(0,b.useEffect)(()=>{if(!k.length||L)return;let t=JSON.stringify({baseStyle:e,globe:n,layers:z.map(e=>{let{paint:t,...i}=e;return i}),sources:k.map(({data:e,...t})=>t)}),i=B.current?.key===t?((e,t)=>{let i=new Map;for(let o of e){let e=t.get(o.id)??{},r=es(o),n="paint"in o&&o.paint||{};for(let t of new Set([...Object.keys(e),...Object.keys(r)])){if(e[t]===r[t])continue;if(!(t in r)||!q.J[t])return null;let s=i.get(o.id)??{};s[q.J[t]]=n[t],i.set(o.id,s)}}return i})(z,B.current.paints):null;if(!B.current||!i){let i;for(let o of(clearTimeout(Y.current),Y.current=void 0,V.current.clear(),(0,q.F)({...e,sources:Object.fromEntries(k.map(({id:e,...t})=>[e,t])),layers:z},m.I.colors.blue950,X.current,{tapLayerIds:et,globe:n,space:ei,zoomShift:n?{referenceLatitude:H.X,tolerance:H.g,headroom:H.B,layers:(0,H.L)(z,q.c)}:void 0,textScale:S?{...q.I,layers:S}:void 0}),B.current={key:t,paints:new Map(z.map(e=>[e.id,es(e)])),data:new Map(k.map(e=>[e.id,e.data]))},K.current=Date.now(),i=new Set,JSON.stringify(z,(e,t)=>("string"==typeof t&&J(t)&&i.add(t),t)),[...i]))ee(o);return}let o=B.current;for(let[e,t]of i){(0,q.O)(e,t);let i=z.find(t=>t.id===e);i&&o.paints.set(e,es(i))}for(let e of k)o.data.get(e.id)!==e.data&&(o.data.set(e.id,e.data),V.current.set(e.id,e.data));if(!V.current.size||Y.current)return;let r=()=>{for(let[e,t]of(Y.current=void 0,K.current=Date.now(),V.current))(0,q.W)(e,t);V.current.clear()},s=K.current+300-Date.now();s<=0?r():Y.current=setTimeout(r,s)},[k,z,e,n,L,S]);let Q=(0,P.Y)(),eh=function(e){let t=b.useRef(e),[i,o]=b.useReducer(F,e,D);function r(){return o({type:"updateMatches"})}function n(e){return void 0!==e.addListener?e.addListener(r):e.addEventListener("change",r),r}b.useEffect(()=>{(function(e,t){if(t===e)return!1;let i=Object.values(t),o=Object.values(e);if(i.length!==o.length||i.some((e,t)=>e!==o[t]))return!0;let r=Object.keys(e);return Object.keys(t).some((e,t)=>e!==r[t])})(e,t.current)&&(o({type:"setQueries",queries:e}),t.current=e)},[e]),b.useEffect(()=>{let e=Object.values(i.mediaQueries),t=e.map(n);function o(e,i){void 0!==e.addListener?e.removeListener(t[i]):e.removeEventListener("change",t[i])}return()=>{e.forEach(o)}},[i.mediaQueries]);let{matches:s}=i,a=b.useMemo(()=>Object.values(s),[s]);return{matches:s,matchesAny:a.some(Boolean),matchesAll:a.length>0&&a.every(Boolean)}}((void 0===N[l="(prefers-reduced-motion: reduce)"]&&(N[l]={default:l}),N[l])).matchesAll;(0,b.useEffect)(()=>{(0,q.V)(s,Q&&!eh)},[s,Q,eh]);let eg=(0,U.J)(),em=(0,b.useRef)(eg);return em.current=eg,(0,b.useEffect)(()=>(0,q.U)(e=>{if("cameraStart"===e.type&&e.gesture){let{mapMenu:e,setMapMenu:t}=C.U.getState();e.visible&&t({...e,visible:!1});return}if("missingImage"===e.type)return void ee(e.id);if("tap"===e.type){if(ef(e.x,e.y))return;ep(em.current,e)}}),[]),null}let ef=(e,t)=>{let i=document.elementFromPoint(e,t);return!!i?.closest("[data-map-marker]")&&(i.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,view:window,clientX:e,clientY:t})),!0)},ep=(e,{x:t,y:i,layerId:o,properties:r})=>{let n=r?.regionId,s=o===$.G;if(!s&&"region-fill"!==o)return;let a="string"==typeof n?W.n.getState().model?.rows.get(n):void 0,l=(0,U.a)(s?{regionId:n}:{regionId:n,countryId:a?.props.countryId,activeBattleId:a?.props.activeBattleId},t,i,{isContextMenu:s});l&&e(l)};var eh=e.i(813173),eg=e.i(505888),em=e.i(231097),ev=e.i(539365),e_=e.i(524243),ey=e.i(852908),ex=e.i(484638),eb=e.i(35779),ew=e.i(203782),eP=e.i(361494),eC=e.i(498817),eS=e.i(777131);function eL(){let e,t,i,o,r=(0,w.c)(13),n=(0,C.U)(eE),s=(0,C.U)(eM);r[0]!==n||r[1]!==s?(e=()=>{n.onCancel&&n.onCancel(),s({isActive:!1})},r[0]=n,r[1]=s,r[2]=e):e=r[2];let a=e;r[3]!==n||r[4]!==s?(t=()=>{n.selectedRegionId&&n.onSuccess&&n.onSuccess(n.selectedRegionId),s({isActive:!1})},r[3]=n,r[4]=s,r[5]=t):t=r[5];let l=t;return r[6]!==a||r[7]!==l||r[8]!==n.isActive||r[9]!==n.selectedRegionId?(i=n.isActive&&(0,g.jsxs)(ey.f,{"data-map-ui":"",bg:"popover",w:260,px:3,rounded:"md",py:2,fw:"bold",initial:{y:20,opacity:0},animate:{y:0,opacity:1},exit:{y:20,opacity:0},textAlign:"center",position:"absolute",boxShadow:"layout",style:{left:"50%",bottom:(0,eP.B)(8),x:"-50%",zIndex:m.i.zIndices.tooltip},display:"flex",ai:"center",flexDirection:"column",gap:2,children:[(0,g.jsx)(ex.f,{fw:"bold",fs:"lg",children:"Select a region..."}),n.selectedRegionId&&(0,g.jsx)(eS.f,{fs:"md",regionId:n.selectedRegionId,withBase:!0,withBunker:!0,withResource:!0,disableLink:!0}),(0,g.jsxs)(e_.f,{gap:2,cols:2,display:"flex",flexWrap:"nowrap",w:"100%",children:[(0,g.jsx)(ev.f,{w:"100%",IconComponent:ew.f,size:"md",colorScheme:"gray",onClick:a,type:"button",children:"Cancel"}),(0,g.jsx)(ev.f,{w:"100%",IconComponent:eb.f,size:"md",colorScheme:"green",isDisabled:!n.selectedRegionId,onClick:l,type:"button",children:"Select"})]})]}),r[6]=a,r[7]=l,r[8]=n.isActive,r[9]=n.selectedRegionId,r[10]=i):i=r[10],r[11]!==i?(o=(0,g.jsx)(eC.f,{children:i}),r[11]=i,r[12]=o):o=r[12],o}function eM(e){return e.setSelectionRegionState}function eE(e){return e.regionSelectionState}var eA=e.i(780820),eI=e.i(424323);let eT=[];function eR(e){return(0,g.jsx)(eA.f,{...e},e.id)}function eO(e){return e.shifts}let ek=(0,b.memo)(function(e){let t,i,o,r,n=(0,w.c)(12),{layers:s,globe:a}=e,l=(0,H.Z)(eO);if(n[0]!==s||n[1]!==l){let e;n[3]!==l?(e=e=>(0,H.Y)(e,l[e.id]??0),n[3]=l,n[4]=e):e=n[4],t=s.map(e),n[0]=s,n[1]=l,n[2]=t}else t=n[2];let c=t;return n[5]!==a||n[6]!==s?(i=a?(0,H.T)([...s,$.q]):eT,n[5]=a,n[6]=s,n[7]=i):i=n[7],((e,t)=>{let i,o,r=(0,w.c)(5),{current:n}=(0,eI.Z)();r[0]!==t||r[1]!==e||r[2]!==n?(i=()=>{if(!t){Object.keys(H.Z.getState().shifts).length&&H.Z.setState({shifts:{}});return}let i=n?.getMap();if(!i)return;let o=()=>{let t=(0,H.s)(e,H.Z.getState().shifts,i.getZoom(),(0,H.N)(i.getCenter().lat,!0));t&&H.Z.setState({shifts:t})};return o(),i.on("move",o),()=>{i.off("move",o)}},o=[n,e,t],r[0]=t,r[1]=e,r[2]=n,r[3]=i,r[4]=o):(i=r[3],o=r[4]),(0,b.useEffect)(i,o)})(i,a),n[8]!==c?(o=c.map(eR),n[8]=c,n[9]=o):o=n[9],n[10]!==o?(r=(0,g.jsx)(g.Fragment,{children:o}),n[10]=o,n[11]=r):r=n[11],r});var ez=e.i(982725),ej=e.i(182858);let eB=0;function eD(e){let t,i,o=(0,w.c)(5),{onLost:r}=e,{current:n}=(0,eI.Z)(),s=(0,P.Y)(),a=(0,b.useRef)(!1);return o[0]!==s||o[1]!==n||o[2]!==r?(t=()=>{let e,t=n?.getMap();if(!t)return;let i=t.getContainer(),o=t.getCanvas(),l=()=>s&&"hidden"!==document.visibilityState,c=()=>!!o.getContext("webgl2")?.isContextLost(),u=()=>{!l()||e||(a.current||c()?e=setTimeout(()=>{(e=void 0,a.current||c())?l()&&(console.warn(`Map WebGL context lost (${a.current?"deck":"maplibre"}), rebuilding the map`),eB=Date.now(),r()):t.triggerRepaint()},Math.max(3e3*!a.current,1e4-(Date.now()-eB))):t.triggerRepaint())},d=e=>{e.target!==o&&(a.current=!0),u()};return u(),i.addEventListener("webglcontextlost",d,!0),document.addEventListener("visibilitychange",u),window.addEventListener("pageshow",u),()=>{clearTimeout(e),i.removeEventListener("webglcontextlost",d,!0),document.removeEventListener("visibilitychange",u),window.removeEventListener("pageshow",u)}},i=[n,r,s],o[0]=s,o[1]=n,o[2]=r,o[3]=t,o[4]=i):(t=o[3],i=o[4]),(0,b.useEffect)(t,i),null}function eF(){let e,t,i=(0,w.c)(3),{current:o}=(0,eI.Z)();return i[0]!==o?(e=()=>{if(!o)return;let e="function"==typeof o.getMap?o.getMap():o;if(e?.setMissingStyleImageResolver)return e.setMissingStyleImageResolver(t=>{if(!e.hasImage(t)){if(!e.hasImage(t)){if((0,K.M)(t))return(0,K.N)(e,t);if((0,Y.Z)(t))return(0,Y.w)(e,t)}return}}),()=>{e.setMissingStyleImageResolver(null)}},t=[o],i[0]=o,i[1]=e,i[2]=t):(e=i[1],t=i[2]),(0,b.useEffect)(e,t),null}var eN=e.i(358280),eU=e.i(746689),eV=b;function eG(e){return e instanceof ej.GPUInitializationError||e?.name==="GPUInitializationError"}class eW extends eV.default.Component{state={hasError:!1,noGpu:!1};static getDerivedStateFromError(e){if(eG(e))return{hasError:!0,noGpu:!0};let t=`${e?.message??""} ${e?.stack??""}`;if(t.includes("_loaded")||t.includes("_updateStyleComponents"))return{hasError:!0,noGpu:!1};throw e}componentDidCatch(e){eG(e)||this.props.onReset()}componentDidUpdate(e){e.resetKey!==this.props.resetKey&&this.state.hasError&&!this.state.noGpu&&this.setState({hasError:!1})}render(){return this.state.noGpu||this.props.isGpuUnusable?(0,g.jsxs)(eU.f,{ai:"center",jc:"center",gap:2,p:4,height:"100%",textAlign:"center",children:[(0,g.jsx)(ex.f,{weight:"bold",color:"text1",children:(0,g.jsx)(eN.O,{id:"/hkNo/"})}),(0,g.jsx)(ex.f,{fs:"xs",color:"text3",children:(0,g.jsx)(eN.O,{id:"uBbeYP"})})]}):this.state.hasError?null:this.props.children}}var e$=e.i(917376),eH=e.i(560299),eZ=e.i(192679),eq=e.i(285700),eY=e.i(258581);let eK={[G.i.countries]:"countries",[G.i.innerCountries]:"innerCountries",[G.i.countryLabels]:"countriesLabelData"},eJ=()=>({version:0,rows:[],countryDiffs:[]});function eX({mapRef:e}){let t=(0,U.y)(),i=(0,b.useRef)(t);i.current=t;let o=eH.U.useUtils(),r=(0,eq.d)(),n=(0,b.useRef)(eJ()),s=(0,b.useRef)(new Map),a=(0,b.useRef)({version:0,loadId:-1}),l=(0,b.useRef)(null),c=e=>l.current?.loadId===e&&Date.now()-l.current.at<1e4,u=(0,b.useRef)(null),d=(0,b.useRef)(Promise.resolve());(0,b.useEffect)(()=>()=>u.current?.cancel(),[]);let f=()=>{n.current=eJ(),s.current.clear();let{loadId:e}=W.n.getState();c(e)||(l.current={loadId:e,at:Date.now()},(0,U.x)(o,r))},p=()=>W.n.setState(e=>({resync:e.resync+1})),h=async(e,t,o)=>{let r=[],n=e.getSource(G.i.regions),s=e.getSource(G.i.regionLabels);if(!n||!s)return void p();for(let[e,a,l,c]of[[n,t.regions,t.regionIndex,!1],[s,t.regionLabels,t.labelIndex,!0]]){let t=await e.getData();if("FeatureCollection"!==t.type)continue;let n=e=>{let t=l.get(e);if(void 0===t)return;let o=a.features[t];return c?i.current(o):o},s=new Set(o),u=[];for(let e of t.features){let t=e.properties?.regionId;if(!s.delete(t))continue;let i=n(t);if(!i)continue;let o=(0,eY.G)(e.properties??{},i.properties??{});o&&u.push({id:t,...o})}let d=[...s].flatMap(e=>n(e)??[]);(u.length||d.length)&&r.push(e.updateData({update:u,add:d}))}await Promise.all(r)},g=async(t,i)=>{let o=e.current?.getMap();if(!o)return;if(!o.style)return void p();let r=[];for(let e of(i.regionIds.length&&r.push(h(o,t,i.regionIds)),[G.i.innerEdges,G.i.borderEdges])){let{remove:t,add:n}=i.edges[e];if(!t.length&&!n.length)continue;let s=o.getSource(e);if(!s){p();continue}r.push(s.updateData({remove:t,add:n}))}if(i.countriesChanged){let e=!!C.U.getState().mapOptions.hideInnerCountries;for(let[i,n]of Object.entries(eK)){if(i===G.i.innerCountries&&e)continue;let s=o.getSource(i);if(!s){p();continue}r.push(s.setData(t[n]))}}await Promise.all(r)},m=()=>{u.current=null;let e={...n.current,rows:[...s.current.values()]},{loadId:t}=a.current;n.current=eJ(),s.current.clear(),d.current=d.current.then(async()=>{let i=W.n.getState();if(!i.model||i.loadId!==t)return;let{model:o,change:r}=(0,W.K)(i.model,e);W.n.setState({model:o}),await g(o,r)}).catch(e=>{console.warn("Live map update failed, reloading the map:",e),f()})};return(0,e$.I)({channel:eZ.D,onMessage:e=>{if("mapState"!==e.type)return;let{model:t,loadId:i}=W.n.getState();if(!t||c(i))return;if(a.current.loadId!==i&&(a.current={version:t.version,loadId:i}),e.version){let t=a.current.version;if(e.version<=t)return;if(t>0&&e.version!==t+1)return void f();a.current.version=e.version}if(e.full||e.countryShapesFull)return void f();let o=n.current;for(let t of(o.version=e.version||o.version,e.regions))s.current.set(t.regionId,t);e.countryShapes&&o.countryDiffs.push(e.countryShapes),e.attackLines&&(o.attackLines=e.attackLines),null===u.current&&(u.current=(e=>{if(document.hidden){let t=setTimeout(e,250);return{cancel:()=>clearTimeout(t)}}let t=requestAnimationFrame(e);return{cancel:()=>cancelAnimationFrame(t)}})(m))}}),null}let eQ=/^(Could not compile (fragment|vertex) shader|Program failed to link)/,e0=new WeakMap;function e2({onFailure:e}){let{current:t}=(0,eI.Z)(),i=(0,b.useRef)(e);return i.current=e,(0,b.useLayoutEffect)(()=>{let e=t?.getMap();if(!e)return;let o=e0.get(e);if(!o){let t={failed:!1},i=e._render;e._render=function(...e){if(t.failed)return this;try{return i.apply(this,e)}catch(e){if(!(e instanceof Error&&eQ.test(e.message)))throw e;return t.failed=!0,t.onFailure?.(e),this}},e0.set(e,t),o=t}let r=o;return r.failed=!1,r.onFailure=e=>i.current(e),()=>{r.onFailure=void 0}},[t]),null}var e3=e.i(502888),e1=e.i(163052),e4=e.i(117653),e6=e.i(100441),e5=e.i(594158),e8=e.i(961093),e9=e.i(198311),e7=e.i(730943);let te=/box|flex|grid|column|lineHeight|fontWeight|opacity|order|tabSize|zIndex/;var tt=e.i(618457);function ti(e){return new Set(e?e.trim().split(/\s+/):[])}let to=(0,b.memo)((0,b.forwardRef)((e,t)=>{let{map:i,mapLib:o}=(0,b.useContext)(v.c),r=(0,b.useRef)({props:e}),n=(0,b.useMemo)(()=>{let t=!1;b.Children.forEach(e.children,e=>{e&&(t=!0)});let i={...e,element:t?document.createElement("div"):void 0},s=new o.Marker(i);return s.setLngLat([e.longitude,e.latitude]),s.getElement().addEventListener("click",e=>{r.current.props.onClick?.({type:"click",target:s,originalEvent:e})}),s.on("dragstart",e=>{e.lngLat=n.getLngLat(),r.current.props.onDragStart?.(e)}),s.on("drag",e=>{e.lngLat=n.getLngLat(),r.current.props.onDrag?.(e)}),s.on("dragend",e=>{e.lngLat=n.getLngLat(),r.current.props.onDragEnd?.(e)}),s},[]);(0,b.useEffect)(()=>(n.addTo(i.getMap()),()=>{n.remove()}),[]);let{longitude:s,latitude:a,offset:l,style:c,draggable:u=!1,popup:d=null,rotation:f=0,rotationAlignment:p="auto",pitchAlignment:h="auto"}=e;(0,b.useEffect)(()=>{!function(e,t){if(!e||!t)return;let i=e.style;for(let e in t){let o=t[e];Number.isFinite(o)&&!te.test(e)?i[e]=`${o}px`:i[e]=o}}(n.getElement(),c)},[c]),(0,b.useImperativeHandle)(t,()=>n,[]);let g=r.current.props;(n.getLngLat().lng!==s||n.getLngLat().lat!==a)&&n.setLngLat([s,a]),l&&!(0,tt.S)(n.getOffset(),l)&&n.setOffset(l),n.isDraggable()!==u&&n.setDraggable(u),n.getRotation()!==f&&n.setRotation(f),n.getRotationAlignment()!==p&&n.setRotationAlignment(p),n.getPitchAlignment()!==h&&n.setPitchAlignment(h),n.getPopup()!==d&&n.setPopup(d);let m=function(e,t){if(e===t)return null;let i=ti(e),o=ti(t),r=[];for(let e of o)i.has(e)||r.push(e);for(let e of i)o.has(e)||r.push(e);return 0===r.length?null:r}(g.className,e.className);if(m)for(let e of m)n.toggleClassName(e);return r.current.props=e,(0,e7.createPortal)(e.children,n.getElement())}));var tr="_1dgfddo1";function tn(e){return Array.isArray(e)?e[0]:e&&"object"==typeof e&&"lng"in e?e.lng:0}function ts(e){return Array.isArray(e)?e[1]:e&&"object"==typeof e&&"lat"in e?e.lat:0}let ta=e=>e.slice().sort((e,t)=>{if(!!e.renderOnTop!=!!t.renderOnTop)return e.renderOnTop?1:-1;let i=e.priority??0,o=t.priority??0;return i!==o?i-o:ts(t.coordinates)-ts(e.coordinates)});function tl(e,t){let i=512*2**Math.max(0,t),o=e.slice().sort((e,t)=>{let i=e.priority??0,o=t.priority??0;return i!==o?o-i:ts(t.coordinates)-ts(e.coordinates)}),r=new Map,n=[],s=new Map;for(let e of o)try{let t=ej.MercatorCoordinate.fromLngLat({lng:tn(e.coordinates),lat:ts(e.coordinates)}),o=t.x*i,a=t.y*i;if(e.group){let t=s.get(e.group);if(t?.some(e=>{let t=e.x-o,i=e.y-a;return t*t+i*i<129600}))continue}let l=(e.width??24)/2,c=(e.height??24)/2,u={x1:o-l,y1:a-c,x2:o+l,y2:a+c},d=Math.floor(u.x1/128),f=Math.floor(u.x2/128),p=Math.floor(u.y1/128),h=Math.floor(u.y2/128),g=!1;e:for(let e=d;e<=f;e++)for(let t=p;t<=h;t++){let i=r.get(65536*e+t);if(i){for(let e of i)if(u.x1<e.x2&&u.x2>e.x1&&u.y1<e.y2&&u.y2>e.y1){g=!0;break e}}}if(g)continue;if(n.push(e),e.group){let t=s.get(e.group);t?t.push({x:o,y:a}):s.set(e.group,[{x:o,y:a}])}for(let e=d;e<=f;e++)for(let t=p;t<=h;t++){let i=65536*e+t,o=r.get(i);o?o.push(u):r.set(i,[u])}}catch{n.push(e)}return n.sort((e,t)=>!!e.renderOnTop!=!!t.renderOnTop?e.renderOnTop?1:-1:ts(t.coordinates)-ts(e.coordinates)),n}let tc=(0,e.i(157379).f)(()=>({moving:!1,zoom:0,latitude:0,points:new Map,livePoints:new Map,occluded:new Set,globeDisc:null})),tu=new Set;eg.C&&(0,q.U)(e=>{if("cameraStart"===e.type)tc.setState({moving:!0});else if("anchors"===e.type)tc.setState({moving:!1,zoom:e.zoom,latitude:e.latitude??0,points:new Map(Object.entries(e.points)),livePoints:new Map,occluded:e.occluded?new Set(e.occluded):tu,globeDisc:e.globe??null});else if("anchorsMoving"===e.type){let{occluded:t}=tc.getState(),i=t;if(e.occluded){for(let o of(i=new Set(t),Object.keys(e.points)))i.delete(o);for(let t of e.occluded)i.add(t)}tc.setState({livePoints:new Map(Object.entries(e.points)),occluded:i,globeDisc:e.globe??null})}});let td=new Map,tf=!1,tp="";function th(e,t,{live:i=!1}={}){t?td.set(e,{points:t,live:i}):td.delete(e),tf||(tf=!0,queueMicrotask(()=>{tf=!1;let e=[];for(let{points:t,live:i}of td.values())for(let[o,[r,n]]of t)e.push([o,r,n,i]);let t=JSON.stringify(e);t!==tp&&(tp=t,(0,q.Y)(e))}))}let tg=(e,t)=>`at:${(((e+180)%360+360)%360-180).toFixed(5)},${t.toFixed(5)}`,tm=new Set;eg.C&&tc.subscribe((e,t)=>{if(e.points!==t.points||e.livePoints!==t.livePoints)for(let e of tm)e()});let tv={on:(e,t)=>{("move"===e||"render"===e)&&tm.add(t)},off:(e,t)=>{tm.delete(t)},getCenter:()=>{let e=(0,q.f)();return{lng:e?.longitude??0,lat:e?.latitude??0}},getBearing:()=>(0,q.f)()?.bearing??0,getZoom:()=>(0,q.f)()?.zoom??0,getContainer:()=>document.documentElement,transform:{isLocationOccluded:({lng:e,lat:t})=>tc.getState().occluded.has(tg(e,t))},project:({lng:e,lat:t})=>{let{points:i,livePoints:o}=tc.getState(),r=tg(e,t),n=o.get(r)??i.get(r);return n?{x:n[0],y:n[1]}:{x:0/0,y:0/0}},flyTo:({center:e,zoom:t,offset:i})=>{let o=t??(0,q.f)()?.zoom??0;q.g.flyTo({center:i?t_(e,i,o):e,zoom:t})}},t_=({lng:e,lat:t},[i,o],r)=>{let n=512*2**r,s=Math.sin(t*Math.PI/180),a=(.5-Math.log((1+s)/(1-s))/(4*Math.PI))*n-o;return{lng:((e+180)/360*n-i)/n*360-180,lat:180*Math.atan(Math.sinh(Math.PI*(1-2*a/n)))/Math.PI}},ty={center:"translate(-50%,-50%)",top:"translate(-50%,0)",bottom:"translate(-50%,-100%)",left:"translate(0,-50%)",right:"translate(-100%,-50%)"};function tx(e){return[e.id,[tn(e.coordinates),ts(e.coordinates)]]}function tb(e){return e.points}function tw(e){return e.zoom}function tP(e){return e.moving}let tC={willChange:"transform"},tS={willChange:"auto"},tL=new WeakMap,tM=eg.C?function(e){let t,i,o,r,n,s,a,l,c,u,d,f=(0,w.c)(38),{markers:p,minZoom:h,maxZoom:m,filterByViewport:v,onZoomLevelChange:_,declutter:y}=e,x=void 0!==v&&v,P=void 0!==y&&y,C=(0,b.useId)(),S=(0,j.t)(),L=tc(tP),M=tc(tw),E=(0,H.W)();f[0]!==E?(t=e=>E?e.latitude:0,f[0]=E,f[1]=t):t=f[1];let A=tc(t),I=(0,H.i)(M,A,E),T=tc(tb);if(f[2]!==p||f[3]!==C?(i=()=>{th(C,new Map(p.map(tx)))},o=[C,p],f[2]=p,f[3]=C,f[4]=i,f[5]=o):(i=f[4],o=f[5]),(0,b.useEffect)(i,o),f[6]!==C?(r=()=>()=>th(C,null),n=[C],f[6]=C,f[7]=r,f[8]=n):(r=f[7],n=f[8]),(0,b.useEffect)(r,n),f[9]!==_||f[10]!==I||f[11]!==M?(s=()=>{M&&_?.(I)},a=[M,I,_],f[9]=_,f[10]=I,f[11]=M,f[12]=s,f[13]=a):(s=f[12],a=f[13]),(0,b.useEffect)(s,a),f[14]!==P||f[15]!==x||f[16]!==p||f[17]!==T||f[18]!==M){let e;f[20]!==T?(e=e=>T.has(e.id),f[20]=T,f[21]=e):e=f[21];let t=p.filter(e);if(x){let e;f[22]!==T?(e=e=>{let t=T.get(e.id);return!!t&&(([e,t])=>e>-200&&t>-200&&e<window.innerWidth+200&&t<window.innerHeight+200)(t)},f[22]=T,f[23]=e):e=f[23],t=ta(t.filter(e))}l=P?tl(t,M):t,f[14]=P,f[15]=x,f[16]=p,f[17]=T,f[18]=M,f[19]=l}else l=f[19];let R=l;if(!(!(void 0!==h&&I<h)&&!(void 0!==m&&I>m)&&R.length>0))return null;if(f[24]!==L?(c={position:"fixed",inset:0,pointerEvents:"none",opacity:+!L,transition:"opacity 0.15s ease-out"},f[24]=L,f[25]=c):c=f[25],f[26]!==L||f[27]!==S||f[28]!==T||f[29]!==R){let e;f[31]!==L||f[32]!==S||f[33]!==T?(e=e=>{let t=T.get(e.id);if(!t)return null;let i=!1===e.subpixel?Math.round:Number,o=[i(t[0]),i(t[1])],r=(e=>{let t,[i,o]=(t=e.offset)?Array.isArray(t)?t:[t.x,t.y]:[0,0];return`${ty[e.anchor??"center"]} translate(${i}px,${o}px)`})(e);return(0,g.jsx)("div",{"data-map-marker":"",className:tr,style:{...e.style,position:"absolute",left:o[0],top:o[1],transform:r,pointerEvents:L?"none":"auto"},onClick:t=>{S&&(t.stopPropagation(),e.onClick?.(e.id,t))},children:e.content},e.id)},f[31]=L,f[32]=S,f[33]=T,f[34]=e):e=f[34],u=R.map(e),f[26]=L,f[27]=S,f[28]=T,f[29]=R,f[30]=u}else u=f[30];return f[35]!==c||f[36]!==u?(d=(0,g.jsx)("div",{style:c,children:u}),f[35]=c,f[36]=u,f[37]=d):d=f[37],d}:function(e){let t,i,o,r,n,s,a=(0,w.c)(22),{markers:l,minZoom:c,maxZoom:u,filterByViewport:d,onZoomLevelChange:f,declutter:p}=e,h=void 0!==d&&d,m=(0,j.t)(),v=(0,b.useRef)(m);a[0]!==m?(t=()=>{v.current=m},i=[m],a[0]=m,a[1]=t,a[2]=i):(t=a[1],i=a[2]),(0,b.useEffect)(t,i);let{current:_}=(0,eI.Z)(),y=(0,H.W)(),[x,P]=(0,b.useState)(!1),[C,S]=(0,b.useState)(null),[L,M]=(0,b.useState)(!1);a[3]!==y||a[4]!==h||a[5]!==_||a[6]!==u||a[7]!==c||a[8]!==f?(o=()=>{if(!_)return;let e=null,t=0/0,i=()=>{try{let e=(0,H.u)(_,y);if(e===t)return;t=e,f&&f(e),P(!(void 0!==c&&e<c||void 0!==u&&e>u))}catch(e){console.warn("Error in zoom handler:",e),P(!1)}},o=()=>{null===e&&(e=requestAnimationFrame(()=>{e=null,i()}))},r=()=>{if(h)try{S(_.getBounds())}catch(e){console.warn("Error getting map bounds:",e),S(null)}},n=()=>M(!0),s=()=>{M(!1),r()};try{return i(),r(),_.on("zoom",o),_.on("zoomend",i),_.on("movestart",n),_.on("moveend",s),()=>{_&&"function"==typeof _.off&&(null!==e&&cancelAnimationFrame(e),_.off("zoom",o),_.off("zoomend",i),_.off("movestart",n),_.off("moveend",s))}}catch(e){console.warn("Error setting up map event handlers:",e);return}},r=[_,c,u,h,f,y],a[3]=y,a[4]=h,a[5]=_,a[6]=u,a[7]=c,a[8]=f,a[9]=o,a[10]=r):(o=a[9],r=a[10]),(0,b.useEffect)(o,r);t:{let e,t;if(h&&C){let t;if(a[11]!==C||a[12]!==l){let e;a[14]!==C?(e=e=>{try{let t=tn(e.coordinates),i=ts(e.coordinates);return C.contains([t,i])}catch(e){return console.warn("Error filtering marker by bounds:",e),!1}},a[14]=C,a[15]=e):e=a[15],t=ta(l.filter(e)),a[11]=C,a[12]=l,a[13]=t}else t=a[13];e=t}else e=l;if(!(void 0!==p&&p)||!_){n=e;break t}if(a[16]!==e||a[17]!==_){let i=0;try{i=_.getZoom()}catch{}t=tl(e,i),a[16]=e,a[17]=_,a[18]=t}else t=a[18];n=t}let E=n;i:{let e;if(!_||0===E.length){s=null;break i}a[19]!==L||a[20]!==E?(e=E.map(e=>(0,g.jsx)(to,{className:tr,longitude:tn(e.coordinates),latitude:ts(e.coordinates),anchor:e.anchor??"center",offset:e.offset,style:function(e,t){if(!e)return t?tC:tS;let i=tL.get(e);return i||(i={moving:{...e,...tC},idle:{...e,...tS}},tL.set(e,i)),t?i.moving:i.idle}(e.style,L),opacityWhenCovered:"0",subpixelPositioning:e.subpixel??!0,onClick:t=>{v.current&&(t.originalEvent.stopPropagation(),e.onClick?.(e.id,t.originalEvent))},children:e.content},e.id)),a[19]=L,a[20]=E,a[21]=e):e=a[21],s=e}let A=s;return x&&_&&A&&0!==E.length?A:null},tE=[0,G.R?-12:-40],tA=[0,G.R?-34:-80],tI={zIndex:V.h.battle},tT=e=>({width:e5.g[e].minWidth+6,height:e5.g[e].minHeight+6}),tR=tT("2xs"),tO=tT("xs"),tk=(tO.height-tR.height)/2,tz=([e,t])=>[e,t+tk],tj=tz(tE),tB=tz(tA),tD={width:tO.width,height:tO.height},tF={pointerEvents:"auto"},tN={duration:.25,ease:"easeOut"};function tU(e){return(0,V.n)(e.me?.region)}function tV(e){return e.mapOptions.type}function tG(e){return e.mapOptions.mapBattles}let tW=(0,b.memo)(function(){let e,t,i,o=(0,w.c)(12),r=(0,U.n)(),n=(0,C.U)(tG),s=(0,C.U)(tV),a=(0,U.Z)(),l=(0,C.U)(tU),c=(0,U.I)(),u=n&&("default"===s||"alliance"===s),[d,f]=(0,b.useState)(!1),p=(0,b.useRef)(!1),[h,m]=(0,b.useState)(!1),v=(0,b.useRef)(!1);o[0]===Symbol.for("react.memo_cache_sentinel")?(e=e=>{let t=e>=V.Z[eh.f.REGION];t!==v.current&&(v.current=t,m(t));let i=e>=V.Z[eh.f.MAX];i!==p.current&&(p.current=i,f(i))},o[0]=e):e=o[0];let _=e,y=d?"xs":"2xs",x=d?tO:tR;t:{let e;if(!r?.features?.length||!u){let e;o[1]===Symbol.for("react.memo_cache_sentinel")?(e=[],o[1]=e):e=o[1],t=e;break t}if(o[2]!==x||o[3]!==y||o[4]!==h||o[5]!==l||o[6]!==a||o[7]!==c||o[8]!==r.features){for(let t of(e=[],r.features)){let i=t.properties;if(!i.activeBattleId||!i.position)continue;let o=c.has(i.activeBattleId);if(!h&&!o)continue;let r=i.regionId===a||i.regionId===l;e.push({id:`battle-card-${i.activeBattleId}`,coordinates:i.position,anchor:"bottom",offset:h&&i.labelIcons?.length?tB:tj,width:x.width,height:x.height,priority:r?2:1*!!o,subpixel:!1,style:tI,content:(0,g.jsx)(e8.f,{style:tD,ai:"center",jc:"center",flexWrap:"nowrap",gap:0,pointerEvents:"none",children:(0,g.jsx)(e9.f.div,{layout:!0,style:tF,transition:tN,children:(0,g.jsx)(e6.f,{onMap:!0,layout:!0,floating:!0,battleId:i.activeBattleId,size:y,hideRegionName:!0})})})})}o[2]=x,o[3]=y,o[4]=h,o[5]=l,o[6]=a,o[7]=c,o[8]=r.features,o[9]=e}else e=o[9];t=e}let P=t;return u?(o[10]!==P?(i=(0,g.jsx)(tM,{markers:P,minZoom:V.Z[eh.f.COUNTRY],onZoomLevelChange:_,filterByViewport:!0,declutter:!0}),o[10]=P,o[11]=i):i=o[11],i):null}),t$=1,tH=1;class tZ{time=0;channels=new Map;animations=new Map;playing=!1;lastEngineTime=-1;addChannel(e){let{delay:t=0,duration:i=1/0,rate:o=1,repeat:r=1}=e,n=t$++,s={time:0,delay:t,duration:i,rate:o,repeat:r};return this._setChannelTime(s,this.time),this.channels.set(n,s),n}removeChannel(e){for(let[t,i]of(this.channels.delete(e),this.animations))i.channel===e&&this.detachAnimation(t)}isFinished(e){let t=this.channels.get(e);return void 0!==t&&this.time>=t.delay+t.duration*t.repeat}getTime(e){if(void 0===e)return this.time;let t=this.channels.get(e);return void 0===t?-1:t.time}setTime(e){for(let t of(this.time=Math.max(0,e),this.channels.values()))this._setChannelTime(t,this.time);for(let e of this.animations.values()){let{animation:t,channel:i}=e;t.setTime(this.getTime(i))}}play(){this.playing=!0}pause(){this.playing=!1,this.lastEngineTime=-1}reset(){this.setTime(0)}attachAnimation(e,t){let i=tH++;return this.animations.set(i,{animation:e,channel:t}),e.setTime(this.getTime(t)),i}detachAnimation(e){this.animations.delete(e)}update(e){this.playing&&(-1===this.lastEngineTime&&(this.lastEngineTime=e),this.setTime(this.time+(e-this.lastEngineTime)),this.lastEngineTime=e)}_setChannelTime(e,t){let i=t-e.delay;i>=e.duration*e.repeat?e.time=e.duration*e.rate:(e.time=Math.max(0,i)%e.duration,e.time*=e.rate)}}var tq=e.i(920266);Uint32Array.BYTES_PER_ELEMENT,tJ("colors");let tY=tJ("floatColors");tX("colors");let tK=tX("floatColors");function tJ(e){return`\
layout(std140) uniform ${e}Uniforms {
  float useByteColors;
} ${e};

vec3 ${e}_normalize(vec3 inputColor) {
  return ${e}.useByteColors > 0.5 ? inputColor / 255.0 : inputColor;
}

vec4 ${e}_normalize(vec4 inputColor) {
  return ${e}.useByteColors > 0.5 ? inputColor / 255.0 : inputColor;
}

vec4 ${e}_premultiplyAlpha(vec4 inputColor) {
  return vec4(inputColor.rgb * inputColor.a, inputColor.a);
}

vec4 ${e}_unpremultiplyAlpha(vec4 inputColor) {
  return inputColor.a > 0.0 ? vec4(inputColor.rgb / inputColor.a, inputColor.a) : vec4(0.0);
}

vec4 ${e}_premultiply_alpha(vec4 inputColor) {
  return ${e}_premultiplyAlpha(inputColor);
}

vec4 ${e}_unpremultiply_alpha(vec4 inputColor) {
  return ${e}_unpremultiplyAlpha(inputColor);
}
`}function tX(e){return`\
struct ${e}Uniforms {
  useByteColors: f32
};

@group(0) @binding(auto) var<uniform> ${e} : ${e}Uniforms;

fn ${e}_normalize(inputColor: vec3<f32>) -> vec3<f32> {
  return select(inputColor, inputColor / 255.0, ${e}.useByteColors > 0.5);
}

fn ${e}_normalize4(inputColor: vec4<f32>) -> vec4<f32> {
  return select(inputColor, inputColor / 255.0, ${e}.useByteColors > 0.5);
}

fn ${e}_premultiplyAlpha(inputColor: vec4<f32>) -> vec4<f32> {
  return vec4<f32>(inputColor.rgb * inputColor.a, inputColor.a);
}

fn ${e}_unpremultiplyAlpha(inputColor: vec4<f32>) -> vec4<f32> {
  return select(
    vec4<f32>(0.0),
    vec4<f32>(inputColor.rgb / inputColor.a, inputColor.a),
    inputColor.a > 0.0
  );
}

fn ${e}_premultiply_alpha(inputColor: vec4<f32>) -> vec4<f32> {
  return ${e}_premultiplyAlpha(inputColor);
}

fn ${e}_unpremultiply_alpha(inputColor: vec4<f32>) -> vec4<f32> {
  return ${e}_unpremultiplyAlpha(inputColor);
}
`}let tQ={name:"floatColors",props:{},uniforms:{},vs:tY,fs:tY,source:tK,uniformTypes:{useByteColors:"f32"},defaultUniforms:{useByteColors:!0}};var t0=e.i(906820);let t2=`\
precision highp int;

// #if (defined(SHADER_TYPE_FRAGMENT) && defined(LIGHTING_FRAGMENT)) || (defined(SHADER_TYPE_VERTEX) && defined(LIGHTING_VERTEX))
struct AmbientLight {
  vec3 color;
};

struct PointLight {
  vec3 color;
  vec3 position;
  vec3 attenuation; // 2nd order x:Constant-y:Linear-z:Exponential
};

struct SpotLight {
  vec3 color;
  vec3 position;
  vec3 direction;
  vec3 attenuation;
  vec2 coneCos;
};

struct DirectionalLight {
  vec3 color;
  vec3 direction;
};

struct UniformLight {
  vec3 color;
  vec3 position;
  vec3 direction;
  vec3 attenuation;
  vec2 coneCos;
};

layout(std140) uniform lightingUniforms {
  int enabled;
  int directionalLightCount;
  int pointLightCount;
  int spotLightCount;
  vec3 ambientColor;
  UniformLight lights[5];
} lighting;

PointLight lighting_getPointLight(int index) {
  UniformLight light = lighting.lights[index];
  return PointLight(light.color, light.position, light.attenuation);
}

SpotLight lighting_getSpotLight(int index) {
  UniformLight light = lighting.lights[lighting.pointLightCount + index];
  return SpotLight(light.color, light.position, light.direction, light.attenuation, light.coneCos);
}

DirectionalLight lighting_getDirectionalLight(int index) {
  UniformLight light =
    lighting.lights[lighting.pointLightCount + lighting.spotLightCount + index];
  return DirectionalLight(light.color, light.direction);
}

float getPointLightAttenuation(PointLight pointLight, float distance) {
  return pointLight.attenuation.x
       + pointLight.attenuation.y * distance
       + pointLight.attenuation.z * distance * distance;
}

float getSpotLightAttenuation(SpotLight spotLight, vec3 positionWorldspace) {
  vec3 light_direction = normalize(positionWorldspace - spotLight.position);
  float coneFactor = smoothstep(
    spotLight.coneCos.y,
    spotLight.coneCos.x,
    dot(normalize(spotLight.direction), light_direction)
  );
  float distanceAttenuation = getPointLightAttenuation(
    PointLight(spotLight.color, spotLight.position, spotLight.attenuation),
    distance(spotLight.position, positionWorldspace)
  );
  return distanceAttenuation / max(coneFactor, 0.0001);
}

// #endif
`,t3=`\
// #if (defined(SHADER_TYPE_FRAGMENT) && defined(LIGHTING_FRAGMENT)) || (defined(SHADER_TYPE_VERTEX) && defined(LIGHTING_VERTEX))
const MAX_LIGHTS: i32 = 5;

struct AmbientLight {
  color: vec3<f32>,
};

struct PointLight {
  color: vec3<f32>,
  position: vec3<f32>,
  attenuation: vec3<f32>, // 2nd order x:Constant-y:Linear-z:Exponential
};

struct SpotLight {
  color: vec3<f32>,
  position: vec3<f32>,
  direction: vec3<f32>,
  attenuation: vec3<f32>,
  coneCos: vec2<f32>,
};

struct DirectionalLight {
  color: vec3<f32>,
  direction: vec3<f32>,
};

struct UniformLight {
  color: vec3<f32>,
  position: vec3<f32>,
  direction: vec3<f32>,
  attenuation: vec3<f32>,
  coneCos: vec2<f32>,
};

struct lightingUniforms {
  enabled: i32,
  directionalLightCount: i32,
  pointLightCount: i32,
  spotLightCount: i32,
  ambientColor: vec3<f32>,
  lights: array<UniformLight, 5>,
};

@group(2) @binding(auto) var<uniform> lighting : lightingUniforms;

fn lighting_getPointLight(index: i32) -> PointLight {
  let light = lighting.lights[index];
  return PointLight(light.color, light.position, light.attenuation);
}

fn lighting_getSpotLight(index: i32) -> SpotLight {
  let light = lighting.lights[lighting.pointLightCount + index];
  return SpotLight(light.color, light.position, light.direction, light.attenuation, light.coneCos);
}

fn lighting_getDirectionalLight(index: i32) -> DirectionalLight {
  let light = lighting.lights[lighting.pointLightCount + lighting.spotLightCount + index];
  return DirectionalLight(light.color, light.direction);
}

fn getPointLightAttenuation(pointLight: PointLight, distance: f32) -> f32 {
  return pointLight.attenuation.x
       + pointLight.attenuation.y * distance
       + pointLight.attenuation.z * distance * distance;
}

fn getSpotLightAttenuation(spotLight: SpotLight, positionWorldspace: vec3<f32>) -> f32 {
  let lightDirection = normalize(positionWorldspace - spotLight.position);
  let coneFactor = smoothstep(
    spotLight.coneCos.y,
    spotLight.coneCos.x,
    dot(normalize(spotLight.direction), lightDirection)
  );
  let distanceAttenuation = getPointLightAttenuation(
    PointLight(spotLight.color, spotLight.position, spotLight.attenuation),
    distance(spotLight.position, positionWorldspace)
  );
  return distanceAttenuation / max(coneFactor, 0.0001);
}
`;function t1(e,t=!0){return e??t}function t4(e=[0,0,0],t=!0){return t?e.map(e=>e/255):[...e]}let t6={props:{},uniforms:{},name:"lighting",defines:{},uniformTypes:{enabled:"i32",directionalLightCount:"i32",pointLightCount:"i32",spotLightCount:"i32",ambientColor:"vec3<f32>",lights:[{color:"vec3<f32>",position:"vec3<f32>",direction:"vec3<f32>",attenuation:"vec3<f32>",coneCos:"vec2<f32>"},5]},defaultUniforms:t8(),bindingLayout:[{name:"lighting",group:2}],firstBindingSlot:0,source:t3,vs:t2,fs:t2,getUniforms:function(e,t={}){if(!(e=e?{...e}:e))return t8();e.lights&&(e={...e,...function(e){let t={pointLights:[],spotLights:[],directionalLights:[]};for(let i of e||[])switch(i.type){case"ambient":t.ambientLight=i;break;case"directional":t.directionalLights?.push(i);break;case"point":t.pointLights?.push(i);break;case"spot":t.spotLights?.push(i)}return t}(e.lights),lights:void 0});let{useByteColors:i,ambientLight:o,pointLights:r,spotLights:n,directionalLights:s}=e||{};if(!(o||r&&r.length>0||n&&n.length>0||s&&s.length>0))return{...t8(),enabled:0};let a={...t8(),...function({useByteColors:e,ambientLight:t,pointLights:i=[],spotLights:o=[],directionalLights:r=[]}){let n=t9(),s=0,a=0,l=0,c=0;for(let t of i){if(s>=5)break;n[s]={...n[s],color:t5(t,e),position:t.position,attenuation:t.attenuation||[1,0,0]},s++,a++}for(let t of o){var u;if(s>=5)break;n[s]={...n[s],color:t5(t,e),position:t.position,direction:t.direction,attenuation:t.attenuation||[1,0,0],coneCos:[Math.cos((u=t).innerConeAngle??0),Math.cos(u.outerConeAngle??Math.PI/4)]},s++,l++}for(let t of r){if(s>=5)break;n[s]={...n[s],color:t5(t,e),direction:t.direction},s++,c++}return i.length+o.length+r.length>5&&t0.f.warn("MAX_LIGHTS exceeded, truncating to 5")(),{ambientColor:t5(t,e),directionalLightCount:c,pointLightCount:a,spotLightCount:l,lights:n}}({useByteColors:i,ambientLight:o,pointLights:r,spotLights:n,directionalLights:s})};return void 0!==e.enabled&&(a.enabled=+!!e.enabled),a}};function t5(e={},t){let{color:i=[0,0,0],intensity:o=1}=e;return t4(i,t1(t,!0)).map(e=>e*o)}function t8(){return{enabled:1,directionalLightCount:0,pointLightCount:0,spotLightCount:0,ambientColor:[.1,.1,.1],lights:t9()}}function t9(){return Array.from({length:5},()=>({color:[1,1,1],position:[1,1,2],direction:[1,1,1],attenuation:[1,0,0],coneCos:[1,0]}))}let t7=`\
layout(std140) uniform phongMaterialUniforms {
  uniform bool unlit;
  uniform float ambient;
  uniform float diffuse;
  uniform float shininess;
  uniform vec3  specularColor;
} material;
`,ie=`\
layout(std140) uniform phongMaterialUniforms {
  uniform bool unlit;
  uniform float ambient;
  uniform float diffuse;
  uniform float shininess;
  uniform vec3  specularColor;
} material;

vec3 lighting_getLightColor(vec3 surfaceColor, vec3 light_direction, vec3 view_direction, vec3 normal_worldspace, vec3 color) {
  vec3 halfway_direction = normalize(light_direction + view_direction);
  float lambertian = dot(light_direction, normal_worldspace);
  float specular = 0.0;
  if (lambertian > 0.0) {
    float specular_angle = max(dot(normal_worldspace, halfway_direction), 0.0);
    specular = pow(specular_angle, material.shininess);
  }
  lambertian = max(lambertian, 0.0);
  return (lambertian * material.diffuse * surfaceColor + specular * floatColors_normalize(material.specularColor)) * color;
}

vec3 lighting_getLightColor(vec3 surfaceColor, vec3 cameraPosition, vec3 position_worldspace, vec3 normal_worldspace) {
  vec3 lightColor = surfaceColor;

  if (material.unlit) {
    return surfaceColor;
  }

  if (lighting.enabled == 0) {
    return lightColor;
  }

  vec3 view_direction = normalize(cameraPosition - position_worldspace);
  lightColor = material.ambient * surfaceColor * lighting.ambientColor;

  for (int i = 0; i < lighting.pointLightCount; i++) {
    PointLight pointLight = lighting_getPointLight(i);
    vec3 light_position_worldspace = pointLight.position;
    vec3 light_direction = normalize(light_position_worldspace - position_worldspace);
    float light_attenuation = getPointLightAttenuation(pointLight, distance(light_position_worldspace, position_worldspace));
    lightColor += lighting_getLightColor(surfaceColor, light_direction, view_direction, normal_worldspace, pointLight.color / light_attenuation);
  }

  for (int i = 0; i < lighting.spotLightCount; i++) {
    SpotLight spotLight = lighting_getSpotLight(i);
    vec3 light_position_worldspace = spotLight.position;
    vec3 light_direction = normalize(light_position_worldspace - position_worldspace);
    float light_attenuation = getSpotLightAttenuation(spotLight, position_worldspace);
    lightColor += lighting_getLightColor(surfaceColor, light_direction, view_direction, normal_worldspace, spotLight.color / light_attenuation);
  }

  for (int i = 0; i < lighting.directionalLightCount; i++) {
    DirectionalLight directionalLight = lighting_getDirectionalLight(i);
    lightColor += lighting_getLightColor(surfaceColor, -directionalLight.direction, view_direction, normal_worldspace, directionalLight.color);
  }
  
  return lightColor;
}
`,it=`\
struct phongMaterialUniforms {
  unlit: u32,
  ambient: f32,
  diffuse: f32,
  shininess: f32,
  specularColor: vec3<f32>,
};

@group(3) @binding(auto) var<uniform> phongMaterial : phongMaterialUniforms;

fn lighting_getLightColor(surfaceColor: vec3<f32>, light_direction: vec3<f32>, view_direction: vec3<f32>, normal_worldspace: vec3<f32>, color: vec3<f32>) -> vec3<f32> {
  let halfway_direction: vec3<f32> = normalize(light_direction + view_direction);
  var lambertian: f32 = dot(light_direction, normal_worldspace);
  var specular: f32 = 0.0;
  if (lambertian > 0.0) {
    let specular_angle = max(dot(normal_worldspace, halfway_direction), 0.0);
    specular = pow(specular_angle, phongMaterial.shininess);
  }
  lambertian = max(lambertian, 0.0);
  return (
    lambertian * phongMaterial.diffuse * surfaceColor +
    specular * floatColors_normalize(phongMaterial.specularColor)
  ) * color;
}

fn lighting_getLightColor2(surfaceColor: vec3<f32>, cameraPosition: vec3<f32>, position_worldspace: vec3<f32>, normal_worldspace: vec3<f32>) -> vec3<f32> {
  var lightColor: vec3<f32> = surfaceColor;

  if (phongMaterial.unlit != 0u) {
    return surfaceColor;
  }

  if (lighting.enabled == 0) {
    return lightColor;
  }

  let view_direction: vec3<f32> = normalize(cameraPosition - position_worldspace);
  lightColor = phongMaterial.ambient * surfaceColor * lighting.ambientColor;

  for (var i: i32 = 0; i < lighting.pointLightCount; i++) {
    let pointLight: PointLight = lighting_getPointLight(i);
    let light_position_worldspace: vec3<f32> = pointLight.position;
    let light_direction: vec3<f32> = normalize(light_position_worldspace - position_worldspace);
    let light_attenuation = getPointLightAttenuation(
      pointLight,
      distance(light_position_worldspace, position_worldspace)
    );
    lightColor += lighting_getLightColor(
      surfaceColor,
      light_direction,
      view_direction,
      normal_worldspace,
      pointLight.color / light_attenuation
    );
  }

  for (var i: i32 = 0; i < lighting.spotLightCount; i++) {
    let spotLight: SpotLight = lighting_getSpotLight(i);
    let light_position_worldspace: vec3<f32> = spotLight.position;
    let light_direction: vec3<f32> = normalize(light_position_worldspace - position_worldspace);
    let light_attenuation = getSpotLightAttenuation(spotLight, position_worldspace);
    lightColor += lighting_getLightColor(
      surfaceColor,
      light_direction,
      view_direction,
      normal_worldspace,
      spotLight.color / light_attenuation
    );
  }

  for (var i: i32 = 0; i < lighting.directionalLightCount; i++) {
    let directionalLight: DirectionalLight = lighting_getDirectionalLight(i);
    lightColor += lighting_getLightColor(surfaceColor, -directionalLight.direction, view_direction, normal_worldspace, directionalLight.color);
  }  
  
  return lightColor;
}

fn lighting_getSpecularLightColor(cameraPosition: vec3<f32>, position_worldspace: vec3<f32>, normal_worldspace: vec3<f32>) -> vec3<f32>{
  var lightColor = vec3<f32>(0, 0, 0);
  let surfaceColor = vec3<f32>(0, 0, 0);

  if (lighting.enabled != 0) {
    let view_direction = normalize(cameraPosition - position_worldspace);

    for (var i: i32 = 0; i < lighting.pointLightCount; i++) {
      let pointLight: PointLight = lighting_getPointLight(i);
      let light_position_worldspace: vec3<f32> = pointLight.position;
      let light_direction: vec3<f32> = normalize(light_position_worldspace - position_worldspace);
      let light_attenuation = getPointLightAttenuation(
        pointLight,
        distance(light_position_worldspace, position_worldspace)
      );
      lightColor += lighting_getLightColor(
        surfaceColor,
        light_direction,
        view_direction,
        normal_worldspace,
        pointLight.color / light_attenuation
      );
    }

    for (var i: i32 = 0; i < lighting.spotLightCount; i++) {
      let spotLight: SpotLight = lighting_getSpotLight(i);
      let light_position_worldspace: vec3<f32> = spotLight.position;
      let light_direction: vec3<f32> = normalize(light_position_worldspace - position_worldspace);
      let light_attenuation = getSpotLightAttenuation(spotLight, position_worldspace);
      lightColor += lighting_getLightColor(
        surfaceColor,
        light_direction,
        view_direction,
        normal_worldspace,
        spotLight.color / light_attenuation
      );
    }

    for (var i: i32 = 0; i < lighting.directionalLightCount; i++) {
        let directionalLight: DirectionalLight = lighting_getDirectionalLight(i);
        lightColor += lighting_getLightColor(surfaceColor, -directionalLight.direction, view_direction, normal_worldspace, directionalLight.color);
    }
  }
  return lightColor;
}
`,ii={props:{},name:"gouraudMaterial",bindingLayout:[{name:"gouraudMaterial",group:3}],vs:ie.replace("phongMaterial","gouraudMaterial"),fs:t7.replace("phongMaterial","gouraudMaterial"),source:it.replaceAll("phongMaterial","gouraudMaterial"),defines:{LIGHTING_VERTEX:!0},dependencies:[t6,tQ],uniformTypes:{unlit:"i32",ambient:"f32",diffuse:"f32",shininess:"f32",specularColor:"vec3<f32>"},defaultUniforms:{unlit:!1,ambient:.35,diffuse:.6,shininess:32,specularColor:[38.25,38.25,38.25]},getUniforms:e=>({...ii.defaultUniforms,...e})},io={name:"phongMaterial",firstBindingSlot:0,bindingLayout:[{name:"phongMaterial",group:3}],dependencies:[t6,tQ],source:it,vs:t7,fs:ie,defines:{LIGHTING_FRAGMENT:!0},uniformTypes:{unlit:"i32",ambient:"f32",diffuse:"f32",shininess:"f32",specularColor:"vec3<f32>"},defaultUniforms:{unlit:!1,ambient:.35,diffuse:.6,shininess:32,specularColor:[38.25,38.25,38.25]},getUniforms:e=>({...io.defaultUniforms,...e})},ir=`\
layout(std140) uniform layerUniforms {
  uniform float opacity;
} layer;
`,is={name:"layer",source:`\
struct LayerUniforms {
  opacity: f32,
};

@group(0) @binding(auto)
var<uniform> layer: LayerUniforms;
`,vs:ir,fs:ir,getUniforms:e=>({opacity:Math.pow(e.opacity,1/2.2)}),uniformTypes:{opacity:"f32"}},ia={name:"color",dependencies:[],source:`

@must_use
fn deckgl_premultiplied_alpha(fragColor: vec4<f32>) -> vec4<f32> {
    return vec4(fragColor.rgb * fragColor.a, fragColor.a); 
};
`,getUniforms:e=>({})},il="#define SMOOTH_EDGE_RADIUS 0.5",ic={name:"geometry",source:`\
const SMOOTH_EDGE_RADIUS: f32 = 0.5;

struct VertexGeometry {
  position: vec4<f32>,
  worldPosition: vec3<f32>,
  worldPositionAlt: vec3<f32>,
  normal: vec3<f32>,
  uv: vec2<f32>,
  pickingColor: vec3<f32>,
};

var<private> geometry_: VertexGeometry = VertexGeometry(
  vec4<f32>(0.0, 0.0, 1.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0),
  vec2<f32>(0.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0)
);

struct FragmentGeometry {
  uv: vec2<f32>,
};

var<private> fragmentGeometry: FragmentGeometry;

fn smoothedge(edge: f32, x: f32) -> f32 {
  return smoothstep(edge - SMOOTH_EDGE_RADIUS, edge + SMOOTH_EDGE_RADIUS, x);
}
`,vs:`\
${il}

struct VertexGeometry {
  vec4 position;
  vec3 worldPosition;
  vec3 worldPositionAlt;
  vec3 normal;
  vec2 uv;
  vec3 pickingColor;
} geometry = VertexGeometry(
  vec4(0.0, 0.0, 1.0, 0.0),
  vec3(0.0),
  vec3(0.0),
  vec3(0.0),
  vec2(0.0),
  vec3(0.0)
);
`,fs:`\
${il}

struct FragmentGeometry {
  vec2 uv;
};
FragmentGeometry geometry;

float smoothedge(float edge, float x) {
  return smoothstep(edge - SMOOTH_EDGE_RADIUS, edge + SMOOTH_EDGE_RADIUS, x);
}
`};var iu=e.i(633867),id=e.i(158966),ip=e.i(878307),ih=e.i(774652);function ig(e){let t,i={};return o=>{for(let r in o)if(!function(e,t){if(e===t)return!0;if(Array.isArray(e)){let i=e.length;if(!t||t.length!==i)return!1;for(let o=0;o<i;o++)if(e[o]!==t[o])return!1;return!0}return!1}(o[r],i[r])){t=e(o),i=o;break}return t}}let im=[0,0,0,0],iv=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0],i_=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],iy=[0,0,0],ix=[0,0,0],ib={default:-1,cartesian:0,lnglat:1,"meter-offsets":2,"lnglat-offsets":3};function iw(e){let t=ib[e];if(void 0===t)throw Error(`Invalid coordinateSystem: ${e}`);return t}let iP=ig(function({viewport:e,devicePixelRatio:t,coordinateSystem:i,coordinateOrigin:o}){let{projectionCenter:r,viewProjectionMatrix:n,originCommon:s,cameraPosCommon:a,shaderCoordinateOrigin:l,geospatialOrigin:c}=function(e,t,i){let{viewMatrixUncentered:o,projectionMatrix:r}=e,{viewMatrix:n,viewProjectionMatrix:s}=e,a=im,l=im,c=e.cameraPosition,{geospatialOrigin:u,shaderCoordinateOrigin:d,offsetMode:f}=iC(e,t,i);return f&&(l=e.projectPosition(u||d),c=[c[0]-l[0],c[1]-l[1],c[2]-l[2]],l[3]=1,a=ip.f.transformMat4([],l,s),n=o||n,s=id.f.multiply([],r,n),s=id.f.multiply([],s,iv)),{viewMatrix:n,viewProjectionMatrix:s,projectionCenter:a,originCommon:l,cameraPosCommon:c,shaderCoordinateOrigin:d,geospatialOrigin:u}}(e,i,o),u=e.getDistanceScales(),d=[e.width*t,e.height*t],f=ip.f.transformMat4([],[0,0,-e.focalDistance,1],e.projectionMatrix)[3]||1,p={coordinateSystem:iw(i),projectionMode:e.projectionMode,coordinateOrigin:l,commonOrigin:s.slice(0,3),center:r,pseudoMeters:!!e._pseudoMeters,viewportSize:d,devicePixelRatio:t,focalDistance:f,commonUnitsPerMeter:u.unitsPerMeter,commonUnitsPerWorldUnit:u.unitsPerMeter,commonUnitsPerWorldUnit2:iy,scale:e.scale,wrapLongitude:!1,viewProjectionMatrix:n,modelMatrix:i_,cameraPosition:a};if(c){let t=e.getDistanceScales(c);switch(i){case"meter-offsets":p.commonUnitsPerWorldUnit=t.unitsPerMeter,p.commonUnitsPerWorldUnit2=t.unitsPerMeter2;break;case"lnglat":case"lnglat-offsets":e._pseudoMeters||(p.commonUnitsPerMeter=t.unitsPerMeter),p.commonUnitsPerWorldUnit=t.unitsPerDegree,p.commonUnitsPerWorldUnit2=t.unitsPerDegree2;break;case"cartesian":p.commonUnitsPerWorldUnit=[1,1,t.unitsPerMeter[2]],p.commonUnitsPerWorldUnit2=[0,0,t.unitsPerMeter2[2]]}}if(e.projectionMode===ih.y.GLOBE&&"meter-offsets"===i){let e=o[0]*Math.PI/180,t=o[1]*Math.PI/180,i=Math.cos(t),r=((o[2]||0)/6370972+1)*256;p.commonOrigin=[Math.sin(e)*i*r,-Math.cos(e)*i*r,Math.sin(t)*r]}return p});function iC(e,t,i=ix){let o;i.length<3&&(i=[i[0],i[1],0]);let r=i,n=!0;switch(o="lnglat-offsets"===t||"meter-offsets"===t?i:e.isGeospatial?[Math.fround(e.longitude),Math.fround(e.latitude),0]:null,e.projectionMode){case ih.y.WEB_MERCATOR:"lnglat"===t?(o=[0,0,0],n=!1):"cartesian"===t&&(n=!1,o=e.unprojectPosition([Math.fround(e.center[0]),Math.fround(e.center[1]),0]));break;case ih.y.WEB_MERCATOR_AUTO_OFFSET:"lnglat"===t?r=o:"cartesian"===t&&(r=[Math.fround(e.center[0]),Math.fround(e.center[1]),0],o=e.unprojectPosition(r),r[0]-=i[0],r[1]-=i[1],r[2]-=i[2]);break;case ih.y.IDENTITY:(r=e.position.map(Math.fround))[2]=r[2]||0;break;case ih.y.GLOBE:n=!1,o=null;break;default:n=!1}return{geospatialOrigin:o,shaderCoordinateOrigin:r,offsetMode:n}}let iS=["default","lnglat","meter-offsets","lnglat-offsets","cartesian"].map(e=>`const COORDINATE_SYSTEM_${e.toUpperCase().replaceAll("-","_")}: i32 = ${iw(e)};`).join(""),iL=Object.keys(ih.y).map(e=>`const PROJECTION_MODE_${e}: i32 = ${ih.y[e]};`).join(""),iM=Object.keys(ih.f).map(e=>`const UNIT_${e.toUpperCase()}: i32 = ${ih.f[e]};`).join(""),iE=`\
${iS}
${iL}
${iM}

const TILE_SIZE: f32 = 512.0;
const PI: f32 = 3.1415926536;
const WORLD_SCALE: f32 = TILE_SIZE / (PI * 2.0);
const ZERO_64_LOW: vec3<f32> = vec3<f32>(0.0, 0.0, 0.0);
const EARTH_RADIUS: f32 = 6370972.0; // meters
const GLOBE_RADIUS: f32 = 256.0;

// -----------------------------------------------------------------------------
// Uniform block (converted from GLSL uniform block)
// -----------------------------------------------------------------------------
struct ProjectUniforms {
  wrapLongitude: i32,
  coordinateSystem: i32,
  commonUnitsPerMeter: vec3<f32>,
  projectionMode: i32,
  scale: f32,
  commonUnitsPerWorldUnit: vec3<f32>,
  commonUnitsPerWorldUnit2: vec3<f32>,
  center: vec4<f32>,
  modelMatrix: mat4x4<f32>,
  viewProjectionMatrix: mat4x4<f32>,
  viewportSize: vec2<f32>,
  devicePixelRatio: f32,
  focalDistance: f32,
  cameraPosition: vec3<f32>,
  coordinateOrigin: vec3<f32>,
  commonOrigin: vec3<f32>,
  pseudoMeters: i32,
};

@group(0) @binding(auto)
var<uniform> project: ProjectUniforms;

// -----------------------------------------------------------------------------
// Geometry data shared across the project helpers.
// The active layer shader is responsible for populating this private module
// state before calling the project functions below.
// -----------------------------------------------------------------------------

// Structure to carry additional geometry data used by deck.gl filters.
struct Geometry {
  worldPosition: vec3<f32>,
  worldPositionAlt: vec3<f32>,
  position: vec4<f32>,
  normal: vec3<f32>,
  uv: vec2<f32>,
  pickingColor: vec3<f32>,
};

var<private> geometry: Geometry;
`,iA=`\
${iE}

// -----------------------------------------------------------------------------
// Functions
// -----------------------------------------------------------------------------

// Returns an adjustment factor for commonUnitsPerMeter
fn _project_size_at_latitude(lat: f32) -> f32 {
  let y = clamp(lat, -89.9, 89.9);
  return 1.0 / cos(radians(y));
}

// Overloaded version: scales a value in meters at a given latitude.
fn _project_size_at_latitude_m(meters: f32, lat: f32) -> f32 {
  return meters * project.commonUnitsPerMeter.z * _project_size_at_latitude(lat);
}

// Computes a non-linear scale factor based on geometry.
// (Note: This function relies on "geometry" being provided.)
fn project_size() -> f32 {
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR &&
      project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT &&
      project.pseudoMeters == 0) {
    if (geometry.position.w == 0.0) {
      return _project_size_at_latitude(geometry.worldPosition.y);
    }
    let y: f32 = geometry.position.y / TILE_SIZE * 2.0 - 1.0;
    let y2 = y * y;
    let y4 = y2 * y2;
    let y6 = y4 * y2;
    return 1.0 + 4.9348 * y2 + 4.0587 * y4 + 1.5642 * y6;
  }
  return 1.0;
}

// Overloads to scale offsets (meters to world units)
fn project_size_float(meters: f32) -> f32 {
  return meters * project.commonUnitsPerMeter.z * project_size();
}

fn project_size_vec2(meters: vec2<f32>) -> vec2<f32> {
  return meters * project.commonUnitsPerMeter.xy * project_size();
}

fn project_size_vec3(meters: vec3<f32>) -> vec3<f32> {
  return meters * project.commonUnitsPerMeter * project_size();
}

fn project_size_vec4(meters: vec4<f32>) -> vec4<f32> {
  return vec4<f32>(meters.xyz * project.commonUnitsPerMeter, meters.w);
}

// Returns a rotation matrix aligning the z‑axis with the given up vector.
fn project_get_orientation_matrix(up: vec3<f32>) -> mat3x3<f32> {
  let uz = normalize(up);
  let ux = select(
    vec3<f32>(1.0, 0.0, 0.0),
    normalize(vec3<f32>(uz.y, -uz.x, 0.0)),
    abs(uz.z) == 1.0
  );
  let uy = cross(uz, ux);
  return mat3x3<f32>(ux, uy, uz);
}

// Since WGSL does not support "out" parameters, we return a struct.
struct RotationResult {
  needsRotation: bool,
  transform: mat3x3<f32>,
};

fn project_needs_rotation(commonPosition: vec3<f32>) -> RotationResult {
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    return RotationResult(true, project_get_orientation_matrix(commonPosition));
  } else {
    return RotationResult(false, mat3x3<f32>());  // identity alternative if needed
  };
}

// Projects a normal vector from the current coordinate system to world space.
fn project_normal(vector: vec3<f32>) -> vec3<f32> {
  let normal_modelspace = project.modelMatrix * vec4<f32>(vector, 0.0);
  var n = normalize(normal_modelspace.xyz * project.commonUnitsPerMeter);
  let rotResult = project_needs_rotation(geometry.position.xyz);
  if (rotResult.needsRotation) {
    n = rotResult.transform * n;
  }
  return n;
}

// Applies a scale offset based on y-offset (dy)
fn project_offset_(offset: vec4<f32>) -> vec4<f32> {
  let dy: f32 = offset.y;
  let commonUnitsPerWorldUnit = project.commonUnitsPerWorldUnit + project.commonUnitsPerWorldUnit2 * dy;
  return vec4<f32>(offset.xyz * commonUnitsPerWorldUnit, offset.w);
}

// Projects lng/lat coordinates to a unit tile [0,1]
fn project_mercator_(lnglat: vec2<f32>) -> vec2<f32> {
  var x = lnglat.x;
  if (project.wrapLongitude != 0) {
    x = ((x + 180.0) % 360.0) - 180.0;
  }
  let y = clamp(lnglat.y, -89.9, 89.9);
  return vec2<f32>(
    radians(x) + PI,
    PI + log(tan_fp32(PI * 0.25 + radians(y) * 0.5))
  ) * WORLD_SCALE;
}

// Projects lng/lat/z coordinates for a globe projection.
fn project_globe_(lnglatz: vec3<f32>) -> vec3<f32> {
  let lambda = radians(lnglatz.x);
  let phi = radians(lnglatz.y);
  let cosPhi = cos(phi);
  let D = (lnglatz.z / EARTH_RADIUS + 1.0) * GLOBE_RADIUS;
  return vec3<f32>(
    sin(lambda) * cosPhi,
    -cos(lambda) * cosPhi,
    sin(phi)
  ) * D;
}

// Mercator y of project_mercator_'s latitude clamp: log(tan(PI / 4 + radians(89.9) / 2))
const MAX_MERCATOR_Y: f32 = 7.0439589847;

// Inverse of project_globe_ followed by project_mercator_, without forming lat/lng:
// Mercator y = atanh(sin(lat)) = log((D + |z|) / |xy|), which stays accurate near the poles
fn project_globe_to_mercator_(spherePos: vec3<f32>) -> vec2<f32> {
  let D = length(spherePos);
  let h = max(length(spherePos.xy), 1e-20);
  let y = sign(spherePos.z) * min(log((D + abs(spherePos.z)) / h), MAX_MERCATOR_Y);
  let x = atan2(spherePos.x, -spherePos.y);
  return (vec2<f32>(x, y) + PI) * WORLD_SCALE;
}

// Flat common space (Mercator or cartesian) of a common position; identity except under GLOBE.
// WGSL has no function overloading: pass position.xyz for a vec4. See project.glsl.ts.
fn project_common_position_to_flat(commonPosition: vec3<f32>) -> vec2<f32> {
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    return project_globe_to_mercator_(commonPosition);
  }
  return commonPosition.xy;
}

// World copy of a flat x nearest to referenceX
fn project_wrap_flat_x_(x: f32, referenceX: f32) -> f32 {
  return x - TILE_SIZE * floor((x - referenceX) / TILE_SIZE + 0.5);
}

// Flat position in the world copy nearest to referenceX (e.g. a bounds centre); geospatial only
fn project_common_position_to_flat_wrapped(commonPosition: vec3<f32>, referenceX: f32) -> vec2<f32> {
  var flatPosition = project_common_position_to_flat(commonPosition);
  if (project.projectionMode != PROJECTION_MODE_IDENTITY) {
    flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
  }
  return flatPosition;
}

// Flat position continuous across the antimeridian under GLOBE (seam moved opposite referenceX,
// e.g. the camera); identity for flat modes. For periodic patterns.
fn project_common_position_to_flat_continuous(commonPosition: vec3<f32>, referenceX: f32) -> vec2<f32> {
  var flatPosition = project_common_position_to_flat(commonPosition);
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
  }
  return flatPosition;
}

// Projects positions (with an optional 64-bit low part) from the input
// coordinate system to the common space.
fn project_position_vec4_f64(position: vec4<f32>, position64Low: vec3<f32>) -> vec4<f32> {
  var position_world = project.modelMatrix * position;

  // Work around for a Mac+NVIDIA bug:
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR) {
    if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
      return vec4<f32>(
        project_mercator_(position_world.xy),
        _project_size_at_latitude_m(position_world.z, position_world.y),
        position_world.w
      );
    }
    if (project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN) {
      position_world = vec4f(position_world.xyz + project.coordinateOrigin, position_world.w);
    }
  }
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
      return vec4<f32>(
        project_globe_(position_world.xyz),
        position_world.w
      );
    }
    if (project.coordinateSystem == COORDINATE_SYSTEM_METER_OFFSETS) {
      let enuMatrix = project_get_orientation_matrix(project.commonOrigin);
      let metersToCommon = GLOBE_RADIUS / EARTH_RADIUS;
      let offsetCommon = (enuMatrix * vec3<f32>(-position_world.x, -position_world.y, position_world.z)) * metersToCommon;
      return vec4<f32>(project.commonOrigin + offsetCommon, position_world.w);
    }
  }
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET) {
    if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
      if (abs(position_world.y - project.coordinateOrigin.y) > 0.25) {
        return vec4<f32>(
          project_mercator_(position_world.xy) - project.commonOrigin.xy,
          project_size_float(position_world.z),
          position_world.w
        );
      }
    }
  }
  if (project.projectionMode == PROJECTION_MODE_IDENTITY ||
      (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET &&
       (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
        project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN))) {
    position_world = vec4f(position_world.xyz - project.coordinateOrigin, position_world.w);
  }

  return project_offset_(position_world) +
         project_offset_(project.modelMatrix * vec4<f32>(position64Low, 0.0));
}

// Overloaded versions for different input types.
fn project_position_vec4_f32(position: vec4<f32>) -> vec4<f32> {
  return project_position_vec4_f64(position, ZERO_64_LOW);
}

fn project_position_vec3_f64(position: vec3<f32>, position64Low: vec3<f32>) -> vec3<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 1.0), position64Low);
  return projected_position.xyz;
}

fn project_position_vec3_f32(position: vec3<f32>) -> vec3<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 1.0), ZERO_64_LOW);
  return projected_position.xyz;
}

fn project_position_vec2_f32(position: vec2<f32>) -> vec2<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 0.0, 1.0), ZERO_64_LOW);
  return projected_position.xy;
}

// Transforms a common space position to clip space.
fn project_common_position_to_clipspace_with_projection(position: vec4<f32>, viewProjectionMatrix: mat4x4<f32>, center: vec4<f32>) -> vec4<f32> {
  var clipPosition = viewProjectionMatrix * position + center;
  // deck.gl projection matrices use WebGL's [-w, w] depth range; WebGPU clips z to [0, w].
  clipPosition.z = (clipPosition.z + clipPosition.w) * 0.5;
  return clipPosition;
}

// Uses the project viewProjectionMatrix and center.
fn project_common_position_to_clipspace(position: vec4<f32>) -> vec4<f32> {
  return project_common_position_to_clipspace_with_projection(position, project.viewProjectionMatrix, project.center);
}

// Returns a clip space offset corresponding to a given number of screen pixels.
fn project_pixel_size_to_clipspace(pixels: vec2<f32>) -> vec2<f32> {
  let offset = pixels / project.viewportSize * project.devicePixelRatio * 2.0;
  return offset * project.focalDistance;
}

fn project_meter_size_to_pixel(meters: f32) -> f32 {
  return project_size_float(meters) * project.scale;
}

fn project_unit_size_to_pixel(size: f32, unit: i32) -> f32 {
  if (unit == UNIT_METERS) {
    return project_meter_size_to_pixel(size);
  } else if (unit == UNIT_COMMON) {
    return size * project.scale;
  }
  // UNIT_PIXELS: no scaling applied.
  return size;
}

fn project_pixel_size_float(pixels: f32) -> f32 {
  return pixels / project.scale;
}

fn project_pixel_size_vec2(pixels: vec2<f32>) -> vec2<f32> {
  return pixels / project.scale;
}
`,iI=["default","lnglat","meter-offsets","lnglat-offsets","cartesian"].map(e=>`const int COORDINATE_SYSTEM_${e.toUpperCase().replaceAll("-","_")} = ${iw(e)};`).join(""),iT=Object.keys(ih.y).map(e=>`const int PROJECTION_MODE_${e} = ${ih.y[e]};`).join(""),iR=Object.keys(ih.f).map(e=>`const int UNIT_${e.toUpperCase()} = ${ih.f[e]};`).join(""),iO=`\
${iI}
${iT}
${iR}
layout(std140) uniform projectUniforms {
bool wrapLongitude;
int coordinateSystem;
vec3 commonUnitsPerMeter;
int projectionMode;
float scale;
vec3 commonUnitsPerWorldUnit;
vec3 commonUnitsPerWorldUnit2;
vec4 center;
mat4 modelMatrix;
mat4 viewProjectionMatrix;
vec2 viewportSize;
float devicePixelRatio;
float focalDistance;
vec3 cameraPosition;
vec3 coordinateOrigin;
vec3 commonOrigin;
bool pseudoMeters;
} project;
const float TILE_SIZE = 512.0;
const float PI = 3.1415926536;
const float WORLD_SCALE = TILE_SIZE / (PI * 2.0);
const vec3 ZERO_64_LOW = vec3(0.0);
const float EARTH_RADIUS = 6370972.0;
const float GLOBE_RADIUS = 256.0;
float project_size_at_latitude(float lat) {
float y = clamp(lat, -89.9, 89.9);
return 1.0 / cos(radians(y));
}
float project_size() {
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR &&
project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT &&
project.pseudoMeters == false) {
if (geometry.position.w == 0.0) {
return project_size_at_latitude(geometry.worldPosition.y);
}
float y = geometry.position.y / TILE_SIZE * 2.0 - 1.0;
float y2 = y * y;
float y4 = y2 * y2;
float y6 = y4 * y2;
return 1.0 + 4.9348 * y2 + 4.0587 * y4 + 1.5642 * y6;
}
return 1.0;
}
float project_size_at_latitude(float meters, float lat) {
return meters * project.commonUnitsPerMeter.z * project_size_at_latitude(lat);
}
float project_size(float meters) {
return meters * project.commonUnitsPerMeter.z * project_size();
}
vec2 project_size(vec2 meters) {
return meters * project.commonUnitsPerMeter.xy * project_size();
}
vec3 project_size(vec3 meters) {
return meters * project.commonUnitsPerMeter * project_size();
}
vec4 project_size(vec4 meters) {
return vec4(meters.xyz * project.commonUnitsPerMeter, meters.w);
}
mat3 project_get_orientation_matrix(vec3 up) {
vec3 uz = normalize(up);
vec3 ux = abs(uz.z) == 1.0 ? vec3(1.0, 0.0, 0.0) : normalize(vec3(uz.y, -uz.x, 0));
vec3 uy = cross(uz, ux);
return mat3(ux, uy, uz);
}
bool project_needs_rotation(vec3 commonPosition, out mat3 transform) {
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
transform = project_get_orientation_matrix(commonPosition);
return true;
}
return false;
}
vec3 project_normal(vec3 vector) {
vec4 normal_modelspace = project.modelMatrix * vec4(vector, 0.0);
vec3 n = normalize(normal_modelspace.xyz * project.commonUnitsPerMeter);
mat3 rotation;
if (project_needs_rotation(geometry.position.xyz, rotation)) {
n = rotation * n;
}
return n;
}
vec4 project_offset_(vec4 offset) {
float dy = offset.y;
vec3 commonUnitsPerWorldUnit = project.commonUnitsPerWorldUnit + project.commonUnitsPerWorldUnit2 * dy;
return vec4(offset.xyz * commonUnitsPerWorldUnit, offset.w);
}
vec2 project_mercator_(vec2 lnglat) {
float x = lnglat.x;
if (project.wrapLongitude) {
x = mod(x + 180., 360.0) - 180.;
}
float y = clamp(lnglat.y, -89.9, 89.9);
return vec2(
radians(x) + PI,
PI + log(tan_fp32(PI * 0.25 + radians(y) * 0.5))
) * WORLD_SCALE;
}
vec3 project_globe_(vec3 lnglatz) {
float lambda = radians(lnglatz.x);
float phi = radians(lnglatz.y);
float cosPhi = cos(phi);
float D = (lnglatz.z / EARTH_RADIUS + 1.0) * GLOBE_RADIUS;
return vec3(
sin(lambda) * cosPhi,
-cos(lambda) * cosPhi,
sin(phi)
) * D;
}
const float MAX_MERCATOR_Y = 7.0439589847;
vec2 project_globe_to_mercator_(vec3 spherePos) {
float D = length(spherePos);
float h = max(length(spherePos.xy), 1e-20);
float y = sign(spherePos.z) * min(log((D + abs(spherePos.z)) / h), MAX_MERCATOR_Y);
float x = atan(spherePos.x, -spherePos.y);
return (vec2(x, y) + PI) * WORLD_SCALE;
}
vec2 project_common_position_to_flat(vec3 commonPosition) {
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
return project_globe_to_mercator_(commonPosition);
}
return commonPosition.xy;
}
vec2 project_common_position_to_flat(vec4 commonPosition) {
return project_common_position_to_flat(commonPosition.xyz);
}
float project_wrap_flat_x_(float x, float referenceX) {
return x - TILE_SIZE * floor((x - referenceX) / TILE_SIZE + 0.5);
}
vec2 project_common_position_to_flat_wrapped(vec3 commonPosition, float referenceX) {
vec2 flatPosition = project_common_position_to_flat(commonPosition);
if (project.projectionMode != PROJECTION_MODE_IDENTITY) {
flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
}
return flatPosition;
}
vec2 project_common_position_to_flat_wrapped(vec4 commonPosition, float referenceX) {
return project_common_position_to_flat_wrapped(commonPosition.xyz, referenceX);
}
vec2 project_common_position_to_flat_continuous(vec3 commonPosition, float referenceX) {
vec2 flatPosition = project_common_position_to_flat(commonPosition);
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
}
return flatPosition;
}
vec2 project_common_position_to_flat_continuous(vec4 commonPosition, float referenceX) {
return project_common_position_to_flat_continuous(commonPosition.xyz, referenceX);
}
vec4 project_position(vec4 position, vec3 position64Low) {
vec4 position_world = project.modelMatrix * position;
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
return vec4(
project_mercator_(position_world.xy),
project_size_at_latitude(position_world.z, position_world.y),
position_world.w
);
}
if (project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN) {
position_world.xyz += project.coordinateOrigin;
}
}
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
return vec4(
project_globe_(position_world.xyz),
position_world.w
);
}
if (project.coordinateSystem == COORDINATE_SYSTEM_METER_OFFSETS) {
mat3 enuMatrix = project_get_orientation_matrix(project.commonOrigin);
float metersToCommon = GLOBE_RADIUS / EARTH_RADIUS;
vec3 offsetCommon = (enuMatrix * vec3(-position_world.xy, position_world.z)) * metersToCommon;
return vec4(project.commonOrigin + offsetCommon, position_world.w);
}
}
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
if (abs(position_world.y - project.coordinateOrigin.y) > 0.25) {
return vec4(
project_mercator_(position_world.xy) - project.commonOrigin.xy,
project_size(position_world.z),
position_world.w
);
}
}
}
if (project.projectionMode == PROJECTION_MODE_IDENTITY ||
(project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET &&
(project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN))) {
position_world.xyz -= project.coordinateOrigin;
}
return project_offset_(position_world) + project_offset_(project.modelMatrix * vec4(position64Low, 0.0));
}
vec4 project_position(vec4 position) {
return project_position(position, ZERO_64_LOW);
}
vec3 project_position(vec3 position, vec3 position64Low) {
vec4 projected_position = project_position(vec4(position, 1.0), position64Low);
return projected_position.xyz;
}
vec3 project_position(vec3 position) {
vec4 projected_position = project_position(vec4(position, 1.0), ZERO_64_LOW);
return projected_position.xyz;
}
vec2 project_position(vec2 position) {
vec4 projected_position = project_position(vec4(position, 0.0, 1.0), ZERO_64_LOW);
return projected_position.xy;
}
vec4 project_common_position_to_clipspace(vec4 position, mat4 viewProjectionMatrix, vec4 center) {
return viewProjectionMatrix * position + center;
}
vec4 project_common_position_to_clipspace(vec4 position) {
return project_common_position_to_clipspace(position, project.viewProjectionMatrix, project.center);
}
vec2 project_pixel_size_to_clipspace(vec2 pixels) {
vec2 offset = pixels / project.viewportSize * project.devicePixelRatio * 2.0;
return offset * project.focalDistance;
}
float project_size_to_pixel(float meters) {
return project_size(meters) * project.scale;
}
vec2 project_size_to_pixel(vec2 meters) {
return project_size(meters) * project.scale;
}
float project_size_to_pixel(float size, int unit) {
if (unit == UNIT_METERS) return project_size_to_pixel(size);
if (unit == UNIT_COMMON) return size * project.scale;
return size;
}
float project_pixel_size(float pixels) {
return pixels / project.scale;
}
vec2 project_pixel_size(vec2 pixels) {
return pixels / project.scale;
}
`,ik={},iz={name:"project",dependencies:[iu.f,ic],source:iA,vs:iO,getUniforms:function(e=ik){return"viewport"in e?function({viewport:e,devicePixelRatio:t=1,modelMatrix:i=null,coordinateSystem:o="default",coordinateOrigin:r=ix,autoWrapLongitude:n=!1}){"default"===o&&(o=e.isGeospatial?"lnglat":"cartesian");let s=iP({viewport:e,devicePixelRatio:t,coordinateSystem:o,coordinateOrigin:r});return s.wrapLongitude=n,s.modelMatrix=i||i_,s}(e):{}},uniformTypes:{wrapLongitude:"f32",coordinateSystem:"i32",commonUnitsPerMeter:"vec3<f32>",projectionMode:"i32",scale:"f32",commonUnitsPerWorldUnit:"vec3<f32>",commonUnitsPerWorldUnit2:"vec3<f32>",center:"vec4<f32>",modelMatrix:"mat4x4<f32>",viewProjectionMatrix:"mat4x4<f32>",viewportSize:"vec2<f32>",devicePixelRatio:"f32",focalDistance:"f32",cameraPosition:"vec3<f32>",coordinateOrigin:"vec3<f32>",commonOrigin:"vec3<f32>",pseudoMeters:"f32"}},ij={name:"project32",dependencies:[iz],source:`\
// Define a structure to hold both the clip-space position and the common position.
struct ProjectResult {
  clipPosition: vec4<f32>,
  commonPosition: vec4<f32>,
};

// This function mimics the GLSL version with the 'out' parameter by returning both values.
fn project_position_to_clipspace_and_commonspace(
    position: vec3<f32>,
    position64Low: vec3<f32>,
    offset: vec3<f32>
) -> ProjectResult {
  // Compute the projected position.
  let projectedPosition: vec3<f32> = project_position_vec3_f64(position, position64Low);

  // Start with the provided offset.
  var finalOffset: vec3<f32> = offset;

  // Get whether a rotation is needed and the rotation matrix.
  let rotationResult = project_needs_rotation(projectedPosition);

  // If rotation is needed, update the offset.
  if (rotationResult.needsRotation) {
    finalOffset = rotationResult.transform * offset;
  }

  // Compute the common position.
  let commonPosition: vec4<f32> = vec4<f32>(projectedPosition + finalOffset, 1.0);

  // Convert to clip-space.
  let clipPosition: vec4<f32> = project_common_position_to_clipspace(commonPosition);

  return ProjectResult(clipPosition, commonPosition);
}

// A convenience overload that returns only the clip-space position.
fn project_position_to_clipspace(
    position: vec3<f32>,
    position64Low: vec3<f32>,
    offset: vec3<f32>
) -> vec4<f32> {
  return project_position_to_clipspace_and_commonspace(position, position64Low, offset).clipPosition;
}
`,vs:`\
vec4 project_position_to_clipspace(
  vec3 position, vec3 position64Low, vec3 offset, out vec4 commonPosition
) {
  vec3 projectedPosition = project_position(position, position64Low);
  mat3 rotation;
  if (project_needs_rotation(projectedPosition, rotation)) {
    // offset is specified as ENU
    // when in globe projection, rotate offset so that the ground alighs with the surface of the globe
    offset = rotation * offset;
  }
  commonPosition = vec4(projectedPosition + offset, 1.0);
  return project_common_position_to_clipspace(commonPosition);
}

vec4 project_position_to_clipspace(
  vec3 position, vec3 position64Low, vec3 offset
) {
  vec4 commonPosition;
  return project_position_to_clipspace(position, position64Low, offset, commonPosition);
}
`};var iB=e.i(506207),iD=e.i(756492),iF=e.i(645235);let iN=`
layout(std140) uniform shadowUniforms {
  bool drawShadowMap;
  bool useShadowMap;
  vec4 color;
  highp int lightId;
  float lightCount;
  mat4 viewProjectionMatrix0;
  mat4 viewProjectionMatrix1;
  vec4 projectCenter0;
  vec4 projectCenter1;
} shadow;
`,iU=`
const int max_lights = 2;

out vec3 shadow_vPosition[max_lights];

vec4 shadow_setVertexPosition(vec4 position_commonspace) {
  mat4 viewProjectionMatrices[max_lights];
  viewProjectionMatrices[0] = shadow.viewProjectionMatrix0;
  viewProjectionMatrices[1] = shadow.viewProjectionMatrix1;
  vec4 projectCenters[max_lights];
  projectCenters[0] = shadow.projectCenter0;
  projectCenters[1] = shadow.projectCenter1;

  if (shadow.drawShadowMap) {
    return project_common_position_to_clipspace(position_commonspace, viewProjectionMatrices[shadow.lightId], projectCenters[shadow.lightId]);
  }
  if (shadow.useShadowMap) {
    for (int i = 0; i < max_lights; i++) {
      if(i < int(shadow.lightCount)) {
        vec4 shadowMap_position = project_common_position_to_clipspace(position_commonspace, viewProjectionMatrices[i], projectCenters[i]);
        shadow_vPosition[i] = (shadowMap_position.xyz / shadowMap_position.w + 1.0) / 2.0;
      }
    }
  }
  return gl_Position;
}
`,iV=`
${iN}
${iU}
`,iG=`
const int max_lights = 2;
uniform sampler2D shadow_uShadowMap0;
uniform sampler2D shadow_uShadowMap1;

in vec3 shadow_vPosition[max_lights];

const vec4 bitPackShift = vec4(1.0, 255.0, 65025.0, 16581375.0);
const vec4 bitUnpackShift = 1.0 / bitPackShift;
const vec4 bitMask = vec4(1.0 / 255.0, 1.0 / 255.0, 1.0 / 255.0,  0.0);

float shadow_getShadowWeight(vec3 position, sampler2D shadowMap) {
  vec4 rgbaDepth = texture(shadowMap, position.xy);

  float z = dot(rgbaDepth, bitUnpackShift);
  return smoothstep(0.001, 0.01, position.z - z);
}

vec4 shadow_filterShadowColor(vec4 color) {
  if (shadow.drawShadowMap) {
    vec4 rgbaDepth = fract(gl_FragCoord.z * bitPackShift);
    rgbaDepth -= rgbaDepth.gbaa * bitMask;
    return rgbaDepth;
  }
  if (shadow.useShadowMap) {
    float shadowAlpha = 0.0;
    shadowAlpha += shadow_getShadowWeight(shadow_vPosition[0], shadow_uShadowMap0);
    if(shadow.lightCount > 1.0) {
      shadowAlpha += shadow_getShadowWeight(shadow_vPosition[1], shadow_uShadowMap1);
    }
    shadowAlpha *= shadow.color.a / shadow.lightCount;
    float blendedAlpha = shadowAlpha + color.a * (1.0 - shadowAlpha);

    return vec4(
      mix(color.rgb, shadow.color.rgb, shadowAlpha / blendedAlpha),
      blendedAlpha
    );
  }
  return color;
}
`,iW=`
${iN}
${iG}
`,i$=ig(function({viewport:e,center:t}){return new iD.f(e.viewProjectionMatrix).invert().transform(t)}),iH=ig(function({viewport:e,shadowMatrices:t}){let i=[],o=function(e){let{width:t,height:i,pixelUnprojectionMatrix:o}=e,r=[[0,0],[t,0],[t,i],[0,i]],n=r.map(([e,t])=>(0,iF.w)([e,t,-1],o)),s=r.map(([e,t])=>(0,iF.w)([e,t,1],o));if(!e.isGeospatial)return n.concat(s);let a=n.concat(s).filter(e=>e[2]>=0);for(let e=0;e<4;e++){let t=(e+1)%4;for(let[i,o]of[[n[e],s[e]],[n[e],n[t]],[s[e],s[t]]])if(i[2]<0!=o[2]<0){let e=i[2]/(i[2]-o[2]);a.push([i[0]+(o[0]-i[0])*e,i[1]+(o[1]-i[1])*e,0])}}return a.length>0?a:n.concat(s)}(e);for(let r of t){let t=r.clone().translate(new iB.f(e.center).negate()),n=o.map(e=>t.transform(e)),s=new iD.f().ortho({left:Math.min(...n.map(e=>e[0])),right:Math.max(...n.map(e=>e[0])),bottom:Math.min(...n.map(e=>e[1])),top:Math.max(...n.map(e=>e[1])),near:Math.min(...n.map(e=>-e[2])),far:Math.max(...n.map(e=>-e[2]))});i.push(s.multiplyRight(r))}return i}),iZ=[0,0,0,1],iq=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0],iY={name:"shadow",dependencies:[iz],vs:iV,fs:iW,inject:{"vs:DECKGL_FILTER_GL_POSITION":`
    position = shadow_setVertexPosition(geometry.position);
    `,"fs:DECKGL_FILTER_COLOR":`
    color = shadow_filterShadowColor(color);
    `},getUniforms:function(e){let{shadowEnabled:t=!0,project:i}=e;if(!t||!i||!e.shadowMatrices||!e.shadowMatrices.length)return{drawShadowMap:!1,useShadowMap:!1,shadow_uShadowMap0:e.dummyShadowMap,shadow_uShadowMap1:e.dummyShadowMap};let o=iz.getUniforms(i),r=i$({viewport:i.viewport,center:o.center}),n=[],s=iH({shadowMatrices:e.shadowMatrices,viewport:i.viewport}).slice();for(let t=0;t<e.shadowMatrices.length;t++){let e=s[t],a=e.clone().translate(new iB.f(i.viewport.center).negate());o.coordinateSystem===iw("lnglat")&&o.projectionMode===ih.y.WEB_MERCATOR?(s[t]=a,n[t]=r):(s[t]=e.clone().multiplyRight(iq),n[t]=a.transform(r))}let a={drawShadowMap:!!e.drawToShadowMap,useShadowMap:!!e.shadowMaps&&e.shadowMaps.length>0,color:e.shadowColor||iZ,lightId:e.shadowLightId||0,lightCount:e.shadowMatrices.length,shadow_uShadowMap0:e.dummyShadowMap,shadow_uShadowMap1:e.dummyShadowMap};for(let e=0;e<s.length;e++)a[`viewProjectionMatrix${e}`]=s[e],a[`projectCenter${e}`]=n[e];for(let t=0;t<2;t++)a[`shadow_uShadowMap${t}`]=e.shadowMaps&&e.shadowMaps[t]||e.dummyShadowMap;return a},uniformTypes:{drawShadowMap:"f32",useShadowMap:"f32",color:"vec4<f32>",lightId:"i32",lightCount:"f32",viewProjectionMatrix0:"mat4x4<f32>",viewProjectionMatrix1:"mat4x4<f32>",projectCenter0:"vec4<f32>",projectCenter1:"vec4<f32>"}},iK={props:{},uniforms:{},name:"picking",uniformTypes:{isActive:"f32",isAttribute:"f32",isHighlightActive:"f32",useByteColors:"f32",highlightedObjectColor:"vec3<f32>",highlightColor:"vec4<f32>"},defaultUniforms:{isActive:!1,isAttribute:!1,isHighlightActive:!1,useByteColors:!0,highlightedObjectColor:[0,0,0],highlightColor:[0,1,1,1]},vs:`\
layout(std140) uniform pickingUniforms {
  float isActive;
  float isAttribute;
  float isHighlightActive;
  float useByteColors;
  vec3 highlightedObjectColor;
  vec4 highlightColor;
} picking;

out vec4 picking_vRGBcolor_Avalid;

// Normalize unsigned byte color to 0-1 range
vec3 picking_normalizeColor(vec3 color) {
  return picking.useByteColors > 0.5 ? color / 255.0 : color;
}

// Normalize unsigned byte color to 0-1 range
vec4 picking_normalizeColor(vec4 color) {
  return picking.useByteColors > 0.5 ? color / 255.0 : color;
}

bool picking_isColorZero(vec3 color) {
  return dot(color, vec3(1.0)) < 0.00001;
}

bool picking_isColorValid(vec3 color) {
  return dot(color, vec3(1.0)) > 0.00001;
}

// Check if this vertex is highlighted 
bool isVertexHighlighted(vec3 vertexColor) {
  vec3 highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
  return
    bool(picking.isHighlightActive) && picking_isColorZero(abs(vertexColor - highlightedObjectColor));
}

// Set the current picking color
void picking_setPickingColor(vec3 pickingColor) {
  pickingColor = picking_normalizeColor(pickingColor);

  if (bool(picking.isActive)) {
    // Use alpha as the validity flag. If pickingColor is [0, 0, 0] fragment is non-pickable
    picking_vRGBcolor_Avalid.a = float(picking_isColorValid(pickingColor));

    if (!bool(picking.isAttribute)) {
      // Stores the picking color so that the fragment shader can render it during picking
      picking_vRGBcolor_Avalid.rgb = pickingColor;
    }
  } else {
    // Do the comparison with selected item color in vertex shader as it should mean fewer compares
    picking_vRGBcolor_Avalid.a = float(isVertexHighlighted(pickingColor));
  }
}

void picking_setPickingAttribute(float value) {
  if (bool(picking.isAttribute)) {
    picking_vRGBcolor_Avalid.r = value;
  }
}

void picking_setPickingAttribute(vec2 value) {
  if (bool(picking.isAttribute)) {
    picking_vRGBcolor_Avalid.rg = value;
  }
}

void picking_setPickingAttribute(vec3 value) {
  if (bool(picking.isAttribute)) {
    picking_vRGBcolor_Avalid.rgb = value;
  }
}
`,fs:`\
layout(std140) uniform pickingUniforms {
  float isActive;
  float isAttribute;
  float isHighlightActive;
  float useByteColors;
  vec3 highlightedObjectColor;
  vec4 highlightColor;
} picking;

in vec4 picking_vRGBcolor_Avalid;

/*
 * Returns highlight color if this item is selected.
 */
vec4 picking_filterHighlightColor(vec4 color) {
  // If we are still picking, we don't highlight
  if (picking.isActive > 0.5) {
    return color;
  }

  bool selected = bool(picking_vRGBcolor_Avalid.a);

  if (selected) {
    // Blend in highlight color based on its alpha value
    float highLightAlpha = picking.highlightColor.a;
    float blendedAlpha = highLightAlpha + color.a * (1.0 - highLightAlpha);
    float highLightRatio = highLightAlpha / blendedAlpha;

    vec3 blendedRGB = mix(color.rgb, picking.highlightColor.rgb, highLightRatio);
    return vec4(blendedRGB, blendedAlpha);
  } else {
    return color;
  }
}

/*
 * Returns picking color if picking enabled else unmodified argument.
 */
vec4 picking_filterPickingColor(vec4 color) {
  if (bool(picking.isActive)) {
    if (picking_vRGBcolor_Avalid.a == 0.0) {
      discard;
    }
    return picking_vRGBcolor_Avalid;
  }
  return color;
}

/*
 * Returns picking color if picking is enabled if not
 * highlight color if this item is selected, otherwise unmodified argument.
 */
vec4 picking_filterColor(vec4 color) {
  vec4 highlightColor = picking_filterHighlightColor(color);
  return picking_filterPickingColor(highlightColor);
}
`,getUniforms:function(e={},t){let i={},o=t1(e.useByteColors,!0);return void 0===e.highlightedObjectColor||(null===e.highlightedObjectColor?i.isHighlightActive=!1:(i.isHighlightActive=!0,i.highlightedObjectColor=e.highlightedObjectColor.slice(0,3))),e.highlightColor&&(i.highlightColor=function(e,t=!0){let i=t4(e.slice(0,3),t),o=Number.isFinite(e[3]),r=o?e[3]:1;return[i[0],i[1],i[2],t&&o?r/255:r]}(e.highlightColor,o)),void 0!==e.isActive&&(i.isActive=!!e.isActive,i.isAttribute=!!e.isAttribute),void 0!==e.useByteColors&&(i.useByteColors=!!e.useByteColors),i}};var iJ=e.i(867887);let iX=`\
  float disabledPickingIndexCount;
  vec4 disabledPickingIndices0;
  vec4 disabledPickingIndices1;
  vec4 disabledPickingIndices2;
`;function iQ(e){return e.replace("  vec4 highlightColor;\n} picking;",`  vec4 highlightColor;
${iX}} picking;`)}function i0(e,t){return[e[t]||0,e[t+1]||0,e[t+2]||0,e[t+3]||0]}let i2=`\
vec3 picking_getPickingColorFromIndex(float objectIndex) {
  if (objectIndex < 0.0 || objectIndex >= 16777215.0) {
    return vec3(0.0);
  }

  for (int i = 0; i < 10; i++) {
    if (float(i) >= picking.disabledPickingIndexCount) {
      break;
    }
    vec4 disabledIndices = i < 4
      ? picking.disabledPickingIndices0
      : (i < 8 ? picking.disabledPickingIndices1 : picking.disabledPickingIndices2);
    float disabledIndex = disabledIndices[i - (i / 4) * 4];
    if (disabledIndex == objectIndex) {
      return vec3(0.0);
    }
  }

  float encodedIndex = objectIndex + 1.0;
  return vec3(
    mod(encodedIndex, 256.0),
    mod(floor(encodedIndex / 256.0), 256.0),
    mod(floor(encodedIndex / 65536.0), 256.0)
  );
}

vec3 picking_getPickingColorFromIndex(uint objectIndex) {
  return picking_getPickingColorFromIndex(float(objectIndex));
}

vec3 picking_getPickingColorFromInstanceID() {
  return picking_getPickingColorFromIndex(float(gl_InstanceID));
}

void picking_setPickingColorFromInstanceID() {
  picking_setPickingColor(picking_getPickingColorFromInstanceID());
}
`,i3=`\
struct pickingUniforms {
  isActive: f32,
  isAttribute: f32,
  isHighlightActive: f32,
  useByteColors: f32,
  highlightedObjectColor: vec3<f32>,
  highlightColor: vec4<f32>,
  disabledPickingIndexCount: f32,
  disabledPickingIndices0: vec4<f32>,
  disabledPickingIndices1: vec4<f32>,
  disabledPickingIndices2: vec4<f32>,
};

@group(0) @binding(auto) var<uniform> picking: pickingUniforms;

fn picking_normalizeColor(color: vec3<f32>) -> vec3<f32> {
  return select(color, color / 255.0, picking.useByteColors > 0.5);
}

fn picking_normalizeColor4(color: vec4<f32>) -> vec4<f32> {
  return select(color, color / 255.0, picking.useByteColors > 0.5);
}

fn picking_isColorZero(color: vec3<f32>) -> bool {
  return dot(color, vec3<f32>(1.0)) < 0.00001;
}

fn picking_isColorValid(color: vec3<f32>) -> bool {
  return dot(color, vec3<f32>(1.0)) > 0.00001;
}

fn picking_getPickingColorFromIndex(objectIndex: u32) -> vec3<f32> {
  if (objectIndex >= 16777215u) {
    return vec3<f32>(0.0);
  }

  for (var i = 0; i < 10; i = i + 1) {
    if (f32(i) >= picking.disabledPickingIndexCount) {
      break;
    }
    let disabledIndices = select(
      picking.disabledPickingIndices2,
      select(picking.disabledPickingIndices1, picking.disabledPickingIndices0, i < 4),
      i < 8
    );
    let disabledIndex = disabledIndices[i % 4];
    if (disabledIndex == f32(objectIndex)) {
      return vec3<f32>(0.0);
    }
  }

  let encodedIndex = objectIndex + 1u;
  return vec3<f32>(
    f32(encodedIndex % 256u),
    f32((encodedIndex / 256u) % 256u),
    f32((encodedIndex / 65536u) % 256u)
  ) / 255.0;
}
`,i1={...iK,vs:`${iQ(iK.vs)}
${i2}`,fs:iQ(iK.fs),source:i3,uniformTypes:{...iK.uniformTypes,disabledPickingIndexCount:"f32",disabledPickingIndices0:"vec4<f32>",disabledPickingIndices1:"vec4<f32>",disabledPickingIndices2:"vec4<f32>"},defaultUniforms:{...iK.defaultUniforms,useByteColors:!0,disabledPickingIndexCount:0,disabledPickingIndices0:[0,0,0,0],disabledPickingIndices1:[0,0,0,0],disabledPickingIndices2:[0,0,0,0]},getUniforms(e,t){let i=iK.getUniforms(e,t),o=e.disabledPickingIndices||[];return i.disabledPickingIndexCount=o.length,i.disabledPickingIndices0=i0(o,0),i.disabledPickingIndices1=i0(o,4),i.disabledPickingIndices2=i0(o,8),i},inject:{"vs:DECKGL_FILTER_GL_POSITION":`
    // for picking depth values
    picking_setPickingAttribute(position.z / position.w);
  `,"vs:DECKGL_FILTER_COLOR":`
  picking_setPickingColor(geometry.pickingColor);
  `,"fs:DECKGL_FILTER_COLOR":{order:99,injection:`
  // use highlight color if this fragment belongs to the selected object.
  color = picking_filterHighlightColor(color);

  // use picking color if rendering to picking FBO.
  color = picking_filterPickingColor(color);
    `}}},i4=[ic],i6=["vs:DECKGL_FILTER_SIZE(inout vec3 size, VertexGeometry geometry)","vs:DECKGL_FILTER_GL_POSITION(inout vec4 position, VertexGeometry geometry)","vs:DECKGL_FILTER_COLOR(inout vec4 color, VertexGeometry geometry)","fs:DECKGL_FILTER_COLOR(inout vec4 color, FragmentGeometry geometry)"],i5=[],i8=Symbol.for("component"),i9=Symbol.for("propTypes"),i7=Symbol.for("deprecatedProps"),oe=Symbol.for("asyncPropDefaults"),ot=Symbol.for("asyncPropOriginal"),oi=Symbol.for("asyncPropResolved");var oo=e.i(350461);let or={};function on(e){or=e}function os(e,t,i,o){iJ.f.level>0&&or[e]&&or[e].call(null,t,i,o)}function oa(e,t=()=>!0){return Array.isArray(e)?function e(t,i,o){let r=-1;for(;++r<t.length;){let n=t[r];Array.isArray(n)?e(n,i,o):i(n)&&o.push(n)}return o}(e,t,[]):t(e)?[e]:[]}var ol=e.i(118866);let oc=e=>null!==e&&"object"==typeof e,ou=e=>oc(e)&&e.constructor===({}).constructor,od=e=>"u">typeof SharedArrayBuffer&&e instanceof SharedArrayBuffer,of=e=>oc(e)&&"number"==typeof e.byteLength&&"function"==typeof e.slice,op=e=>"u">typeof Response&&e instanceof Response||oc(e)&&"function"==typeof e.arrayBuffer&&"function"==typeof e.text&&"function"==typeof e.json,oh=e=>"u">typeof Blob&&e instanceof Blob,og=e=>{let t,i;return t=e,"u">typeof ReadableStream&&t instanceof ReadableStream||oc(t)&&"function"==typeof t.tee&&"function"==typeof t.cancel&&"function"==typeof t.getReader||oc(i=e)&&"function"==typeof i.read&&"function"==typeof i.pipe&&"boolean"==typeof i.readable};function om(e,t){if(!e)throw Error(t||"loader assertion failed.")}function ov(e){return!!e&&(Array.isArray(e)&&(e=e[0]),Array.isArray(e?.extensions))}function o_(e){let t;return om(e,"null loader"),om(ov(e),"invalid loader"),Array.isArray(e)&&(t=e[1],e={...e=e[0],options:{...e.options,...t}}),(e?.parseTextSync||e?.parseText)&&(e.text=!0),e.text||(e.binary=!0),e}let oy={};class ox extends Error{constructor(e,t){super(e),this.reason=t.reason,this.url=t.url,this.response=t.response}reason;url;response}let ob=/^data:([-\w.]+\/[-\w.+]+)(;|,)/,ow=/^([-\w.]+\/[-\w.+]+)/;function oP(e,t){return e.toLowerCase()===t.toLowerCase()}function oC(e){let t=ob.exec(e);return t?t[1]:""}let oS=/\?.*/;function oL(e){return e.replace(oS,"")}function oM(e){return op(e)?e.url:oh(e)?("name"in e?e.name:"")||"":"string"==typeof e?e:""}function oE(e){if(op(e)){let t,i=e.headers.get("content-type")||"",o=oL(e.url);return((t=ow.exec(i))?t[1]:i)||oC(o)}return oh(e)?e.type||"":"string"==typeof e?oC(e):""}async function oA(e){var t;if(op(e))return e;let i={},o=op(t=e)?t.headers["content-length"]||-1:oh(t)?t.size:"string"==typeof t?t.length:t instanceof ArrayBuffer||ArrayBuffer.isView(t)?t.byteLength:-1;o>=0&&(i["content-length"]=String(o));let r=oM(e),n=oE(e);n&&(i["content-type"]=n);let s=await oR(e);s&&(i["x-first-bytes"]=s),"string"==typeof e&&(e=new TextEncoder().encode(e));let a=new Response(e,{headers:i});return Object.defineProperty(a,"url",{value:r}),a}async function oI(e){if(!e.ok)throw await oT(e)}async function oT(e){let t=function(e){if(e.length<50)return e;let t=e.slice(e.length-15),i=e.substr(0,32);return`${i}...${t}`}(e.url),i=`Failed to fetch resource (${e.status}) ${e.statusText}: ${t}`;i=i.length>100?`${i.slice(0,100)}...`:i;let o={reason:e.statusText,url:e.url,response:e};try{let t=e.headers.get("Content-Type");o.reason=!e.bodyUsed&&t?.includes("application/json")?await e.json():await e.text()}catch(e){}return new ox(i,o)}async function oR(e){if("string"==typeof e)return`data:,${e.slice(0,5)}`;if(e instanceof Blob){let t=e.slice(0,5);return await new Promise(e=>{let i=new FileReader;i.onload=t=>e(t?.target?.result),i.readAsDataURL(t)})}if(e instanceof ArrayBuffer){let t=function(e){let t="",i=new Uint8Array(e);for(let e=0;e<i.byteLength;e++)t+=String.fromCharCode(i[e]);return btoa(t)}(e.slice(0,5));return`data:base64,${t}`}return null}async function oO(e,t){if("string"==typeof e){var i;let o=function(e){for(let t in oy)if(e.startsWith(t)){let i=oy[t];e=e.replace(t,i)}return e.startsWith("http://")||e.startsWith("https://")||(e=`${e}`),e}(e);return!((i=o).startsWith("http:")||i.startsWith("https:"))&&!o.startsWith("data:")&&globalThis.loaders?.fetchNode?globalThis.loaders?.fetchNode(o,t):await fetch(o,t)}return await oA(e)}e.s(["dirname",0,function(e){let t=e?e.lastIndexOf("/"):-1;return t>=0?e.substr(0,t):""},"filename",0,function(e){let t=e?e.lastIndexOf("/"):-1;return t>=0?e.substr(t+1):e}],21289);var ok=e.i(21289),ok=ok,oz=e.i(117633);let oj=new oz.f({id:"loaders.gl"});class oB{log(){return()=>{}}info(){return()=>{}}warn(){return()=>{}}error(){return()=>{}}}let oD={self:"u">typeof self&&self,window:"u">typeof window&&window,global:e.g,document:"u">typeof document&&document};oD.self||oD.window||oD.global,oD.window||oD.self||oD.global,oD.global||oD.self||oD.window,oD.document;let oF=("object"!=typeof oo.default||"[object process]"!==String(oo.default),!0),oN=void 0!==oo.default&&oo.default.version&&/v([0-9]*)/.exec(oo.default.version);oN&&parseFloat(oN[1]);let oU={core:{baseUrl:void 0,fetch:null,mimeType:void 0,fallbackMimeType:void 0,ignoreRegisteredLoaders:void 0,nothrow:!1,log:new class{console;constructor(){this.console=console}log(...e){return this.console.log.bind(this.console,...e)}info(...e){return this.console.info.bind(this.console,...e)}warn(...e){return this.console.warn.bind(this.console,...e)}error(...e){return this.console.error.bind(this.console,...e)}},useLocalLibraries:!1,CDN:"https://unpkg.com/@loaders.gl",worker:!0,maxConcurrency:3,maxMobileConcurrency:1,reuseWorkers:oF,_nodeWorkers:!1,_workerType:"",limit:0,_limitMB:0,batchSize:"auto",batchDebounceMs:0,metadata:!1,transforms:[]}},oV={baseUri:"core.baseUrl",fetch:"core.fetch",mimeType:"core.mimeType",fallbackMimeType:"core.fallbackMimeType",ignoreRegisteredLoaders:"core.ignoreRegisteredLoaders",nothrow:"core.nothrow",log:"core.log",useLocalLibraries:"core.useLocalLibraries",CDN:"core.CDN",worker:"core.worker",maxConcurrency:"core.maxConcurrency",maxMobileConcurrency:"core.maxMobileConcurrency",reuseWorkers:"core.reuseWorkers",_nodeWorkers:"core.nodeWorkers",_workerType:"core._workerType",_worker:"core._workerType",limit:"core.limit",_limitMB:"core._limitMB",batchSize:"core.batchSize",batchDebounceMs:"core.batchDebounceMs",metadata:"core.metadata",transforms:"core.transforms",throws:"nothrow",dataType:"(no longer used)",uri:"core.baseUrl",method:"core.fetch.method",headers:"core.fetch.headers",body:"core.fetch.body",mode:"core.fetch.mode",credentials:"core.fetch.credentials",cache:"core.fetch.cache",redirect:"core.fetch.redirect",referrer:"core.fetch.referrer",referrerPolicy:"core.fetch.referrerPolicy",integrity:"core.fetch.integrity",keepalive:"core.fetch.keepalive",signal:"core.fetch.signal"},oG=["baseUrl","fetch","mimeType","fallbackMimeType","ignoreRegisteredLoaders","nothrow","log","useLocalLibraries","CDN","worker","maxConcurrency","maxMobileConcurrency","reuseWorkers","_nodeWorkers","_workerType","limit","_limitMB","batchSize","batchDebounceMs","metadata","transforms"];function oW(){globalThis.loaders=globalThis.loaders||{};let{loaders:e}=globalThis;return e._state||(e._state={}),e._state}function o$(){let e=oW();return e.globalOptions=e.globalOptions||{...oU,core:{...oU.core}},oH(e.globalOptions)}function oH(e){var t;let i,o=(i={...t=e},t.core&&(i.core={...t.core}),i);for(let e of(oY(o),oG))o.core&&void 0!==o.core[e]&&delete o[e];return o.core&&void 0!==o.core._workerType&&delete o._worker,o}function oZ(e,t,i,o,r){let n=t||"Top level",s=t?`${t}.`:"";for(let a in e){let l=!t&&oc(e[a]),c="baseUri"===a&&!t,u="workerUrl"===a&&t;if(!(a in i)&&!c&&!u){if(a in o)oj.level>0&&oj.warn(`${n} loader option '${s}${a}' no longer supported, use '${o[a]}'`)();else if(!l&&oj.level>0){let e=function(e,t){let i=e.toLowerCase(),o="";for(let r of t)for(let t in r.options){if(e===t)return`Did you mean '${r.id}.${t}'?`;let n=t.toLowerCase();(i.startsWith(n)||n.startsWith(i))&&(o=o||`Did you mean '${r.id}.${t}'?`)}return o}(a,r);oj.warn(`${n} loader option '${s}${a}' not recognized. ${e}`)()}}}}function oq(e,t){for(let i in t)i in t&&(ou(t[i])&&ou(e[i])?e[i]={...e[i],...t[i]}:e[i]=t[i])}function oY(e){for(let t of(void 0!==e.baseUri&&(e.core||={},void 0===e.core.baseUrl&&(e.core.baseUrl=e.baseUri)),oG))if(void 0!==e[t]){let i=e.core=e.core||{};void 0===i[t]&&(i[t]=e[t])}let t=e._worker;void 0!==t&&(e.core||={},void 0===e.core._workerType&&(e.core._workerType=t))}function oK(e,t){let i=o$(),o=e||i,r=o.fetch??o.core?.fetch;return"function"==typeof r?r:oc(r)?e=>oO(e,r):t?.fetch?t?.fetch:oO}let oJ={self:"u">typeof self&&self,window:"u">typeof window&&window,global:e.g,document:"u">typeof document&&document};oJ.self||oJ.window||oJ.global,oJ.window||oJ.self||oJ.global,oJ.global||oJ.self||oJ.window,oJ.document;let oX="object"!=typeof oo.default||"[object process]"!==String(oo.default)||!0,oQ="u">typeof window&&void 0!==window.orientation,o0=void 0!==oo.default&&oo.default.version&&/v([0-9]*)/.exec(oo.default.version);o0&&parseFloat(o0[1]);class o2{terminate(){}}function o3(e,t){if(!e)throw Error(t||"loaders.gl assertion failed.")}let o1=new Map;function o4(e){let t=new Blob([e],{type:"application/javascript"});return URL.createObjectURL(t)}function o6(e){return!!e&&!!(e instanceof ArrayBuffer||"u">typeof MessagePort&&e instanceof MessagePort||"u">typeof ImageBitmap&&e instanceof ImageBitmap||"u">typeof OffscreenCanvas&&e instanceof OffscreenCanvas)}let o5=()=>{};class o8{name;source;url;terminated=!1;worker;onMessage;onError;_loadableURL="";static isSupported(){return"u">typeof Worker&&oX||!oX}constructor(e){let{name:t,source:i,url:o}=e;o3(i||o),this.name=t,this.source=i,this.url=o,this.onMessage=o5,this.onError=e=>console.log(e),this.worker=oX?this._createBrowserWorker():this._createNodeWorker()}destroy(){this.onMessage=o5,this.onError=o5,this.worker.terminate(),this.terminated=!0}get isRunning(){return!!this.onMessage}postMessage(e,t){t=t||function e(t,i=!0,o){let r=o||new Set;if(t){if(o6(t))r.add(t);else if(o6(t.buffer))r.add(t.buffer);else if(ArrayBuffer.isView(t));else if(i&&"object"==typeof t)for(let o in t)e(t[o],i,r)}return void 0===o?Array.from(r):[]}(e),this.worker.postMessage(e,t)}_getErrorFromErrorEvent(e){let t="Failed to load ";return t+=`worker ${this.name} from ${this.url}. `,e.message&&(t+=`${e.message} in `),e.lineno&&(t+=`:${e.lineno}:${e.colno}`),Error(t)}_createBrowserWorker(){var e,t,i;let o;this._loadableURL=(o3((e={source:this.source,url:this.url}).source&&!e.url||!e.source&&e.url),(o=o1.get(e.source||e.url))||(e.url&&(o=(t=e.url).startsWith("http")?o4((i=t,`\
try {
  importScripts('${i}');
} catch (error) {
  console.error(error);
  throw error;
}`)):t,o1.set(e.url,o)),e.source&&(o=o4(e.source),o1.set(e.source,o))),o3(o),o);let r=new Worker(this._loadableURL,{name:this.name});return r.onmessage=e=>{e.data?this.onMessage(e.data):this.onError(Error("No data received"))},r.onerror=e=>{this.onError(this._getErrorFromErrorEvent(e)),this.terminated=!0},r.onmessageerror=e=>console.error(e),r}_createNodeWorker(){let e;if(this.url)this.url.includes(":/")||this.url.startsWith("/")?this.url:this.url,this.url.endsWith(".ts")||this.url.endsWith(".mjs"),e=new o2;else if(this.source)e=new o2(this.source);else throw Error("no worker");return e.on("message",e=>{this.onMessage(e)}),e.on("error",e=>{this.onError(e)}),e.on("exit",e=>{}),e}}class o9{name;workerThread;isRunning=!0;result;_resolve=()=>{};_reject=()=>{};constructor(e,t){this.name=e,this.workerThread=t,this.result=new Promise((e,t)=>{this._resolve=e,this._reject=t})}postMessage(e,t){this.workerThread.postMessage({source:"loaders.gl",type:e,payload:t})}done(e){o3(this.isRunning),this.isRunning=!1,this._resolve(e)}error(e){o3(this.isRunning),this.isRunning=!1,this._reject(e)}}class o7{name="unnamed";source;url;maxConcurrency=1;maxMobileConcurrency=1;onDebug=()=>{};reuseWorkers=!0;props={};jobQueue=[];idleQueue=[];count=0;isDestroyed=!1;static isSupported(){return o8.isSupported()}constructor(e){this.source=e.source,this.url=e.url,this.setProps(e)}destroy(){this.idleQueue.forEach(e=>e.destroy()),this.isDestroyed=!0}setProps(e){this.props={...this.props,...e},void 0!==e.name&&(this.name=e.name),void 0!==e.maxConcurrency&&(this.maxConcurrency=e.maxConcurrency),void 0!==e.maxMobileConcurrency&&(this.maxMobileConcurrency=e.maxMobileConcurrency),void 0!==e.reuseWorkers&&(this.reuseWorkers=e.reuseWorkers),void 0!==e.onDebug&&(this.onDebug=e.onDebug)}async startJob(e,t=(e,t,i)=>e.done(i),i=(e,t)=>e.error(t)){let o=new Promise(o=>(this.jobQueue.push({name:e,onMessage:t,onError:i,onStart:o}),this));return this._startQueuedJob(),await o}async _startQueuedJob(){if(!this.jobQueue.length)return;let e=this._getAvailableWorker();if(!e)return;let t=this.jobQueue.shift();if(t){this.onDebug({message:"Starting job",name:t.name,workerThread:e,backlog:this.jobQueue.length});let i=new o9(t.name,e);e.onMessage=e=>t.onMessage(i,e.type,e.payload),e.onError=e=>t.onError(i,e),t.onStart(i);try{await i.result}catch(e){console.error(`Worker exception: ${e}`)}finally{this.returnWorkerToQueue(e)}}}returnWorkerToQueue(e){!oX||this.isDestroyed||!this.reuseWorkers||this.count>this._getMaxConcurrency()?(e.destroy(),this.count--):this.idleQueue.push(e),this.isDestroyed||this._startQueuedJob()}_getAvailableWorker(){return this.idleQueue.length>0?this.idleQueue.shift()||null:this.count<this._getMaxConcurrency()?(this.count++,new o8({name:`${this.name.toLowerCase()} (#${this.count} of ${this.maxConcurrency})`,source:this.source,url:this.url})):null}_getMaxConcurrency(){return oQ?this.maxMobileConcurrency:this.maxConcurrency}}let re={maxConcurrency:3,maxMobileConcurrency:1,reuseWorkers:!0,onDebug:()=>{}};class rt{props;workerPools=new Map;static _workerFarm;static isSupported(){return o8.isSupported()}static getWorkerFarm(e={}){return rt._workerFarm=rt._workerFarm||new rt({}),rt._workerFarm.setProps(e),rt._workerFarm}constructor(e){this.props={...re},this.setProps(e),this.workerPools=new Map}destroy(){for(let e of this.workerPools.values())e.destroy();this.workerPools=new Map}setProps(e){for(let t of(this.props={...this.props,...e},this.workerPools.values()))t.setProps(this._getWorkerPoolProps())}getWorkerPool(e){let{name:t,source:i,url:o}=e,r=this.workerPools.get(t);return r||((r=new o7({name:t,source:i,url:o})).setProps(this._getWorkerPoolProps()),this.workerPools.set(t,r)),r}_getWorkerPoolProps(){return{maxConcurrency:this.props.maxConcurrency,maxMobileConcurrency:this.props.maxMobileConcurrency,reuseWorkers:this.props.reuseWorkers,onDebug:this.props.onDebug}}}async function ri(e,t,i,o,r){let n=e.id,s=function(e,t={}){let i=t[e.id]||{},o=oX?`${e.id}-worker.js`:`${e.id}-worker-node.js`,r=i.workerUrl;if(r||"compression"!==e.id||(r=t.workerUrl),"test"===(t._workerType||t?.core?._workerType)&&(r=oX?`modules/${e.module}/dist/${o}`:`modules/${e.module}/src/workers/${e.id}-worker-node.ts`),!r){let t=e.version;"latest"===t&&(t="latest");let i=t?`@${t}`:"";r=`https://unpkg.com/@loaders.gl/${e.module}${i}/dist/${o}`}return o3(r),r}(e,i),a=rt.getWorkerFarm(i?.core).getWorkerPool({name:n,url:s});i=JSON.parse(JSON.stringify(i)),o=JSON.parse(JSON.stringify(o||{}));let l=await a.startJob("process-on-worker",ro.bind(null,r));l.postMessage("process",{input:t,options:i,context:o});let c=await l.result;return await c.result}async function ro(e,t,i,o){switch(i){case"done":t.done(o);break;case"error":t.error(Error(o.error));break;case"process":let{id:r,input:n,options:s}=o;try{let i=await e(n,s);t.postMessage("done",{id:r,result:i})}catch(i){let e=i instanceof Error?i.message:"unknown error";t.postMessage("error",{id:r,error:e})}break;default:console.warn(`parse-with-worker unknown message ${i}`)}}let rr=(globalThis._loadersgl_?.version||(globalThis._loadersgl_=globalThis._loadersgl_||{},globalThis._loadersgl_.version="4.5.1"),globalThis._loadersgl_.version);async function rn(e){let t=[];for await(let i of e)t.push(function(e){if(e instanceof ArrayBuffer)return e;if(ArrayBuffer.isView(e)){let{buffer:t,byteOffset:i,byteLength:o}=e;return rs(t,i,o)}return rs(e)}(i));return function(...e){var t=e;let i=t.map(e=>e instanceof ArrayBuffer?new Uint8Array(e):e),o=new Uint8Array(i.reduce((e,t)=>e+t.byteLength,0)),r=0;for(let e of i)o.set(e,r),r+=e.byteLength;return o.buffer}(...t)}function rs(e,t=0,i=e.byteLength-t){let o=new Uint8Array(e,t,i),r=new Uint8Array(o.length);return r.set(o),r.buffer}function ra(e){return e&&"object"==typeof e&&e.isBuffer}function rl(e){if(ra(e)||e instanceof ArrayBuffer)return e;if(od(e))return ru(e);if(ArrayBuffer.isView(e)){let t=e.buffer;return 0===e.byteOffset&&e.byteLength===e.buffer.byteLength?t:t.slice(e.byteOffset,e.byteOffset+e.byteLength)}if("string"==typeof e)return new TextEncoder().encode(e).buffer;if(e&&"object"==typeof e&&e._toArrayBuffer)return e._toArrayBuffer();throw Error("toArrayBuffer")}function rc(e){if(e instanceof ArrayBuffer)return e;if(od(e))return ru(e);let{buffer:t,byteOffset:i,byteLength:o}=e;return t instanceof ArrayBuffer&&0===i&&o===t.byteLength?t:ru(t,i,o)}function ru(e,t=0,i=e.byteLength-t){let o=new Uint8Array(e,t,i),r=new Uint8Array(o.length);return r.set(o),r.buffer}async function*rd(e,t){let i=t?.chunkSize||1048576,o=0;for(;o<e.size;){let t=o+i,r=await e.slice(o,t).arrayBuffer();o=t,yield r}}function rf(e,t){return oF?rp(e,t):rh(e,t)}async function*rp(e,t){let i,o=e.getReader();try{for(;;){let e=i||o.read();t?._streamReadAhead&&(i=o.read());let{done:r,value:n}=await e;if(r)return;yield rl(n)}}catch(e){o.releaseLock()}}async function*rh(e,t){for await(let t of e)yield rl(t)}let rg="Cannot convert supplied data type";async function rm(e,t,i){let o,r;if("string"==typeof e||of(e)){var n,s=e;if(t.text&&"string"==typeof s)return s;if(ra(s)&&(s=s.buffer),of(s)){let e=ArrayBuffer.isView(n=s)?n:new Uint8Array(n);return t.text&&!t.binary?new TextDecoder("utf8").decode(e):rl(e)}throw Error(rg)}if(oh(e)&&(e=await oA(e)),op(e))return await oI(e),t.binary?await e.arrayBuffer():await e.text();if(og(e)&&(e=function(e,t){if("string"==typeof e)return function*(e,t){let i=t?.chunkSize||262144,o=0,r=new TextEncoder;for(;o<e.length;){let t=Math.min(e.length-o,i),n=e.slice(o,o+t);o+=t,yield rc(r.encode(n))}}(e,t);if(e instanceof ArrayBuffer)return function*(e,t={}){let{chunkSize:i=262144}=t,o=0;for(;o<e.byteLength;){let t=Math.min(e.byteLength-o,i),r=new ArrayBuffer(t),n=new Uint8Array(e,o,t);new Uint8Array(r).set(n),o+=t,yield r}}(e,t);if(oh(e))return rd(e,t);if(og(e))return rf(e,t);if(op(e)){let i=e.body;if(!i)throw Error("Readable stream not available on Response");return rf(i,t)}throw Error("makeIterator")}(e,i)),(o=e)&&"function"==typeof o[Symbol.iterator]||(r=e)&&"function"==typeof r[Symbol.asyncIterator])return rn(e);throw Error(rg)}var rv=ok,ok=ok,rv=ok;let r_="4.5.1",ry=r_[0]>="0"&&r_[0]<="9"?`v${r_}`:"",rx=(i=new oz.f({id:"loaders.gl"}),globalThis.loaders||={},globalThis.loaders.log=i,globalThis.loaders.version=ry,globalThis.probe||={},globalThis.probe.loaders=i,i),rb=()=>{let e=oW();return e.loaderRegistry=e.loaderRegistry||[],e.loaderRegistry},rw=/\.([^.]+)$/;async function rP(e,t=[],i,o){if(!rL(e))return null;let r=oH(i||{});if(r.core||={},e instanceof Response&&rC(e)){let i=rS(await e.clone().text(),t,{...r,core:{...r.core,nothrow:!0}},o);if(i)return i}let n=rS(e,t,{...r,core:{...r.core,nothrow:!0}},o);if(n)return n;if(oh(e)&&(n=rS(e=await e.slice(0,10).arrayBuffer(),t,r,o)),!n&&e instanceof Response&&rC(e)&&(n=rS(await e.clone().text(),t,r,o)),!n&&!r.core.nothrow)throw Error(rM(e));return n}function rC(e){let t=oE(e);return!!(t&&(t.startsWith("text/")||"application/json"===t||t.endsWith("+json")))}function rS(e,t=[],i,o){var r,n,s,a,l,c;let u,d,f,p,h,g,m;if(!rL(e))return null;let v=oH(i||{});if(v.core||={},t&&!Array.isArray(t))return o_(t);let _=[];t&&(_=_.concat(t)),v.core.ignoreRegisteredLoaders||_.push(...rb()),function(e){for(let t of e)o_(t)}(_);let y=(r=e,n=_,s=v,a=o,u=oM(r),d=oE(r),f=oL(u)||a?.url,p=null,h="",s?.core?.mimeType&&(p=rE(n,s?.core?.mimeType),h=`match forced by supplied MIME type ${s?.core?.mimeType}`),p=p||(l=n,(m=(g=(c=f)&&rw.exec(c))&&g[1])?function(e,t){for(let i of(t=t.toLowerCase(),e))for(let e of i.extensions)if(e.toLowerCase()===t)return i;return null}(l,m):null),h=h||(p?`matched url ${f}`:""),p=p||rE(n,d),h=h||(p?`matched MIME type ${d}`:""),p=p||function(e,t){if(!t)return null;for(let i of e)if("string"==typeof t){if(function(e,t){return t.testText?t.testText(e):(Array.isArray(t.tests)?t.tests:[t.tests]).some(t=>e.startsWith(t))}(t,i))return i}else if(ArrayBuffer.isView(t)){if(rA(t.buffer,t.byteOffset,i))return i}else if(t instanceof ArrayBuffer&&rA(t,0,i))return i;return null}(n,r),h=h||(p?`matched initial data ${rI(r)}`:""),s?.core?.fallbackMimeType&&(p=p||rE(n,s?.core?.fallbackMimeType),h=h||(p?`matched fallback MIME type ${d}`:"")),h&&rx.log(1,`selectLoader selected ${p?.name}: ${h}.`),p);if(!y&&!v.core.nothrow)throw Error(rM(e));return y}function rL(e){return!(e instanceof Response)||204!==e.status}function rM(e){let t=oM(e),i=oE(e),o="No valid loader found (";o+=(t?`${rv.filename(t)}, `:"no url provided, ")+`MIME type: ${i?`"${i}"`:"not provided"}, `;let r=e?rI(e):"";return o+((r?` first bytes: "${r}"`:"first bytes: not available")+")")}function rE(e,t){for(let i of e)if(i.mimeTypes?.some(e=>oP(t,e))||oP(t,`application/x.${i.id}`))return i;return null}function rA(e,t,i){return(Array.isArray(i.tests)?i.tests:[i.tests]).some(i=>(function(e,t,i){if(of(i))return function(e,t,i){if(i=i||e.byteLength,e.byteLength<i||t.byteLength<i)return!1;let o=new Uint8Array(e),r=new Uint8Array(t);for(let e=0;e<o.length;++e)if(o[e]!==r[e])return!1;return!0}(i,e,i.byteLength);switch(typeof i){case"function":return i(rc(e));case"string":let o=rT(e,t,i.length);return i===o;default:return!1}})(e,t,i))}function rI(e,t=5){return"string"==typeof e?e.slice(0,t):ArrayBuffer.isView(e)?rT(e.buffer,e.byteOffset,t):e instanceof ArrayBuffer?rT(e,0,t):""}function rT(e,t,i){if(e.byteLength<t+i)return"";let o=new DataView(e),r="";for(let e=0;e<i;e++)r+=String.fromCharCode(o.getUint8(t+e));return r}async function rR(e,t,i,o){var r,n,s,a,l,c,u;let d,f;!t||Array.isArray(t)||ov(t)||(o=void 0,i=t,t=void 0),e=await e,i=i||{};let p=oM(e),h=function(e,t){let i;if(e&&!Array.isArray(e))return e;if(e&&(i=Array.isArray(e)?e:[e]),t&&t.loaders){let e=Array.isArray(t.loaders)?t.loaders:[t.loaders];i=i?[...i,...e]:e}return i&&i.length?i:void 0}(t,o),g=await rP(e,h,i);if(!g)return null;let m=(function(e,t){for(let i of(oZ(e,null,oU,oV,t),t)){let o=e&&e[i.id]||{},r=i.options&&i.options[i.id]||{},n=i.deprecatedOptions&&i.deprecatedOptions[i.id]||{};oZ(o,i.id,r,n,t)}}(r=i,n=Array.isArray(n=(n=h)||[])?n:[n]),oH((s=g,a=r,l=p,f={...d=s.options||{}},d.core&&(f.core={...d.core}),oY(f),f.core?.log===null&&(f.core={...f.core,log:new oB}),oq(f,oH(o$())),oq(f,oH(a)),c=f,(u=l)&&c.core?.baseUrl===void 0&&(c.core||={},c.core.baseUrl=ok.dirname(oL(u))),function(e){let t=e.core;if(t)for(let i of oG)void 0!==t[i]&&(e[i]=t[i])}(f),f)));return o=function(e,t,i){if(i)return i;let o={fetch:oK(t,e),...e};if(o.url){let e,t=oL(o.url);o.baseUrl=t,e=o.url.match(oS),o.queryString=e&&e[0],o.filename=rv.filename(t),o.baseUrl=ok.dirname(t)}return Array.isArray(o.loaders)||(o.loaders=null),o}({url:p,_parse:rR,loaders:h},m,o||null),await rO(g,e,m,o)}async function rO(e,t,i,o){if(!function(e,t=rr){o3(e,"no worker provided");e.version}(e),i=function e(t,i,o=0){if(o>3)return i;let r={...t};for(let[t,n]of Object.entries(i))n&&"object"==typeof n&&!Array.isArray(n)?r[t]=e(r[t]||{},i[t],o+1):r[t]=i[t];return r}(e.options||{},i),op(t)){let{ok:e,redirected:i,status:r,statusText:n,type:s,url:a}=t;o.response={headers:Object.fromEntries(t.headers.entries()),ok:e,redirected:i,status:r,statusText:n,type:s,url:a}}if(t=await rm(t,e,i),e.parseTextSync&&"string"==typeof t)return e.parseTextSync(t,i,o);if(function(e,t){if(!rt.isSupported())return!1;let i=t?._nodeWorkers??t?.core?._nodeWorkers;if(!oX&&!i)return!1;let o=t?.worker??t?.core?.worker;return!!(e.worker&&o)}(e,i))return await ri(e,t,i,o,rR);if(e.parseText&&"string"==typeof t)return await e.parseText(t,i,o);if(e.parse)return await e.parse(t,i,o);throw o3(!e.parseSync),Error(`${e.id} loader - no parser found and worker is disabled`)}async function rk(e,t,i,o){let r,n;Array.isArray(t)||ov(t)?(r=t,n=i):(r=[],n=t);let s=oK(n),a=e;if("string"==typeof e&&(a=await s(e)),oh(e)&&(a=await s(e)),"string"==typeof e){let t=oH(n||{});t.core?.baseUrl||(n={...n,core:{...n?.core,baseUrl:e}})}return Array.isArray(r),await rR(a,r,n)}class rz{constructor(e,t,i){this._loadCount=0,this._subscribers=new Set,this.id=e,this.context=i,this.setData(t)}subscribe(e){this._subscribers.add(e)}unsubscribe(e){this._subscribers.delete(e)}inUse(){return this._subscribers.size>0}delete(){}getData(){return this.isLoaded?this._error?Promise.reject(this._error):this._content:this._loader.then(()=>this.getData())}setData(e,t){if(e===this._data&&!t)return;this._data=e;let i=++this._loadCount,o=e;for(let t of("string"==typeof e&&(o=rk(e)),o instanceof Promise?(this.isLoaded=!1,this._loader=o.then(e=>{this._loadCount===i&&(this.isLoaded=!0,this._error=void 0,this._content=e)}).catch(e=>{this._loadCount===i&&(this.isLoaded=!0,this._error=e||!0)})):(this.isLoaded=!0,this._error=void 0,this._content=e),this._subscribers))t.onChange(this.getData())}}class rj{constructor(e){this.protocol=e.protocol||"resource://",this._context={device:e.device,gl:e.device?.gl,resourceManager:this},this._resources={},this._consumers={},this._pruneRequest=null}contains(e){return!!e.startsWith(this.protocol)||e in this._resources}add({resourceId:e,data:t,forceUpdate:i=!1,persistent:o=!0}){let r=this._resources[e];r?r.setData(t,i):(r=new rz(e,t,this._context),this._resources[e]=r),r.persistent=o}remove(e){let t=this._resources[e];t&&(t.delete(),delete this._resources[e])}unsubscribe({consumerId:e}){let t=this._consumers[e];if(t){for(let e in t){let i=t[e],o=this._resources[i.resourceId];o&&o.unsubscribe(i)}delete this._consumers[e],this.prune()}}subscribe({resourceId:e,onChange:t,consumerId:i,requestId:o="default"}){let{_resources:r,protocol:n}=this;e.startsWith(n)&&(r[e=e.replace(n,"")]||this.add({resourceId:e,data:null,persistent:!1}));let s=r[e];if(this._track(i,o,s,t),s)return s.getData()}prune(){this._pruneRequest||(this._pruneRequest=setTimeout(()=>this._prune(),0))}finalize(){for(let e in this._resources)this._resources[e].delete()}_track(e,t,i,o){let r=this._consumers,n=r[e]=r[e]||{},s=n[t],a=s&&s.resourceId&&this._resources[s.resourceId];a&&(a.unsubscribe(s),this.prune()),i&&(s?(s.onChange=o,s.resourceId=i.id):s={onChange:o,resourceId:i.id},n[t]=s,i.subscribe(s))}_prune(){for(let e of(this._pruneRequest=null,Object.keys(this._resources))){let t=this._resources[e];t.persistent||t.inUse()||(t.delete(),delete this._resources[e])}}}var rB=e.i(12876);class rD{constructor(e,t){this._lastRenderedLayers=[],this._needsRedraw=!1,this._needsUpdate=!1,this._nextLayers=null,this._debug=!1,this._defaultShaderModulesChanged=!1,this.activateViewport=e=>{os("layerManager.activateViewport",this,e),e&&(this.context.viewport=e)};let{deck:i,stats:o,viewport:r,timeline:n}=t||{};this.layers=[],this.resourceManager=new rj({device:e,protocol:"deck://"}),this.context={mousePosition:null,userData:{},layerManager:this,device:e,gl:e?.gl,deck:i,shaderAssembler:function(e){let t=tq.j.getDefaultShaderAssembler(e);for(let e of i4)t.addDefaultModule(e);for(let i of(t._hookFunctions.length=0,"glsl"===e?i6:i5))t.addShaderHook(i);return t}(e?.info?.shadingLanguage||"glsl"),defaultShaderModules:[is],renderPass:void 0,stats:o||new ol.f({id:"deck.gl"}),viewport:r||new rB.f({id:"DEFAULT-INITIAL-VIEWPORT"}),timeline:n||new tZ,resourceManager:this.resourceManager,onError:void 0},Object.seal(this)}finalize(){for(let e of(this.resourceManager.finalize(),this.layers))this._finalizeLayer(e)}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;for(let i of(e.clearRedrawFlags&&(this._needsRedraw=!1),this.layers)){let o=i.getNeedsRedraw(e);t=t||o}return t}needsUpdate(){return this._nextLayers&&this._nextLayers!==this._lastRenderedLayers?"layers changed":this._defaultShaderModulesChanged?"shader modules changed":this._needsUpdate}setNeedsRedraw(e){this._needsRedraw=this._needsRedraw||e}setNeedsUpdate(e){this._needsUpdate=this._needsUpdate||e}getLayers({layerIds:e}={}){return e?this.layers.filter(t=>e.find(e=>0===t.id.indexOf(e))):this.layers}setProps(e){"debug"in e&&(this._debug=e.debug),"userData"in e&&(this.context.userData=e.userData),"layers"in e&&(this._nextLayers=e.layers),"onError"in e&&(this.context.onError=e.onError)}setLayers(e,t){os("layerManager.setLayers",this,t,e),this._lastRenderedLayers=e;let i=oa(e,Boolean);for(let e of i)e.context=this.context;this._updateLayers(this.layers,i)}updateLayers(){let e=this.needsUpdate();e&&(this.setNeedsRedraw(`updating layers: ${e}`),this.setLayers(this._nextLayers||this._lastRenderedLayers,e)),this._nextLayers=null}addDefaultShaderModule(e){let{defaultShaderModules:t}=this.context;t.find(t=>t.name===e.name)||(t.push(e),this._defaultShaderModulesChanged=!0)}removeDefaultShaderModule(e){let{defaultShaderModules:t}=this.context,i=t.findIndex(t=>t.name===e.name);i>=0&&(t.splice(i,1),this._defaultShaderModulesChanged=!0)}_handleError(e,t,i){i.raiseError(t,`${e} of ${i}`)}_updateLayers(e,t){let i={};for(let t of e)i[t.id]?iJ.f.warn(`Multiple old layers with same id ${t.id}`)():i[t.id]=t;if(this._defaultShaderModulesChanged){for(let t of e)t.setNeedsUpdate(),t.setChangeFlags({extensionsChanged:!0});this._defaultShaderModulesChanged=!1}let o=[];this._updateSublayersRecursively(t,i,o),this._finalizeOldLayers(i);let r=!1;for(let e of o)if(e.hasUniformTransition()){r=`Uniform transition in ${e}`;break}this._needsUpdate=r,this.layers=o}_updateSublayersRecursively(e,t,i){for(let o of e){o.context=this.context;let e=t[o.id];null===e&&iJ.f.warn(`Multiple new layers with same id ${o.id}`)(),t[o.id]=null;let r=null;try{this._debug&&e!==o&&o.validateProps(),e?(this._transferLayerState(e,o),this._updateLayer(o)):this._initializeLayer(o),i.push(o),r=o.isComposite?o.getSubLayers():null}catch(e){this._handleError("matching",e,o)}r&&this._updateSublayersRecursively(r,t,i)}}_finalizeOldLayers(e){for(let t in e){let i=e[t];i&&this._finalizeLayer(i)}}_initializeLayer(e){try{e._initialize(),e.lifecycle="Initialized"}catch(t){this._handleError("initialization",t,e)}}_transferLayerState(e,t){t._transferState(e),t.lifecycle="Matched. State transferred from previous layer",t!==e&&(e.lifecycle="Discarded. Awaiting garbage collection")}_updateLayer(e){try{e._update()}catch(t){this._handleError("update",t,e)}}_finalizeLayer(e){this._needsRedraw=this._needsRedraw||`finalized ${e}`,e.lifecycle="No longer matched. Awaiting garbage collection";try{e._finalize(),e.lifecycle="Finalized! Awaiting garbage collection"}catch(t){this._handleError("finalization",t,e)}}}var rF=e.i(533071);let rN="default-canvas";class rU{constructor(e){this.views=[],this.width=100,this.height=100,this.viewState={},this.controllers={},this.timeline=e.timeline,this._viewports=[],this._viewportMap={},this._isUpdating=!1,this._needsRedraw="First render",this._needsUpdate="Initialize",this._eventManager=e.eventManager,this._eventManagers=e.eventManagers||{},this._viewEventManagers={},this._eventCallbacks={onViewStateChange:e.onViewStateChange,onInteractionStateChange:e.onInteractionStateChange},this._pickPosition=e.pickPosition,this._getCanvasContext=e.getCanvasContext,Object.seal(this),this.setProps(e)}finalize(){for(let e in this.controllers){let t=this.controllers[e];t&&t.finalize()}this.controllers={}}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;return e.clearRedrawFlags&&(this._needsRedraw=!1),t}setNeedsUpdate(e){this._needsUpdate=this._needsUpdate||e,this._needsRedraw=this._needsRedraw||e}updateViewStates(){for(let e in this.controllers){let t=this.controllers[e];t&&t.updateTransition()}}getViewports(e){return e?this._viewports.filter(t=>{let i=!e.canvasId||this.getCanvasId(t.id)===e.canvasId,o=!("x"in e)||t.containsPixel(e);return i&&o}):this._viewports}getViews(){let e={};return this.views.forEach(t=>{e[t.id]=t}),e}getView(e){return this.views.find(t=>t.id===e)}getViewState(e){let t="string"==typeof e?this.getView(e):e,i=t&&this.viewState[t.getViewStateId()]||this.viewState;return t?t.filterViewState(i):i}getViewport(e){return this._viewportMap[e]}getCanvasId(e){let t="string"==typeof e?this.getView(e):e;return t?this._viewEventManagers[t.id]?.canvasId||this._getCanvasIdFromView(t):void 0}unproject(e,t){let i=this.getViewports(),o={x:e[0],y:e[1]};for(let r=i.length-1;r>=0;--r){let n=i[r];if(n.containsPixel(o)){let i=e.slice();return i[0]-=n.x,i[1]-=n.y,n.unproject(i,t)}}return null}setProps(e){e.views&&this._setViews(e.views),e.viewState&&this._setViewState(e.viewState),("width"in e||"height"in e)&&this._setSize(e.width,e.height),"pickPosition"in e&&(this._pickPosition=e.pickPosition),"eventManagers"in e&&this._setEventManagers(e.eventManagers||{}),this._isUpdating||this._update()}_update(){this._isUpdating=!0;try{this._needsUpdate&&(this._needsUpdate=!1,this._rebuildViewports()),this._needsUpdate&&(this._needsUpdate=!1,this._rebuildViewports())}finally{this._isUpdating=!1}}_hasViewState(e){let t=e.props.viewState;if(t&&"object"==typeof t&&!t.id||this.viewState[e.getViewStateId()])return!0;let i=Object.values(this.viewState);return 0===i.length||i.some(e=>!e||"object"!=typeof e||Array.isArray(e))}_setSize(e,t){(e!==this.width||t!==this.height)&&(this.width=e,this.height=t,this.setNeedsUpdate("Size changed"))}_setViews(e){e=oa(e,Boolean),this._diffViews(e,this.views)&&this.setNeedsUpdate("views changed"),this.views=e}_setViewState(e){e?((0,rF.f)(e,this.viewState,3)||this.setNeedsUpdate("viewState changed"),this.viewState=e):iJ.f.warn("missing `viewState` or `initialViewState`")()}_setEventManagers(e){this._eventManagers!==e&&(this._eventManagers=e,this.setNeedsUpdate("eventManagers changed"))}_getCanvasIdFromView(e){return e.props.canvasId||this._getCanvasContext?.(e.id)?.id||rN}_getCanvasDimensions(e){let t=this._getCanvasContext?.(e.id),[i,o]=t?.getCSSSize()||[this.width,this.height];return{width:i,height:o}}_getViewEventManager(e){let t=this.getCanvasId(e)||rN;return{canvasId:t,eventManager:this._eventManagers[t]||this._eventManager}}_startViewportRebuild(){let e=this.controllers,t=this._viewEventManagers;return this._viewports=[],this.controllers={},this._viewEventManagers={},{oldControllers:e,oldViewEventManagers:t}}_getReusableController(e,t,i){return e&&(t?.canvasId!==i.canvasId||t?.eventManager!==i.eventManager)?(e.finalize(),null):e}_createController(e,t){return new t.type({timeline:this.timeline,eventManager:this._getViewEventManager(e).eventManager,onViewStateChange:this._eventCallbacks.onViewStateChange,onStateChange:this._eventCallbacks.onInteractionStateChange,makeViewport:t=>this.getView(e.id)?.makeViewport({viewState:t,...this._getCanvasDimensions(e)}),pickPosition:(t,i)=>this._pickPosition?.(t,i,e.id)})}_updateController(e,t,i,o){let r=e.controller;if(r&&i){let n={...t,...r,id:e.id,x:i.x,y:i.y,width:i.width,height:i.height};return o&&o.constructor===r.type||(o=this._createController(e,n)),o&&o.setProps(n),o}return null}_rebuildViewports(){let{views:e}=this,{oldControllers:t,oldViewEventManagers:i}=this._startViewportRebuild(),o=!1;for(let r=e.length;r--;){let n=e[r],{width:s,height:a}=this._getCanvasDimensions(n),l=this._getViewEventManager(n);this._viewEventManagers[n.id]=l;let c=this.getViewState(n),u=n.makeViewport({viewState:c,width:s,height:a}),d=this._getReusableController(t[n.id],i[n.id],l),f=!!n.controller;f&&!this._hasViewState(n)&&(f=!1),f&&!d&&(o=!0),(o||!f)&&d&&(d.finalize(),d=null),this.controllers[n.id]=f?this._updateController(n,c,u,d):null,u&&this._viewports.unshift(u)}for(let e in t){let i=t[e];i&&!this.controllers[e]&&i.finalize()}this._buildViewportMap()}_buildViewportMap(){this._viewportMap={},this._viewports.forEach(e=>{e.id&&(this._viewportMap[e.id]=this._viewportMap[e.id]||e)})}_diffViews(e,t){return e.length!==t.length||e.some((i,o)=>!e[o].equals(t[o]))}}var rV=e.i(480516);let rG=[255,255,255],rW=0;class r${constructor(e={}){this.type="ambient";let{color:t=rG}=e,{intensity:i=1}=e;this.id=e.id||`ambient-${rW++}`,this.color=t,this.intensity=i}}let rH=[255,255,255],rZ=[0,0,-1],rq=0;class rY{constructor(e={}){this.type="directional";let{color:t=rH}=e,{intensity:i=1}=e,{direction:o=rZ}=e,{_shadow:r=!1}=e;this.id=e.id||`directional-${rq++}`,this.color=t,this.intensity=i,this.type="directional",this.direction=new iB.f(o).normalize().toArray(),this.shadow=r}getProjectedLight(e){return this}}class rK{constructor(e,t={id:"pass"}){let{id:i}=t;this.id=i,this.device=e,this.props={...t}}setProps(e){Object.assign(this.props,e)}render(e){}cleanup(){}}let rJ={depthWriteEnabled:!0,depthCompare:"less-equal",blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"one-minus-src-alpha",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one-minus-src-alpha"};class rX extends rK{constructor(){super(...arguments),this._lastRenderIndex=-1}render(e){this._render(e)}_render(e){let{canvasContext:t=this.device.canvasContext}=e,i=e.target??t.getCurrentFramebuffer(),[o,r]=t.getDrawingBufferSize(),n=e.clearCanvas??!0,s=e.clearColor??(!!n&&[0,0,0,0]),a=!!n&&1,l=!!n&&0,c=e.colorMask??15,u={viewport:[0,0,o,r]};e.colorMask&&(u.colorMask=c),e.scissorRect&&(u.scissorRect=e.scissorRect);let{shaderModuleProps:d,viewports:f,views:p,onViewportActive:h,clearStack:g=!0}=e,m=e.pass||"unknown",v="webgpu"===this.device.type;g&&(this._lastRenderIndex=-1);let _=[];if(!f.length)return this.device.beginRenderPass({framebuffer:i,parameters:u,clearColor:s,clearDepth:a,clearStencil:l}).end(),this.device.submit(),_;try{for(let o of f){h?.(o);let r=this._getDrawLayerParams(o,e),n=p&&p[o.id],c=o.subViewports||[o];for(let o of v?c.map(e=>[e]):[c]){let c=this.device.beginRenderPass({framebuffer:i,parameters:u,clearColor:s,clearDepth:a,clearStencil:l});try{for(let s of o){let o=this._drawLayersInViewport(c,{target:i,canvasContext:t,shaderModuleProps:d,viewport:s,view:n,pass:m,layers:e.layers,isPicking:e.isPicking},r);_.push(o)}}finally{c.end(),v&&this.device.submit()}s=!1,a=!1,l=!1}}return _}finally{v||this.device.submit()}}_getDrawLayerParams(e,{layers:t,pass:i,isPicking:o=!1,layerFilter:r,cullRect:n,views:s,effects:a,canvasContext:l=this.device.canvasContext,shaderModuleProps:c},u=!1){let d=[],f=function e(t=0,i={}){let o={},r=(n,s)=>{let a,l=n.props._offset,c=n.id,u=n.parent&&n.parent.id;if(!u||u in i||r(n.parent,!1),u in o){let t=o[u]=o[u]||e(i[u],i);a=t(n,s),o[c]=t}else Number.isFinite(l)?(a=l+(i[u]||0),o[c]=null):a=t;return s&&a>=t&&(t=a+1),i[c]=a,a};return r}(this._lastRenderIndex+1),p={layer:t[0],viewport:e,isPicking:o,renderPass:i,cullRect:n},h={};for(let o=0;o<t.length;o++){let n=t[o],g=this._shouldDrawLayer(n,p,r,h),m={shouldDrawLayer:g};g&&!u&&(m.shouldDrawLayer=!0,m.layerRenderIndex=f(n,g),m.shaderModuleProps=this._getShaderModuleProps(n,a,i,l,c),m.layerParameters={..."webgpu"===n.context.device.type?rJ:null,...n.context.deck?.props.parameters,...s?.[e.id]?.props.parameters,...this.getLayerParameters(n,o,e)}),d[o]=m}return d}_drawLayersInViewport(e,{layers:t,shaderModuleProps:i,pass:o,target:r,canvasContext:n,viewport:s,view:a,isPicking:l},c){let u=function(e,{canvasContext:t=e.canvasContext,shaderModuleProps:i,target:o,viewport:r}){let n=i?.project?.devicePixelRatio??t.cssToDeviceRatio(),[,s]=t.getDrawingBufferSize(),a=o?o.height:s;return[r.x*n,a-(r.y+r.height)*n,r.width*n,r.height*n]}(this.device,{canvasContext:n,shaderModuleProps:i,target:r,viewport:s});if(a){let{clear:e,clearColor:t,clearDepth:i,clearStencil:o}=a.props;if(e){let e=[0,0,0,0],n=1,s=0;Array.isArray(t)&&!l?e=[...t.slice(0,3),t[3]||255].map(e=>e/255):!1===t&&(e=!1),void 0!==i&&(n=i),void 0!==o&&(s=o),this.device.beginRenderPass({framebuffer:r,parameters:{viewport:u,scissorRect:u},clearColor:e,clearDepth:n,clearStencil:s}).end()}}let d={totalCount:t.length,visibleCount:0,compositeCount:0,pickableCount:0};e.setParameters({viewport:u});for(let i=0;i<t.length;i++){let r=t[i],n=c[i],{shouldDrawLayer:a}=n;if(a&&r.props.pickable&&d.pickableCount++,r.isComposite&&d.compositeCount++,r.isDrawable&&n.shouldDrawLayer){let{layerRenderIndex:t,shaderModuleProps:i,layerParameters:a}=n;d.visibleCount++,this._lastRenderIndex=Math.max(this._lastRenderIndex,t),i.project&&(i.project.viewport=s),r.context.renderPass=e;try{r._drawLayer({renderPass:e,shaderModuleProps:i,uniforms:{layerIndex:t},parameters:a})}catch(e){r.raiseError(e,`drawing ${r} to ${o}`)}}}return d}shouldDrawLayer(e){return!0}getShaderModuleProps(e,t,i){return null}getLayerParameters(e,t,i){return e.props.parameters}_shouldDrawLayer(e,t,i,o){if(!(e.props.visible&&this.shouldDrawLayer(e)))return!1;t.layer=e;let r=e.parent;for(;r;){if(!r.props.visible||!r.filterSubLayer(t))return!1;t.layer=r,r=r.parent}if(i){let e=t.layer.id;if(e in o||(o[e]=i(t)),!o[e])return!1}return e.activateViewport(t.viewport),!0}_getShaderModuleProps(e,t,i,o,r){let n=o.cssToDeviceRatio(),s=e.internalState?.propsInTransition||e.props,a={layer:s,picking:{isActive:!1},project:{viewport:e.context.viewport,devicePixelRatio:n,modelMatrix:s.modelMatrix,coordinateSystem:s.coordinateSystem,coordinateOrigin:s.coordinateOrigin,autoWrapLongitude:e.wrapLongitude}};if(t)for(let i of t)rQ(a,i.getShaderModuleProps?.(e,a));for(let t of e.context.defaultShaderModules)t.name in a||(a[t.name]={});return rQ(a,this.getShaderModuleProps(e,t,a),r)}}function rQ(e,...t){for(let i of t)if(i)for(let t in i)e[t]?Object.assign(e[t],i[t]):e[t]=i[t];return e}class r0 extends rX{constructor(e,t){super(e,t);let i=e.createTexture({format:"rgba8unorm",width:1,height:1,sampler:{minFilter:"linear",magFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}}),o=e.createTexture({format:"depth16unorm",width:1,height:1});this.fbo=e.createFramebuffer({id:"shadowmap",width:1,height:1,colorAttachments:[i],depthStencilAttachment:o})}delete(){this.fbo&&(this.fbo.destroy(),this.fbo=null)}getShadowMap(){return this.fbo.colorAttachments[0].texture}render(e){let t=this.fbo,i=this.device.canvasContext.cssToDeviceRatio(),o=e.viewports[0],r=o.width*i,n=o.height*i;(r!==t.width||n!==t.height)&&t.resize({width:r,height:n}),super.render({...e,clearColor:[1,1,1,1],target:t,pass:"shadow"})}getLayerParameters(e,t,i){return{...e.props.parameters,blend:!1,depthWriteEnabled:!0,depthCompare:"less-equal",depthBias:0}}shouldDrawLayer(e){return!1!==e.props.shadowEnabled}getShaderModuleProps(e,t,i){return{shadow:{project:i.project,drawToShadowMap:!0},lighting:{enabled:!1}}}}let r2={color:[255,255,255],intensity:1},r3=[{color:[255,255,255],intensity:1,direction:[-1,3,-1]},{color:[255,255,255],intensity:.9,direction:[1,-8,-2.5]}],r1=[0,0,0,200/255];class r4{constructor(e={}){this.id="lighting-effect",this.shadowColor=r1,this.shadow=!1,this.directionalLights=[],this.pointLights=[],this.shadowPasses=[],this.dummyShadowMap=null,this.setProps(e)}setup(e){this.context=e;let{device:t,deck:i}=e;this.shadow&&!this.dummyShadowMap&&(this._createShadowPasses(t),i._addDefaultShaderModule(iY),this.dummyShadowMap=t.createTexture({width:1,height:1}))}setProps(e){for(let t in this.ambientLight=void 0,this.directionalLights=[],this.pointLights=[],e){let i=e[t];switch(i.type){case"ambient":this.ambientLight=i;break;case"directional":this.directionalLights.push(i);break;case"point":this.pointLights.push(i)}}this._applyDefaultLights(),this.shadow=this.directionalLights.some(e=>e.shadow),this.context&&(this.shadow||this.cleanup(this.context),this.setup(this.context)),this.props=e}preRender({layers:e,layerFilter:t,viewports:i,onViewportActive:o,views:r}){if(this.shadow){this.shadowMatrices=this._calculateMatrices();for(let n=0;n<this.shadowPasses.length;n++)this.shadowPasses[n].render({layers:e,layerFilter:t,viewports:i,onViewportActive:o,views:r,shaderModuleProps:{shadow:{shadowLightId:n,dummyShadowMap:this.dummyShadowMap,shadowMatrices:this.shadowMatrices}}})}}getShaderModuleProps(e,t){let i=this.shadow?{project:t.project,shadowMaps:this.shadowPasses.map(e=>e.getShadowMap()),dummyShadowMap:this.dummyShadowMap,shadowColor:this.shadowColor,shadowMatrices:this.shadowMatrices}:{},o={enabled:!0,lights:this._getLights(e)},r=e.props.material;return{shadow:i,lighting:o,phongMaterial:r,gouraudMaterial:r}}cleanup(e){for(let e of this.shadowPasses)e.delete();this.shadowPasses.length=0,this.dummyShadowMap&&(this.dummyShadowMap.destroy(),this.dummyShadowMap=null,e.deck._removeDefaultShaderModule(iY))}_calculateMatrices(){let e=[];for(let t of this.directionalLights){let i=new iD.f().lookAt({eye:new iB.f(t.direction).negate()});e.push(i)}return e}_createShadowPasses(e){for(let t=0;t<this.directionalLights.length;t++){let i=new r0(e);this.shadowPasses[t]=i}}_applyDefaultLights(){let{ambientLight:e,pointLights:t,directionalLights:i}=this;e||0!==t.length||0!==i.length||(this.ambientLight=new r$(r2),this.directionalLights.push(new rY(r3[0]),new rY(r3[1])))}_getLights(e){let t=[];for(let i of(this.ambientLight&&t.push(this.ambientLight),this.pointLights))t.push(i.getProjectedLight({layer:e}));for(let i of this.directionalLights)t.push(i.getProjectedLight({layer:e}));return t}}let r6=new r4;class r5{constructor(e){this._resolvedEffects=[],this._defaultEffects=[],this.effects=[],this._context=e,this._needsRedraw="Initial render",this._setEffects([])}addDefaultEffect(e){let t=this._defaultEffects;if(!t.find(t=>t.id===e.id)){let i=t.findIndex(t=>(t.order??1/0)-(e.order??1/0)>0);i<0?t.push(e):t.splice(i,0,e),e.setup(this._context),this._setEffects(this.effects)}}setProps(e){"effects"in e&&!(0,rF.f)(e.effects,this.effects,1)&&this._setEffects(e.effects)}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;return e.clearRedrawFlags&&(this._needsRedraw=!1),t}getEffects(){return this._resolvedEffects}_setEffects(e){let t={};for(let e of this.effects)t[e.id]=e;let i=[];for(let o of e){let e=t[o.id],r=o;e&&e!==o?e.setProps?(e.setProps(o.props),r=e):e.cleanup(this._context):e||o.setup(this._context),i.push(r),delete t[o.id]}for(let e in t)t[e].cleanup(this._context);this.effects=i,this._resolvedEffects=i.concat(this._defaultEffects),e.some(e=>e instanceof r4)||this._resolvedEffects.push(r6),this._needsRedraw="effects changed"}finalize(){for(let e of this._resolvedEffects)e.cleanup(this._context);this.effects.length=0,this._resolvedEffects.length=0,this._defaultEffects.length=0}}class r8 extends rX{shouldDrawLayer(e){let{operation:t}=e.props;return t.includes("draw")||t.includes("terrain")}render(e){return this._render(e)}}let r9={blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"zero",blendAlphaOperation:"add",blendAlphaSrcFactor:"constant",blendAlphaDstFactor:"zero"};class r7 extends rX{constructor(){super(...arguments),this._colorEncoderState=null}render(e){return"pickingFBO"in e?this._drawPickingBuffer(e):{decodePickingColor:null,stats:super._render(e)}}_drawPickingBuffer({layers:e,layerFilter:t,views:i,viewports:o,onViewportActive:r,pickingFBO:n,deviceRect:{x:s,y:a,width:l,height:c},cullRect:u,effects:d,pass:f="picking",pickZ:p,canvasContext:h,shaderModuleProps:g,clearColor:m}){this.pickZ=p;let v=this._resetColorEncoder(p),_=super._render({target:n,layers:e,layerFilter:t,views:i,viewports:o,onViewportActive:r,cullRect:u,effects:d?.filter(e=>e.useInPicking),pass:f,canvasContext:h,isPicking:!0,shaderModuleProps:g,clearColor:m??[0,0,0,0],colorMask:15,scissorRect:[s,a,l,c]});return this._colorEncoderState=null,{decodePickingColor:v&&nt.bind(null,v),stats:_}}shouldDrawLayer(e){let{pickable:t,operation:i}=e.props;return t&&i.includes("draw")||i.includes("terrain")||i.includes("mask")}getShaderModuleProps(e,t,i){return{picking:{isActive:1,isAttribute:this.pickZ,disabledPickingIndices:e.internalState?.disabledPickingIndices},lighting:{enabled:!1}}}getLayerParameters(e,t,i){let o={...e.props.parameters},{pickable:r,operation:n}=e.props;return this._colorEncoderState?r&&n.includes("draw")?(Object.assign(o,r9),o.blend=!0,"webgpu"===this.device.type?o.blendConstant=ne(this._colorEncoderState,e,i):o.blendColor=ne(this._colorEncoderState,e,i),n.includes("terrain")&&e.state?._hasPickingCover&&(o.blendAlphaSrcFactor="one")):n.includes("terrain")&&(o.blend=!1):o.blend=!1,o}_resetColorEncoder(e){return this._colorEncoderState=e?null:{byLayer:new Map,byAlpha:[]},this._colorEncoderState}}function ne(e,t,i){let o,{byLayer:r,byAlpha:n}=e,s=r.get(t);return s?(s.viewports.push(i),o=s.a):(o=r.size+1)<=255?(s={a:o,layer:t,viewports:[i]},r.set(t,s),n[o]=s):(iJ.f.warn("Too many pickable layers, only picking the first 255")(),o=0),[0,0,0,o/255]}function nt(e,t){let i=e.byAlpha[t[3]];return i&&{pickedLayer:i.layer,pickedViewports:i.viewports,pickedObjectIndex:i.layer.decodePickingColor(t)}}class ni{constructor(e,t={}){this.device=e,this.stats=t.stats,this.layerFilter=null,this.drawPickingColors=!1,this.drawLayersPass=new r8(e),this.pickLayersPass=new r7(e),this.renderCount=0,this._needsRedraw="Initial render",this.renderBuffers=[],this.lastPostProcessEffect=null}setProps(e){this.layerFilter!==e.layerFilter&&(this.layerFilter=e.layerFilter,this._needsRedraw="layerFilter changed"),this.drawPickingColors!==e.drawPickingColors&&(this.drawPickingColors=e.drawPickingColors,this._needsRedraw="drawPickingColors changed")}renderLayers(e){let t=this.drawPickingColors?this.pickLayersPass:this.drawLayersPass,i={layerFilter:this.layerFilter,isPicking:this.drawPickingColors,...e};if(!e.viewports.length){let e=t.render(i),o="stats"in e?e.stats:e;this._updateStats(o);return}i.effects&&this._preRender(i.effects,i);let o=this.lastPostProcessEffect?this.renderBuffers[0]:i.target;this.lastPostProcessEffect&&(i.clearColor=[0,0,0,0],i.clearCanvas=!0);let r=t.render({...i,target:o}),n="stats"in r?r.stats:r;i.effects&&(this.lastPostProcessEffect&&(i.clearCanvas=void 0===e.clearCanvas||e.clearCanvas),this._postRender(i.effects,i)),this.renderCount++,os("deckRenderer.renderLayers",this,n,e),this._updateStats(n)}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;return e.clearRedrawFlags&&(this._needsRedraw=!1),t}finalize(){let{renderBuffers:e}=this;for(let t of e)t.delete();e.length=0}_updateStats(e){if(!this.stats)return;let t=0;for(let{visibleCount:i}of e)t+=i;this.stats.get("Layers rendered").addCount(t)}_preRender(e,t){for(let i of(this.lastPostProcessEffect=null,t.preRenderStats=t.preRenderStats||{},e))t.preRenderStats[i.id]=i.preRender(t),i.postRender&&(this.lastPostProcessEffect=i.id);this.lastPostProcessEffect&&this._resizeRenderBuffers(t.canvasContext)}_resizeRenderBuffers(e=this.device.canvasContext){let{renderBuffers:t}=this,i=e.getDrawingBufferSize(),[o,r]=i;for(let e of(0===t.length&&[0,1].map(e=>{let i=this.device.createTexture({sampler:{minFilter:"linear",magFilter:"linear"},width:o,height:r});t.push(this.device.createFramebuffer({id:`deck-renderbuffer-${e}`,colorAttachments:[i]}))}),t))e.resize(i)}_postRender(e,t){let{renderBuffers:i}=this,o=t.target??t.canvasContext?.getCurrentFramebuffer()??t.target,r={...t,inputBuffer:i[0],swapBuffer:i[1]};for(let t of e)if(t.postRender){r.target=t.id===this.lastPostProcessEffect?o:void 0;let e=t.postRender(r);r.inputBuffer=e,r.swapBuffer=e===i[0]?i[1]:i[0]}}}var no=e.i(41388),nr=e.i(187778);let nn={pickedColor:null,pickedObjectIndex:-1};function ns({pickedColors:e,decodePickingColor:t,deviceX:i,deviceY:o,deviceRadius:r,deviceRect:n}){let{x:s,y:a,width:l,height:c}=n,u=r*r,d=-1,f=0;for(let t=0;t<c;t++){let r=t+a-o,n=r*r;if(n>u)f+=4*l;else for(let t=0;t<l;t++){if(e[f+3]-1>=0){let e=t+s-i,o=e*e+n;o<=u&&(u=o,d=f)}f+=4}}if(d>=0){let i=e.slice(d,d+4),o=t(i);if(o){let e=Math.floor(d/4/l),t=d/4-e*l;return{...o,pickedColor:i,pickedX:s+t,pickedY:a+e}}iJ.f.error("Picked non-existent layer. Is picking buffer corrupt?")()}return nn}function na({pickedColors:e,decodePickingColor:t}){let i=new Map;if(e){for(let o=0;o<e.length;o+=4)if(e[o+3]-1>=0){let r=e.slice(o,o+4),n=r.join(",");if(!i.has(n)){let e=t(r);e?i.set(n,{...e,color:r}):iJ.f.error("Picked non-existent layer. Is picking buffer corrupt?")()}}}return Array.from(i.values())}function nl({pickInfo:e,viewports:t,pixelRatio:i,x:o,y:r,z:n}){let s,a=t[0];if(t.length>1&&(a=function(e,t){for(let i=e.length-1;i>=0;i--){let o=e[i];if(o.containsPixel(t))return o}return e[0]}(e?.pickedViewports||t,{x:o,y:r})),a){let e=[o-a.x,r-a.y];void 0!==n&&(e[2]=n),s=a.unproject(e)}return{color:null,layer:null,viewport:a,index:-1,picked:!1,x:o,y:r,pixel:[o,r],coordinate:s,devicePixel:e&&"pickedX"in e?[e.pickedX,e.pickedY]:void 0,pixelRatio:i}}function nc(e){let{pickInfo:t,lastPickedInfo:i,mode:o,layers:r}=e,{pickedColor:n,pickedLayer:s,pickedObjectIndex:a}=t,l=s?[s]:[];if("hover"===o){let e=i.index,t=i.layerId,o=s?s.props.id:null;if(o!==t||a!==e){if(o!==t){let e=r.find(e=>e.props.id===t);e&&l.unshift(e)}i.layerId=o,i.index=a,i.info=null}}let c=nl(e),u=new Map;return u.set(null,c),l.forEach(e=>{let t={...c};e===s&&(t.color=n,t.index=a,t.picked=!0);let r=(t=nu({layer:e,info:t,mode:o})).layer;e===s&&"hover"===o&&(i.info=t),u.set(r.id,t),"hover"===o&&r.updateAutoHighlight(t)}),u}function nu({layer:e,info:t,mode:i}){for(;e&&t;){let o=t.layer||null;t.sourceLayer=o,t.layer=e,t=e.getPickingInfo({info:t,mode:i,sourceLayer:o}),e=e.parent}return t}class nd{constructor(e,t={}){this._pickable=!0,this.device=e,this.stats=t.stats,this.pickLayersPass=new r7(e),this.lastPickedInfo={index:-1,layerId:null,info:null}}setProps(e){"layerFilter"in e&&(this.layerFilter=e.layerFilter),"_pickable"in e&&(this._pickable=e._pickable)}finalize(){this.pickingFBO&&this.pickingFBO.destroy(),this.depthFBO&&this.depthFBO.destroy()}pickObjectAsync(e){return this._pickClosestObjectAsync(e)}pickObjectsAsync(e){return this._pickVisibleObjectsAsync(e)}pickObject(e){return this._pickClosestObject(e)}pickObjects(e){return this._pickVisibleObjects(e)}getLastPickedObject({x:e,y:t,layers:i,viewports:o},r=this.lastPickedInfo.info){let n=r&&r.layer&&r.layer.id,s=r&&r.viewport&&r.viewport.id,a=n?i.find(e=>e.id===n):null,l=s&&o.find(e=>e.id===s)||o[0],c=l&&l.unproject([e-l.x,t-l.y]);return{...r,x:e,y:t,viewport:l,coordinate:c,layer:a}}_resizeBuffer(e=this.device.getDefaultCanvasContext()){if(!this.pickingFBO){let e=this.device.createTexture({format:"rgba8unorm",width:1,height:1,usage:nr.f.RENDER_ATTACHMENT|nr.f.COPY_SRC});if(this.pickingFBO=this.device.createFramebuffer({colorAttachments:[e],depthStencilAttachment:"depth16unorm"}),this.device.isTextureFormatRenderable("rgba32float")){let e=this.device.createTexture({format:"rgba32float",width:1,height:1,usage:nr.f.RENDER_ATTACHMENT|nr.f.COPY_SRC}),t=this.device.createFramebuffer({colorAttachments:[e],depthStencilAttachment:"depth16unorm"});this.depthFBO=t}}let[t,i]=e.getDrawingBufferSize();this.pickingFBO?.resize({width:t,height:i}),this.depthFBO?.resize({width:t,height:i})}_getPickable(e){if(!1===this._pickable)return null;let t=e.filter(e=>this.pickLayersPass.shouldDrawLayer(e)&&!e.isComposite);return t.length?t:null}async _pickClosestObjectAsync({layers:e,views:t,viewports:i,x:o,y:r,radius:n=0,depth:s=1,mode:a="query",unproject3D:l,canvasContext:c=this.device.getDefaultCanvasContext(),onViewportActive:u,effects:d}){let f,p=c.cssToDeviceRatio(),h=this._getPickable(e);if(!h||0===i.length)return{result:[],emptyInfo:nl({viewports:i,x:o,y:r,pixelRatio:p})};this._resizeBuffer(c);let g=c.cssToDevicePixels([o,r],!0),m=[g.x+Math.floor(g.width/2),g.y+Math.floor(g.height/2)],v=Math.round(n*p),{width:_,height:y}=this.pickingFBO,x=this._getPickingRect({deviceX:m[0],deviceY:m[1],deviceRadius:v,deviceWidth:_,deviceHeight:y}),b={x:o-n,y:r-n,width:2*n+1,height:2*n+1},w=[],P=new Set;for(let e=0;e<s;e++){let n,g;n=x?ns({...await this._drawAndSampleAsync({layers:h,views:t,viewports:i,onViewportActive:u,deviceRect:x,cullRect:b,effects:d,pass:`picking:${a}`,canvasContext:c}),deviceX:m[0],deviceY:m[1],deviceRadius:v,deviceRect:x}):{pickedColor:null,pickedObjectIndex:-1};let _=this._getDepthLayers(n,h,l);if(_.length>0){let{pickedColors:e}=await this._drawAndSampleAsync({layers:_,views:t,viewports:i,onViewportActive:u,deviceRect:{x:n.pickedX??m[0],y:n.pickedY??m[1],width:1,height:1},cullRect:b,effects:d,pass:`picking:${a}:z`,canvasContext:c},!0);e[3]&&(g=e[0])}for(let t of(n.pickedLayer&&e+1<s&&(P.add(n.pickedLayer),n.pickedLayer.disablePickingIndex(n.pickedObjectIndex)),(f=nc({pickInfo:n,lastPickedInfo:this.lastPickedInfo,mode:a,layers:h,viewports:i,x:o,y:r,z:g,pixelRatio:p})).values()))t.layer&&w.push(t);if(!n.pickedColor)break}for(let e of P)e.restorePickingColors();return{result:w,emptyInfo:f.get(null)}}_pickClosestObject({layers:e,views:t,viewports:i,x:o,y:r,radius:n=0,depth:s=1,mode:a="query",unproject3D:l,canvasContext:c=this.device.getDefaultCanvasContext(),onViewportActive:u,effects:d}){let f,p=c.cssToDeviceRatio(),h=this._getPickable(e);if(!h||0===i.length)return{result:[],emptyInfo:nl({viewports:i,x:o,y:r,pixelRatio:p})};this._resizeBuffer(c);let g=c.cssToDevicePixels([o,r],!0),m=[g.x+Math.floor(g.width/2),g.y+Math.floor(g.height/2)],v=Math.round(n*p),{width:_,height:y}=this.pickingFBO,x=this._getPickingRect({deviceX:m[0],deviceY:m[1],deviceRadius:v,deviceWidth:_,deviceHeight:y}),b={x:o-n,y:r-n,width:2*n+1,height:2*n+1},w=[],P=new Set;for(let e=0;e<s;e++){let n,g;n=x?ns({...this._drawAndSample({layers:h,views:t,viewports:i,onViewportActive:u,deviceRect:x,cullRect:b,effects:d,pass:`picking:${a}`,canvasContext:c}),deviceX:m[0],deviceY:m[1],deviceRadius:v,deviceRect:x}):{pickedColor:null,pickedObjectIndex:-1};let _=this._getDepthLayers(n,h,l);if(_.length>0){let{pickedColors:e}=this._drawAndSample({layers:_,views:t,viewports:i,onViewportActive:u,deviceRect:{x:n.pickedX??m[0],y:n.pickedY??m[1],width:1,height:1},cullRect:b,effects:d,pass:`picking:${a}:z`,canvasContext:c},!0);e[3]&&(g=e[0])}for(let t of(n.pickedLayer&&e+1<s&&(P.add(n.pickedLayer),n.pickedLayer.disablePickingIndex(n.pickedObjectIndex)),(f=nc({pickInfo:n,lastPickedInfo:this.lastPickedInfo,mode:a,layers:h,viewports:i,x:o,y:r,z:g,pixelRatio:p})).values()))t.layer&&w.push(t);if(!n.pickedColor)break}for(let e of P)e.restorePickingColors();return{result:w,emptyInfo:f.get(null)}}async _pickVisibleObjectsAsync({layers:e,views:t,viewports:i,x:o,y:r,width:n=1,height:s=1,mode:a="query",maxObjects:l=null,canvasContext:c=this.device.getDefaultCanvasContext(),onViewportActive:u,effects:d}){let f=this._getPickable(e);if(!f||0===i.length)return[];this._resizeBuffer(c);let p=c.cssToDeviceRatio(),h=c.cssToDevicePixels([o,r],!0),g=h.x,m=h.y+h.height,v=c.cssToDevicePixels([o+n,r+s],!0),_=v.x+v.width,y=v.y,x=na(await this._drawAndSampleAsync({layers:f,views:t,viewports:i,onViewportActive:u,deviceRect:{x:g,y:y,width:_-g,height:m-y},cullRect:{x:o,y:r,width:n,height:s},effects:d,pass:`picking:${a}`,canvasContext:c})),b=new Map,w=[],P=Number.isFinite(l);for(let e=0;e<x.length&&(!P||!(w.length>=l));e++){let t=x[e],i={color:t.pickedColor,layer:null,index:t.pickedObjectIndex,picked:!0,x:o,y:r,pixelRatio:p},n=(i=nu({layer:t.pickedLayer,info:i,mode:a})).layer.id;b.has(n)||b.set(n,new Set);let s=b.get(n),l=i.object??i.index;s.has(l)||(s.add(l),w.push(i))}return w}_pickVisibleObjects({layers:e,views:t,viewports:i,x:o,y:r,width:n=1,height:s=1,mode:a="query",maxObjects:l=null,canvasContext:c=this.device.getDefaultCanvasContext(),onViewportActive:u,effects:d}){let f=this._getPickable(e);if(!f||0===i.length)return[];this._resizeBuffer(c);let p=c.cssToDeviceRatio(),h=c.cssToDevicePixels([o,r],!0),g=h.x,m=h.y+h.height,v=c.cssToDevicePixels([o+n,r+s],!0),_=v.x+v.width,y=v.y,x=na(this._drawAndSample({layers:f,views:t,viewports:i,onViewportActive:u,deviceRect:{x:g,y:y,width:_-g,height:m-y},cullRect:{x:o,y:r,width:n,height:s},effects:d,pass:`picking:${a}`,canvasContext:c})),b=new Map,w=[],P=Number.isFinite(l);for(let e=0;e<x.length&&(!P||!(w.length>=l));e++){let t=x[e],i={color:t.pickedColor,layer:null,index:t.pickedObjectIndex,picked:!0,x:o,y:r,pixelRatio:p},n=(i=nu({layer:t.pickedLayer,info:i,mode:a})).layer.id;b.has(n)||b.set(n,new Set);let s=b.get(n),l=i.object??i.index;s.has(l)||(s.add(l),w.push(i))}return w}async _drawAndSampleAsync({layers:e,views:t,viewports:i,onViewportActive:o,deviceRect:r,cullRect:n,effects:s,pass:a,canvasContext:l},c=!1){let u=c?this.depthFBO:this.pickingFBO,d={layers:e,layerFilter:this.layerFilter,views:t,viewports:i,onViewportActive:o,pickingFBO:u,deviceRect:r,cullRect:n,effects:s,pass:a,canvasContext:l,pickZ:c,preRenderStats:{},isPicking:!0};for(let e of s)e.useInPicking&&(d.preRenderStats[e.id]=e.preRender(d));let{decodePickingColor:f,stats:p}=this.pickLayersPass.render(d);this._updateStats(p);let{x:h,y:g,width:m,height:v}=r,_=u.colorAttachments[0]?.texture;if(!_)throw Error("Picking framebuffer color attachment is missing");let y=await this._readTextureDataAsync(_,{x:h,y:g,width:m,height:v},c?Float32Array:Uint8Array);if(!c){let e=!1;for(let t=3;t<y.length;t+=4)if(0!==y[t]){e=!0;break}!e&&y.length>0&&iJ.f.warn("Async pick readback returned only zero alpha values",{deviceRect:r,bytes:Array.from(y.subarray(0,Math.min(y.length,16)))})()}return{pickedColors:y,decodePickingColor:f}}async _readTextureDataAsync(e,t,i){let{width:o,height:r}=t,n=e.computeMemoryLayout(t),s=this.device.createBuffer({byteLength:n.byteLength,usage:no.f.COPY_DST|no.f.MAP_READ});try{e.readBuffer(t,s);let a=await s.readAsync(0,n.byteLength),l=i.BYTES_PER_ELEMENT;if(n.bytesPerRow%l!=0)throw Error(`Texture readback row stride ${n.bytesPerRow} is not aligned to ${l}-byte elements.`);let c=new i(a.buffer,a.byteOffset,n.byteLength/l),u=4*o,d=n.bytesPerRow/l;if(d<u)throw Error(`Texture readback row stride ${d} is smaller than packed row length ${u}.`);let f=new i(o*r*4);for(let e=0;e<r;e++){let t=e*d;f.set(c.subarray(t,t+u),e*u)}return f}finally{s.destroy()}}_drawAndSample({layers:e,views:t,viewports:i,onViewportActive:o,deviceRect:r,cullRect:n,effects:s,pass:a,canvasContext:l},c=!1){let u=c?this.depthFBO:this.pickingFBO,d={layers:e,layerFilter:this.layerFilter,views:t,viewports:i,onViewportActive:o,pickingFBO:u,deviceRect:r,cullRect:n,effects:s,pass:a,canvasContext:l,pickZ:c,preRenderStats:{},isPicking:!0};for(let e of s)e.useInPicking&&(d.preRenderStats[e.id]=e.preRender(d));let{decodePickingColor:f,stats:p}=this.pickLayersPass.render(d);this._updateStats(p);let{x:h,y:g,width:m,height:v}=r,_=new(c?Float32Array:Uint8Array)(m*v*4);return this.device.readPixelsToArrayWebGL(u,{sourceX:h,sourceY:g,sourceWidth:m,sourceHeight:v,target:_}),{pickedColors:_,decodePickingColor:f}}_updateStats(e){if(!this.stats)return;let t=0;for(let{visibleCount:i}of e)t+=i;this.stats.get("Layers picked").addCount(t)}_getDepthLayers(e,t,i){if(!i||!this.depthFBO)return[];let{pickedLayer:o}=e,r=o?.state?.terrainDrawMode==="drape";return o&&!r?[o]:t.filter(e=>e.props.operation.includes("terrain"))}_getPickingRect({deviceX:e,deviceY:t,deviceRadius:i,deviceWidth:o,deviceHeight:r}){let n=Math.max(0,e-i),s=Math.max(0,t-i),a=Math.min(o,e+i+1)-n,l=Math.min(r,t+i+1)-s;return a<=0||l<=0?null:{x:n,y:s,width:a,height:l}}}let nf={"top-left":{top:0,left:0},"top-right":{top:0,right:0},"bottom-left":{bottom:0,left:0},"bottom-right":{bottom:0,right:0},fill:{top:0,left:0,bottom:0,right:0}},np="root";class nh{constructor({deck:e,parentElement:t}){this.defaultWidgets=[],this.widgets=[],this.resolvedWidgets=[],this.containers={},this.lastViewports={},this.deck=e,t?.classList.add("deck-widget-container"),this.parentElement=t}getWidgets(){return this.resolvedWidgets}setProps(e){if(e.widgets&&!(0,rF.f)(e.widgets,this.widgets,1)){let t=e.widgets.filter(Boolean);this._setWidgets(t)}}finalize(){for(let e of this.getWidgets())this._removeWidget(e);for(let e in this.defaultWidgets.length=0,this.resolvedWidgets.length=0,this.containers)this.containers[e].remove()}addDefault(e){this.defaultWidgets.find(t=>t.id===e.id)||(this._addWidget(e),this.defaultWidgets.push(e),this._setWidgets(this.widgets))}onRedraw({viewports:e,layers:t}){let i=e.reduce((e,t)=>(e[t.id]=t,e),{});for(let o of this.getWidgets()){let{viewId:r}=o;if(r){let e=i[r];e&&(o.onViewportChange&&o.onViewportChange(e),o.onRedraw?.({viewports:[e],layers:t}))}else{if(o.onViewportChange)for(let t of e)o.onViewportChange(t);o.onRedraw?.({viewports:e,layers:t})}}this.lastViewports=i,this._updateContainers()}onHover(e,t){for(let i of this.getWidgets()){let{viewId:o}=i;o&&o!==e.viewport?.id||i.onHover?.(e,t)}}getCanvasBounds(e){let t=this.deck?.getCanvas?.(),i=t?.getBoundingClientRect(),o=this.parentElement?.getBoundingClientRect(),r=this.deck?.getCanvasContext?.(e?.id);if(r&&o){r.updatePosition();let[e,t]=r.getPosition(),[i,n]=r.getCSSSize();return{x:e-o.left,y:t-o.top,width:i,height:n}}return{x:i&&o?i.left-o.left:0,y:i&&o?i.top-o.top:0,width:i?.width||this.deck?.width||0,height:i?.height||this.deck?.height||0}}onEvent(e,t){let i=ih.S[t.type];if(i)for(let o of this.getWidgets()){let{viewId:r}=o;r&&r!==e.viewport?.id||o[i]?.(e,t)}}_setWidgets(e){let t={};for(let e of this.resolvedWidgets)t[e.id]=e;for(let e of(this.resolvedWidgets.length=0,this.defaultWidgets))t[e.id]=null,this.resolvedWidgets.push(e);for(let i of e){let e=t[i.id];e?e.viewId!==i.viewId||e.placement!==i.placement?(this._removeWidget(e),this._addWidget(i)):i!==e&&(e.setProps(i.props),i=e):this._addWidget(i),t[i.id]=null,this.resolvedWidgets.push(i)}for(let e in t){let i=t[e];i&&this._removeWidget(i)}this.widgets=e}_addWidget(e){let{viewId:t=null,placement:i="top-left"}=e,o=e.props._container??t;e.widgetManager=this,e.deck=this.deck,e.rootElement=e._onAdd({deck:this.deck,viewId:t}),e.rootElement&&this._getContainer(o,i).append(e.rootElement),e.updateHTML()}_removeWidget(e){e.onRemove?.(),e.rootElement&&e.rootElement.remove(),e.rootElement=void 0,e.deck=void 0,e.widgetManager=void 0}_getContainer(e,t){if(e&&"string"!=typeof e)return e;let i=e||np,o=this.containers[i];o||((o=document.createElement("div")).style.pointerEvents="none",o.style.position="absolute",o.style.overflow="hidden",this.parentElement?.append(o),this.containers[i]=o);let r=o.querySelector(`.${t}`);return r||((r=globalThis.document.createElement("div")).className=t,r.style.position="absolute",r.style.zIndex="2",Object.assign(r.style,nf[t]),o.append(r)),r}_updateContainers(){for(let e in this.containers){let t=this.lastViewports[e]||null,i=e===np||t,o=this.containers[e];if(i){let e=this._getContainerBounds(t);o.style.display="block",o.style.left=`${e.x}px`,o.style.top=`${e.y}px`,o.style.width=`${e.width}px`,o.style.height=`${e.height}px`}else o.style.display="none"}}_getContainerBounds(e){if(!e)return{x:0,y:0,width:this.parentElement?.clientWidth||this.deck.width,height:this.parentElement?.clientHeight||this.deck.height};let t=this.getCanvasBounds(e);return{x:t.x+e.x,y:t.y+e.y,width:e.width,height:e.height}}}function ng(e,t){t&&Object.entries(t).map(([t,i])=>{t.startsWith("--")?e.style.setProperty(t,i):e.style[t]=i})}class nm{constructor(e){this.viewId=null,this.props={...this.constructor.defaultProps,...e},this.id=this.props.id}setProps(e){let t=this.props,i=this.rootElement;if(i&&t.className!==e.className&&(t.className&&i.classList.remove(t.className),e.className&&i.classList.add(e.className)),i&&!(0,rF.f)(t.style,e.style,1)){var o;(o=t.style)&&Object.keys(o).map(e=>{e.startsWith("--")?i.style.removeProperty(e):i.style[e]=""}),ng(i,e.style)}Object.assign(this.props,e),this.updateHTML()}updateHTML(){this.rootElement&&this.onRenderHTML(this.rootElement)}get viewIds(){return this.viewId?[this.viewId]:this.deck?.getViews().map(e=>e.id)??[]}getViewState(e){return this.deck?.viewManager?.getViewState(e)||{}}setViewState(e,t){this.deck?._onViewStateChange({viewId:e,viewState:t,interactionState:{}})}onCreateRootElement(){let e=["deck-widget",this.className,this.props.className],t=document.createElement("div");return e.filter(e=>"string"==typeof e&&e.length>0).forEach(e=>t.classList.add(e)),ng(t,this.props.style),t}_onAdd(e){return this.onAdd(e)??this.onCreateRootElement()}onAdd(e){}onRemove(){}onViewportChange(e){}onRedraw(e){}onHover(e,t){}onClick(e,t){}onDrag(e,t){}onDragStart(e,t){}onDragEnd(e,t){}}nm.defaultProps={id:"widget",style:{},_container:null,className:""};let nv={zIndex:"1",position:"absolute",pointerEvents:"none",color:"#a0a7b4",backgroundColor:"#29323c",padding:"10px",top:"0",left:"0",display:"none"};class n_ extends nm{constructor(e={}){super(e),this.id="default-tooltip",this.placement="fill",this.className="deck-tooltip",this.isVisible=!1,this.setProps(e)}onCreateRootElement(){let e=document.createElement("div");return e.className=this.className,Object.assign(e.style,nv),e}onRenderHTML(e){}onViewportChange(e){this.isVisible&&e.id===this.lastViewport?.id&&!e.equals(this.lastViewport)&&this.setTooltip(null),this.lastViewport=e}onHover(e){let{deck:t}=this,i=t&&t.props.getTooltip;if(!i)return;let o=i(e),r=this.widgetManager?.getCanvasBounds(e.viewport),n=e.x+(r?.x||0),s=e.y+(r?.y||0);this.setTooltip(o,n,s)}setTooltip(e,t,i){let o=this.rootElement;if(o){if("string"==typeof e)o.innerText=e;else if(e)e.text&&(o.innerText=e.text),e.html&&(o.innerHTML=e.html),e.className&&(o.className=e.className);else{this.isVisible=!1,o.style.display="none";return}this.isVisible=!0,o.style.display="block",o.style.transform=`translate(${t}px, ${i}px)`,e&&"object"==typeof e&&"style"in e&&Object.assign(o.style,e.style)}}}n_.defaultProps={...nm.defaultProps};var ny=e.i(609302);class nx{constructor(e){this.targets={},this.order=[],this.eventManagers={},this._eventRootToCanvasId=new WeakMap,this._createEventManager=e.createEventManager,this._getEventRoot=e.getEventRoot}finalize(){for(let e of Object.values(this.targets))e.eventManager.destroy(),e.presentationContext.destroy();this.targets={},this.order=[],this.eventManagers={},this._eventRootToCanvasId=new WeakMap}syncCanvasEntries(e){let t=this._normalizeCanvasList(e.canvases),i={},o=[],r=new Map;for(let{canvas:e}of t){let t=this._getEventRoot(e);r.set(t,(r.get(t)||0)+1)}for(let{id:n,canvas:s}of t){let t=this._getEventRoot(s),a=1===r.get(t)?t:s,l=this.targets[n];if(!l||l.device!==e.device||l.canvas!==s||l.eventRoot!==a){l?.eventManager.destroy(),l?.presentationContext.destroy();let t=e.device.createPresentationContext({id:n,canvas:s,useDevicePixels:e.useDevicePixels,autoResize:!0});l={id:n,device:e.device,canvas:s,eventRoot:a,presentationContext:t,eventManager:this._createEventManager(a)}}this._eventRootToCanvasId.set(a,n),this._eventRootToCanvasId.set(s,n),i[n]=l,o.push(n)}for(let[e,t]of Object.entries(this.targets))i[e]||(t.eventManager.destroy(),t.presentationContext.destroy());this.targets=i,this.order=o;let n=Object.fromEntries(Object.entries(i).map(([e,t])=>[e,t.eventManager]));this._haveSameEventManagers(n)||(this.eventManagers=n)}getCanvasIdFromEvent(e){return e?this._eventRootToCanvasId.get(e):void 0}getTarget(e){return this.targets[e||this.order[0]||rN]||null}_normalizeCanvasList(e=[]){let t=new Set;return e.map((e,i)=>{let o,r;return"string"==typeof e?(o=document.getElementById(e),(0,ny.f)(o,`Canvas with id ${e} not found`),r=e):r=(o=e).id||`deckgl-canvas-${i}`,(0,ny.f)(!t.has(r),`Duplicate canvas id ${r}`),t.add(r),{id:r,canvas:o}})}_haveSameEventManagers(e){let t=Object.keys(e),i=Object.keys(this.eventManagers);return t.length===i.length&&t.every(t=>e[t]===this.eventManagers[t])}}var nb=e.i(615068);let nw=globalThis.loaders?.parseImageNode,nP="u">typeof Image,nC="u">typeof ImageBitmap,nS=!!oF||!!nw,nL=/^data:image\/svg\+xml/,nM=/\.svg((\?|#).*)?$/;function nE(e){return e&&(nL.test(e)||nM.test(e))}function nA(e,t){if(nE(t))throw Error("SVG cannot be parsed directly to imagebitmap");return new Blob([new Uint8Array(e)])}async function nI(e,t,i){let o=function(e,t){if(nE(t)){let t=new TextDecoder().decode(e);try{"function"==typeof unescape&&"function"==typeof encodeURIComponent&&(t=unescape(encodeURIComponent(t)))}catch(e){throw Error(e.message)}return`data:image/svg+xml;base64,${btoa(t)}`}return nA(e,t)}(e,i),r=self.URL||self.webkitURL,n="string"!=typeof o&&r.createObjectURL(o);try{return await nT(n||o,t)}finally{n&&r.revokeObjectURL(n)}}async function nT(e,t){let i=new Image;return(i.src=e,t.image&&t.image.decode&&i.decode)?(await i.decode(),i):await new Promise((e,t)=>{try{i.onload=()=>e(i),i.onerror=e=>{t(Error(e instanceof Error?e.message:"error"))}}catch(e){t(e)}})}let nR=!0;async function nO(e,t,i){let o;o=nE(i)?await nI(e,t,i):nA(e,i);let r=t&&t.imagebitmap;return await nk(o,r)}async function nk(e,t=null){if((function(e){if(!e)return!0;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}(t)||!nR)&&(t=null),t)try{return await createImageBitmap(e,t)}catch(e){console.warn(e),nR=!1}return await createImageBitmap(e)}function nz(e){var t,i;let o,r,n,s,a=nj(e);return((o=nj(a)).byteLength>=24&&0x89504e47===o.getUint32(0,!1)?{mimeType:"image/png",width:o.getUint32(16,!1),height:o.getUint32(20,!1)}:null)||function(e){let t=nj(e);if(!(t.byteLength>=3&&65496===t.getUint16(0,!1)&&255===t.getUint8(2)))return null;let{tableMarkers:i,sofMarkers:o}=function(){let e=new Set([65499,65476,65484,65501,65534]);for(let t=65504;t<65520;++t)e.add(t);return{tableMarkers:e,sofMarkers:new Set([65472,65473,65474,65475,65477,65478,65479,65481,65482,65483,65485,65486,65487,65502])}}(),r=2;for(;r+9<t.byteLength;){let e=t.getUint16(r,!1);if(o.has(e))return{mimeType:"image/jpeg",height:t.getUint16(r+5,!1),width:t.getUint16(r+7,!1)};if(!i.has(e))break;r+=2,r+=t.getUint16(r,!1)}return null}(a)||((r=nj(a)).byteLength>=10&&0x47494638===r.getUint32(0,!1)?{mimeType:"image/gif",width:r.getUint16(6,!0),height:r.getUint16(8,!0)}:null)||((n=nj(a)).byteLength>=14&&16973===n.getUint16(0,!1)&&n.getUint32(2,!0)===n.byteLength?{mimeType:"image/bmp",width:n.getUint32(18,!0),height:n.getUint32(22,!0)}:null)||((s=!function(e,t,i=0){let o=[...t].map(e=>e.charCodeAt(0));for(let t=0;t<o.length;++t)if(o[t]!==e[t+i])return!1;return!0}(i=new Uint8Array((t=a)instanceof DataView?t.buffer:t),"ftyp",4)||(96&i[8])==0?null:function(e){switch(String.fromCharCode(...e.slice(8,12)).replace("\0"," ").trim()){case"avif":case"avis":return{extension:"avif",mimeType:"image/avif"};default:return null}}(i))?{mimeType:s.mimeType,width:0,height:0}:null)}function nj(e){if(e instanceof DataView)return e;if(ArrayBuffer.isView(e))return new DataView(e.buffer);if(e instanceof ArrayBuffer)return new DataView(e);throw Error("toDataView")}async function nB(e,t){let{mimeType:i}=nz(e)||{},o=globalThis.loaders?.parseImageNode;return om(o),await o(e,i)}let nD={dataType:null,batchType:null,id:"image",module:"images",name:"Images",version:"4.5.1",mimeTypes:["image/png","image/jpeg","image/gif","image/webp","image/avif","image/bmp","image/vnd.microsoft.icon","image/svg+xml"],extensions:["png","jpg","jpeg","gif","webp","bmp","ico","svg","avif"],parse:async function e(e,t,i){let o,r=((t=t||{}).image||{}).type||"auto",{url:n}=i||{};switch(function(e){switch(e){case"auto":case"data":if(nC)return"imagebitmap";if(nP)return"image";if(nS)return"data";throw Error("Install '@loaders.gl/polyfills' to parse images under Node.js");default:return!function(e){switch(e){case"auto":return nC;case"imagebitmap":case"image":case"data":return;default:throw Error(`@loaders.gl/images: image ${e} not supported in this environment`)}}(e),e}}(r)){case"imagebitmap":o=await nO(e,t,n);break;case"image":o=await nI(e,t,n);break;case"data":o=await nB(e,t);break;default:om(!1)}return"data"===r&&(o=function(e){switch(function(e){var t;let i=(t=e,"u">typeof ImageBitmap&&t instanceof ImageBitmap?"imagebitmap":"u">typeof Image&&t instanceof Image?"image":t&&"object"==typeof t&&t.data&&t.width&&t.height?"data":null);if(!i)throw Error("Not an image");return i}(e)){case"data":return e;case"image":case"imagebitmap":let t=document.createElement("canvas"),i=t.getContext("2d");if(!i)throw Error("getImageData");return t.width=e.width,t.height=e.height,i.drawImage(e,0,0),i.getImageData(0,0,e.width,e.height);default:throw Error("getImageData")}}(o)),o},tests:[e=>!!nz(new DataView(e))],options:{image:{type:"auto",decode:!0}}},nF={dataType:null,batchType:null,id:"JSON",name:"JSON",module:"",version:"",options:{},extensions:["json","geojson"],mimeTypes:["application/json","application/geo+json"],testText:function(e){let t=e[0],i=e[e.length-1];return"{"===t&&"}"===i||"["===t&&"]"===i},parseTextSync:JSON.parse},nN=function(){let e="9.4.1",t=globalThis.deck&&globalThis.deck.VERSION;if(t&&t!==e)throw Error(`deck.gl - multiple versions detected: ${t} vs ${e}`);if(!t){iJ.f.log(1,`deck.gl ${e}`)(),globalThis.deck={...globalThis.deck,VERSION:e,version:e,log:iJ.f,_registerLoggers:on};var i=[nF,[nD,{imagebitmap:{premultiplyAlpha:"none"}}]];let t=rb();for(let e of i=Array.isArray(i)?i:[i]){let i=o_(e);t.find(e=>i===e)||t.unshift(i)}}return e}();var nU=e.i(902892),nV=e.i(251625);let nG="No matching device found. Ensure `@luma.gl/webgl` and/or `@luma.gl/webgpu` modules are imported.";class nW{static defaultProps={...nU.f,type:"best-available",adapters:void 0,waitForPageLoad:!0};stats=nV.f;log=t0.f;VERSION="9.4.2";spector;preregisteredAdapters=new Map;constructor(){if(globalThis.luma){if(globalThis.luma.VERSION!==this.VERSION)throw t0.f.error(`Found luma.gl ${globalThis.luma.VERSION} while initialzing ${this.VERSION}`)(),t0.f.error("'yarn why @luma.gl/core' can help identify the source of the conflict")(),Error("luma.gl - multiple versions detected: see console log");t0.f.error("This version of luma.gl has already been initialized")()}t0.f.log(1,`${this.VERSION} - set luma.log.level=1 (or higher) to trace rendering`)(),globalThis.luma=this}async createDevice(e={}){let t={...nW.defaultProps,...e},i=this.selectAdapter(t.type,t.adapters);if(!i)throw Error(nG);return t.waitForPageLoad&&await i.pageLoaded,await i.create(t)}async attachDevice(e,t){let i=this._getTypeFromHandle(e,t.adapters),o=i&&this.selectAdapter(i,t.adapters);if(!o)throw Error(nG);return await o?.attach?.(e,t)}registerAdapters(e){for(let t of e)this.preregisteredAdapters.set(t.type,t)}getSupportedAdapters(e=[]){return Array.from(this._getAdapterMap(e)).map(([,e])=>e).filter(e=>e.isSupported?.()).map(e=>e.type)}getBestAvailableAdapterType(e=[]){let t=this._getAdapterMap(e);for(let e of["webgpu","webgl","null"])if(t.get(e)?.isSupported?.())return e;return null}selectAdapter(e,t=[]){let i=e;"best-available"===e&&(i=this.getBestAvailableAdapterType(t));let o=this._getAdapterMap(t);return i&&o.get(i)||null}enforceWebGL2(e=!0,t=[]){let i=this._getAdapterMap(t).get("webgl");i||t0.f.warn("enforceWebGL2: webgl adapter not found")(),i?.enforceWebGL2?.(e)}setDefaultDeviceProps(e){Object.assign(nW.defaultProps,e)}_getAdapterMap(e=[]){let t=new Map(this.preregisteredAdapters);for(let i of e)t.set(i.type,i);return t}_getTypeFromHandle(e,t=[]){return e instanceof WebGL2RenderingContext?"webgl":"u">typeof GPUDevice&&e instanceof GPUDevice||e?.queue?"webgpu":null===e?"null":(e instanceof WebGLRenderingContext?t0.f.warn("WebGL1 is not supported",e)():t0.f.warn("Unknown handle type",e)(),null)}}let n$=new nW;var nH=e.i(300010);class nZ{get pageLoaded(){return nY||(nY=nq&&"complete"===document.readyState||"u"<typeof window?Promise.resolve():new Promise(e=>window.addEventListener("load",()=>e()))),nY}}let nq=(0,nH.f)()&&"u">typeof document,nY=null;var nK=e.i(956056);let nJ={WEBGL_depth_texture:{UNSIGNED_INT_24_8_WEBGL:34042},OES_element_index_uint:{},OES_texture_float:{},OES_texture_half_float:{HALF_FLOAT_OES:5131},EXT_color_buffer_float:{},OES_standard_derivatives:{FRAGMENT_SHADER_DERIVATIVE_HINT_OES:35723},EXT_frag_depth:{},EXT_blend_minmax:{MIN_EXT:32775,MAX_EXT:32776},EXT_shader_texture_lod:{}};var nX=e.i(215077);let nQ=new class extends nZ{type="webgl";enforceWebGL2(e){!function(e=!0){let t=HTMLCanvasElement.prototype;if(!e&&t.originalGetContext){t.getContext=t.originalGetContext,t.originalGetContext=void 0;return}t.originalGetContext=t.getContext,t.getContext=function(e,t){if("webgl"===e||"experimental-webgl"===e){let e=this.originalGetContext("webgl2",t);return e instanceof HTMLElement&&function(e){e.getExtension("EXT_color_buffer_float");let t={...nJ,WEBGL_disjoint_timer_query:e.getExtension("EXT_disjoint_timer_query_webgl2"),WEBGL_draw_buffers:{drawBuffersWEBGL:t=>e.drawBuffers(t),COLOR_ATTACHMENT0_WEBGL:36064,COLOR_ATTACHMENT1_WEBGL:36065,COLOR_ATTACHMENT2_WEBGL:36066,COLOR_ATTACHMENT3_WEBGL:36067},OES_vertex_array_object:{VERTEX_ARRAY_BINDING_OES:34229,createVertexArrayOES:()=>e.createVertexArray(),deleteVertexArrayOES:t=>e.deleteVertexArray(t),isVertexArrayOES:t=>e.isVertexArray(t),bindVertexArrayOES:t=>e.bindVertexArray(t)},ANGLE_instanced_arrays:{VERTEX_ATTRIB_ARRAY_DIVISOR_ANGLE:35070,drawArraysInstancedANGLE:(...t)=>e.drawArraysInstanced(...t),drawElementsInstancedANGLE:(...t)=>e.drawElementsInstanced(...t),vertexAttribDivisorANGLE:(...t)=>e.vertexAttribDivisor(...t)}},i=e.getExtension.bind(e);e.getExtension=function(e){let o=i(e);return o||(e in t?t[e]:null)};let o=e.getSupportedExtensions;e.getSupportedExtensions=function(){let i=o.apply(e)||[];return i?.concat(Object.keys(t))}}(e),e}return this.originalGetContext(e,t)}}(e)}isSupported(){return"u">typeof WebGL2RenderingContext}isDeviceHandle(e){return!!("u">typeof WebGL2RenderingContext&&e instanceof WebGL2RenderingContext)||("u">typeof WebGLRenderingContext&&e instanceof WebGLRenderingContext&&t0.f.warn("WebGL1 is not supported",e)(),!1)}async attach(t,i={}){var o;let{WebGLDevice:r}=await e.A(621611);if(t instanceof r)return t;let n=r.getDeviceFromContext(t);if(n)return n;if(o=t,!("u">typeof WebGL2RenderingContext&&o instanceof WebGL2RenderingContext)&&(!o||"function"!=typeof o.createVertexArray))throw Error("Invalid WebGL2RenderingContext");i=n0(i),await n2(i);let s=!0===i.createCanvasContext?{}:i.createCanvasContext;return new r({...i,_handle:t,createCanvasContext:{canvas:t.canvas,autoResize:!1,...s}})}async create(t={}){let{WebGLDevice:i}=await e.A(621611);t=n0(t),await n2(t);try{let e=new i(t);t0.f.groupCollapsed(1,`WebGLDevice ${e.id} created`)();let o=`\
${e._reused?"Reusing":"Created"} device with WebGL2 ${e.props.debug?"debug ":""}context: \
${e.info.vendor}, ${e.info.renderer} for canvas: ${e.canvasContext.id}`;return t0.f.probe(1,o)(),t0.f.table(1,e.info)(),e}finally{t0.f.groupEnd(1)(),t0.f.info(1,"%cWebGL call tracing: luma.log.set('debug-webgl') ","color: white; background: blue; padding: 2px 6px; border-radius: 3px;")()}}};function n0(e){return{...e,debug:e.debug??nK.a.defaultProps.debug,debugWebGL:e.debugWebGL??nK.a.defaultProps.debugWebGL,debugSpectorJS:e.debugSpectorJS??!!t0.f.get("debug-spectorjs")}}async function n2(e){let t=[];for(let i of((e.debugWebGL||e.debug)&&t.push((0,nX.g)()),e.debugSpectorJS&&t.push((0,nX.S)(e)),await Promise.allSettled(t)))"rejected"===i.status&&t0.f.error(`Failed to initialize debug libraries ${i.reason}`)()}let n3=0,n1={requestAnimationFrame:e=>{let t;return(t="u">typeof window?window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame:null)?t.call(window,e):setTimeout(()=>e("u">typeof performance?performance.now():Date.now()),1e3/60)},cancelAnimationFrame:e=>{let t;(t="u">typeof window?window.cancelAnimationFrame||window.webkitCancelAnimationFrame||window.mozCancelAnimationFrame:null)?t.call(window,e):clearTimeout(e)}};class n4{static defaultAnimationLoopProps={device:null,onAddHTML:()=>"",onInitialize:async()=>null,onRender:()=>{},onFinalize:()=>{},onError:e=>{console.error(e)},stats:void 0,autoResizeViewport:!1,animationFrameProvider:n1};device=null;canvas=null;props;animationProps=null;timeline=null;stats;sharedStats;cpuTime;gpuTime;frameRate;display;_needsRedraw="initialized";_initialized=!1;_running=!1;_animationFrameId=null;_nextFramePromise=null;_resolveNextFrame=null;_cpuStartTime=0;_error=null;_lastFrameTime=0;constructor(e){if(this.props={...n4.defaultAnimationLoopProps,...e},!(e=this.props).device)throw Error("No device provided");this.stats=e.stats||new ol.f({id:`animation-loop-${n3++}`}),this.sharedStats=n$.stats.get("Animation Loop"),this.frameRate=this.stats.get("Frame Rate"),this.frameRate.setSampleSize(1),this.cpuTime=this.stats.get("CPU Time"),this.gpuTime=this.stats.get("GPU Time"),this.setProps({autoResizeViewport:e.autoResizeViewport,animationFrameProvider:e.animationFrameProvider}),this.start=this.start.bind(this),this.stop=this.stop.bind(this),this._onMousemove=this._onMousemove.bind(this),this._onMouseleave=this._onMouseleave.bind(this)}destroy(){this.stop(),this._setDisplay(null),this.device?._disableDebugGPUTime()}delete(){this.destroy()}reportError(e){this._error=e,this.props.onError(e),this.props.onError===n4.defaultAnimationLoopProps.onError&&"u">typeof window&&"u">typeof ErrorEvent&&window.dispatchEvent(new ErrorEvent("error",{error:e,message:e.message}))}setNeedsRedraw(e){return this._needsRedraw=this._needsRedraw||e,this}needsRedraw(){let e=this._needsRedraw;return this._needsRedraw=!1,e}setProps(e){if("autoResizeViewport"in e&&(this.props.autoResizeViewport=e.autoResizeViewport||!1),"animationFrameProvider"in e){let t=e.animationFrameProvider||n1;if(t!==this.props.animationFrameProvider){let e=null!==this._animationFrameId;e&&this._cancelAnimationFrame(),this.props.animationFrameProvider=t,e&&this._requestAnimationFrame()}}return this}async start(){if(this._running)return this;this._running=!0;try{let e;if(!this._initialized){if(this._initialized=!0,await this._initDevice(),this._initialize(),!this._running)return null;await this.props.onInitialize(this._getAnimationProps())}if(!this._running)return null;return!1!==e&&(this._cancelAnimationFrame(),this._requestAnimationFrame()),this}catch(t){let e=t instanceof Error?t:Error("Unknown error");throw this.props.onError(e),e}}stop(){if(this._running){let e=this.animationProps;this._cancelAnimationFrame(),this._nextFramePromise=null,this._resolveNextFrame=null,this._running=!1,this._lastFrameTime=0,e&&this.props.onFinalize(e)}return this}redraw(e,t=null){return this.device?.isLost||this._error||(this._beginFrameTimers(e),this._setupFrame(),this.animationProps&&(this.animationProps.animationFrame=t),this._updateAnimationProps(),this._renderFrame(this._getAnimationProps()),this._clearNeedsRedraw(),this._resolveNextFrame&&(this._resolveNextFrame(this),this._nextFramePromise=null,this._resolveNextFrame=null),this._endFrameTimers()),this}attachTimeline(e){return this.timeline=e,this.timeline}detachTimeline(){this.timeline=null}waitForRender(){return this.setNeedsRedraw("waitForRender"),this._nextFramePromise||(this._nextFramePromise=new Promise(e=>{this._resolveNextFrame=e})),this._nextFramePromise}async toDataURL(){if(this.setNeedsRedraw("toDataURL"),await this.waitForRender(),this.canvas instanceof HTMLCanvasElement)return this.canvas.toDataURL();throw Error("OffscreenCanvas")}_initialize(){this._startEventHandling(),this._initializeAnimationProps(),this._updateAnimationProps(),this._resizeViewport(),this.device?._enableDebugGPUTime()}_setDisplay(e){this.display&&(this.display.destroy(),this.display.animationLoop=null),e&&(e.animationLoop=this),this.display=e}_requestAnimationFrame(){this._running&&(this._animationFrameId=this.props.animationFrameProvider.requestAnimationFrame(this._animationFrame.bind(this)))}_cancelAnimationFrame(){null!==this._animationFrameId&&(this.props.animationFrameProvider.cancelAnimationFrame(this._animationFrameId),this._animationFrameId=null)}_animationFrame(e,t){if(this._running)try{this.redraw(e,t??null),this._requestAnimationFrame()}catch(t){let e=t instanceof Error?t:Error(String(t));this.reportError(e),this.stop()}}_renderFrame(e){if(this.display)return void this.display._renderFrame(e);let t=this.props.onRender(this._getAnimationProps());this.device&&!1!==t&&this.device.submit()}_clearNeedsRedraw(){this._needsRedraw=!1}_setupFrame(){this._resizeViewport()}_initializeAnimationProps(){let e=this.device?.getDefaultCanvasContext();if(!this.device||!e)throw Error("loop");let t=e?.canvas,i=e.props.useDevicePixels;this.animationProps={animationLoop:this,device:this.device,canvasContext:e,canvas:t,useDevicePixels:i,timeline:this.timeline,needsRedraw:!1,width:1,height:1,aspect:1,time:0,startTime:Date.now(),engineTime:0,tick:0,tock:0,animationFrame:null,_mousePosition:null}}_getAnimationProps(){if(!this.animationProps)throw Error("animationProps");return this.animationProps}_updateAnimationProps(){if(!this.animationProps)return;let{width:e,height:t,aspect:i}=this._getSizeAndAspect();(e!==this.animationProps.width||t!==this.animationProps.height)&&this.setNeedsRedraw("drawing buffer resized"),i!==this.animationProps.aspect&&this.setNeedsRedraw("drawing buffer aspect changed"),this.animationProps.width=e,this.animationProps.height=t,this.animationProps.aspect=i,this.animationProps.needsRedraw=this._needsRedraw,this.animationProps.engineTime=Date.now()-this.animationProps.startTime,this.timeline&&this.timeline.update(this.animationProps.engineTime),this.animationProps.tick=Math.floor(this.animationProps.time/1e3*60),this.animationProps.tock++,this.animationProps.time=this.timeline?this.timeline.getTime():this.animationProps.engineTime}async _initDevice(){if(this.device=await this.props.device,!this.device)throw Error("No device provided");this.canvas=this.device.getDefaultCanvasContext().canvas||null}_createInfoDiv(){if(this.canvas&&this.props.onAddHTML){let e=document.createElement("div");document.body.appendChild(e),e.style.position="relative";let t=document.createElement("div");t.style.position="absolute",t.style.left="10px",t.style.bottom="10px",t.style.width="300px",t.style.background="white",this.canvas instanceof HTMLCanvasElement&&e.appendChild(this.canvas),e.appendChild(t);let i=this.props.onAddHTML(t);i&&(t.innerHTML=i)}}_getSizeAndAspect(){if(!this.device)return{width:1,height:1,aspect:1};let[e,t]=this.device.getDefaultCanvasContext().getDrawingBufferSize();return{width:e,height:t,aspect:e>0&&t>0?e/t:1}}_resizeViewport(){this.props.autoResizeViewport&&this.device.gl&&this.device.gl.viewport(0,0,this.device.gl.drawingBufferWidth,this.device.gl.drawingBufferHeight)}_beginFrameTimers(e){let t=e??("u">typeof performance?performance.now():Date.now());if(this._lastFrameTime){let e=t-this._lastFrameTime;e>0&&this.frameRate.addTime(e)}this._lastFrameTime=t,this.device?._isDebugGPUTimeEnabled()&&this._consumeEncodedGpuTime(),this.cpuTime.timeStart()}_endFrameTimers(){this.device?._isDebugGPUTimeEnabled()&&this._consumeEncodedGpuTime(),this.cpuTime.timeEnd(),this._updateSharedStats()}_consumeEncodedGpuTime(){if(!this.device)return;let e=this.device.commandEncoder._gpuTimeMs;void 0!==e&&(this.gpuTime.addTime(e),this.device.commandEncoder._gpuTimeMs=void 0)}_updateSharedStats(){if(this.stats!==this.sharedStats){for(let e of Object.keys(this.sharedStats.stats))this.stats.stats[e]||delete this.sharedStats.stats[e];this.stats.forEach(e=>{let t=this.sharedStats.get(e.name,e.type);t.sampleSize=e.sampleSize,t.time=e.time,t.count=e.count,t.samples=e.samples,t.lastTiming=e.lastTiming,t.lastSampleTime=e.lastSampleTime,t.lastSampleCount=e.lastSampleCount,t._count=e._count,t._time=e._time,t._samples=e._samples,t._startTime=e._startTime,t._timerPending=e._timerPending})}}_startEventHandling(){this.canvas&&(this.canvas.addEventListener("mousemove",this._onMousemove.bind(this)),this.canvas.addEventListener("mouseleave",this._onMouseleave.bind(this)))}_onMousemove(e){e instanceof MouseEvent&&(this._getAnimationProps()._mousePosition=[e.offsetX,e.offsetY])}_onMouseleave(e){this._getAnimationProps()._mousePosition=null}}e.i(215392);var n6=e.i(420749);function n5(){}function n8(e){return e.deviceProps?.debug??e.debug}let n9={id:"",width:"100%",height:"100%",style:null,viewState:null,initialViewState:null,pickingRadius:0,pickAsync:"auto",layerFilter:null,parameters:{},parent:null,device:null,deviceProps:{},gl:null,canvas:null,_canvases:null,layers:[],effects:[],views:null,controller:null,useDevicePixels:!0,touchAction:"none",eventRecognizerOptions:{},_framebuffer:null,_animate:!1,_pickable:!0,_typedArrayManagerProps:{},_customRender:null,widgets:[],onDeviceInitialized:n5,onWebGLInitialized:n5,onResize:n5,onViewStateChange:n5,onInteractionStateChange:n5,onBeforeRender:n5,onAfterRender:n5,onLoad:n5,onError:e=>iJ.f.error(e.message,e.cause)(),onHover:null,onClick:null,onDragStart:null,onDrag:null,onDragEnd:null,_onMetrics:null,getCursor:({isDragging:e})=>e?"grabbing":"grab",getTooltip:null,debug:!1,drawPickingColors:!1};class n7{constructor(e){this.width=0,this.height=0,this.userData={},this.device=null,this.canvas=null,this.viewManager=null,this.layerManager=null,this.effectManager=null,this.deckRenderer=null,this.deckPicker=null,this.eventManager=null,this.eventManagers={},this.widgetManager=null,this.tooltip=null,this.animationLoop=null,this._canvasContext=null,this._deviceResizeHandler=null,this.cursorState={isHovering:!1,isDragging:!1},this.stats=new ol.f({id:"deck.gl"}),this.metrics={fps:0,setPropsTime:0,layersCount:0,drawLayersCount:0,updateLayersCount:0,updateAttributesCount:0,updateAttributesTime:0,framesRedrawn:0,pickTime:0,pickCount:0,pickLayersCount:0,gpuTime:0,gpuTimePerFrame:0,cpuTime:0,cpuTimePerFrame:0,bufferMemory:0,textureMemory:0,renderbufferMemory:0,gpuMemory:0},this._metricsCounter=0,this._hoverPickSequence=0,this._pointerDownPickSequence=0,this._needsRedraw="Initial render",this._canvasManager=new nx({createEventManager:e=>this._createEventManager(e),getEventRoot:e=>this._getEventRoot(e)}),this._ownedCanvas=null,this._pickRequest={mode:"hover",x:-1,y:-1,radius:0,canvasId:void 0,event:null,unproject3D:!1},this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=null,this._onPointerMove=e=>{let{_pickRequest:t}=this,i=this._getCanvasIdFromEvent(e);if("pointerleave"===e.type)t.x=-1,t.y=-1,t.radius=0,t.canvasId=i;else{if(e.leftButton||e.rightButton)return;let o=e.offsetCenter;if(!o)return;t.x=o.x,t.y=o.y,t.radius=this.props.pickingRadius,t.canvasId=i}this.layerManager&&(this.layerManager.context.mousePosition={x:t.x,y:t.y}),t.event=e},this._onEvent=e=>{let t=ih.S[e.type],i=e.offsetCenter,o=this._getCanvasIdFromEvent(e);if(!t||!i||!this.layerManager)return;let r=this.layerManager.getLayers(),n=this._getInternalPickingMode();if(n){if("sync"===n){let t="click"===e.type&&this._shouldUnproject3D(r)?this._getFirstPickedInfo(this._pickPointSync(this._getPointPickOptions(i.x,i.y,{unproject3D:!0,canvasId:o},r))):this._getLastPointerDownPickingInfo(i.x,i.y,o,r);this._dispatchPickingEvent(t,e);return}(this._lastPointerDownInfoPromise||Promise.resolve(this._getLastPointerDownPickingInfo(i.x,i.y,o,r))).then(t=>{this._dispatchPickingEvent(t,e)}).catch(e=>this.props.onError?.(e))}},this._onPointerDown=e=>{let t=e.offsetCenter,i=this._getCanvasIdFromEvent(e);if(!t)return;let o=this._getInternalPickingMode();if(!o)return;let r=this.layerManager?.getLayers()||[],n=++this._pointerDownPickSequence;if("sync"===o){let e=this._pickPointSync({x:t.x,y:t.y,canvasId:i,radius:this.props.pickingRadius}),o=this._getFirstPickedInfo(e);this._lastPointerDownInfo=o,this._lastPointerDownInfoPromise=Promise.resolve(o);return}let s=this._pickPointAsync(this._getPointPickOptions(t.x,t.y,{canvasId:i},r)).then(e=>this._getFirstPickedInfo(e)).then(e=>(n===this._pointerDownPickSequence&&(this._lastPointerDownInfo=e),e)).catch(e=>{this.props.onError?.(e);let o=this.deckPicker&&this.viewManager?this._getLastPointerDownPickingInfo(t.x,t.y,i,r):{};return n===this._pointerDownPickSequence&&(this._lastPointerDownInfo=o),o});this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=s};let t=e;this.props={...n9,...e},e=this.props,this._validateCanvasConfiguration(e),e.viewState&&e.initialViewState&&iJ.f.warn("View state tracking is disabled. Use either `initialViewState` for auto update or `viewState` for manual update.")(),this.viewState=this.props.initialViewState,e.device&&(this.device=e.device,this._setDeviceCanvasContext(e.device));let i=this.device;!i&&e.gl&&(e.gl instanceof WebGLRenderingContext&&iJ.f.error("WebGL1 context not supported.")(),i=nQ.attach(e.gl,{_cacheShaders:!0,_cachePipelines:!0,...e.deviceProps,debug:n8(e)})),i||(i=this._createDevice(e)),this.animationLoop=this._createAnimationLoop(i,e),this.setProps(t),e._typedArrayManagerProps&&nb.f.setOptions(e._typedArrayManagerProps),this.animationLoop.start()}finalize(){this._restoreDeviceResizeHandler(),this.animationLoop?.stop(),this.animationLoop?.destroy(),this.animationLoop=null,this._hoverPickSequence++,this._pointerDownPickSequence++,this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=null,this.layerManager?.finalize(),this.layerManager=null,this.viewManager?.finalize(),this.viewManager=null,this.effectManager?.finalize(),this.effectManager=null,this.deckRenderer?.finalize(),this.deckRenderer=null,this.deckPicker?.finalize(),this.deckPicker=null,Object.keys(this._canvasManager.targets).length||this.eventManager?.destroy(),this.eventManager=null,this.eventManagers={},this.widgetManager?.finalize(),this.widgetManager=null,this._canvasManager.finalize(),this._isMultiCanvasMode()?this.canvas=null:this.canvas&&this.canvas===this._ownedCanvas&&(this.canvas.parentElement?.removeChild(this.canvas),this.canvas=null,this._ownedCanvas=null),this._canvasContext=null}setProps(e){this.stats.get("setProps Time").timeStart(),"onLayerHover"in e&&iJ.f.removed("onLayerHover","onHover")(),"onLayerClick"in e&&iJ.f.removed("onLayerClick","onClick")(),e.initialViewState&&!(0,rF.f)(this.props.initialViewState,e.initialViewState,3)&&(this.viewState=e.initialViewState),(0,ny.f)(!("_canvases"in e)||Array.isArray(e._canvases)===this._isMultiCanvasMode()),Object.assign(this.props,e),this._validateCanvasConfiguration(this.props),this._validateInternalPickingMode(),this.device&&this._isMultiCanvasMode()&&this._syncCanvasTargets(),this._setCanvasSize(this.props);let t=Object.create(this.props);if(Object.assign(t,{views:this._getViews(),width:this.width,height:this.height,viewState:this._getViewState(),eventManagers:this.eventManagers}),e.device&&e.device.id!==this.device?.id){let t=e.device.getDefaultCanvasContext();this.animationLoop?.stop(),this._isMultiCanvasMode()||this.canvas===t.canvas||(this.canvas?.remove(),this.eventManager?.destroy(),this.canvas=null),this._setDeviceCanvasContext(e.device),iJ.f.log(`recreating animation loop for new device! id=${e.device.id}`)(),this.animationLoop=this._createAnimationLoop(e.device,e),this.animationLoop.start()}if(this.animationLoop?.setProps(t),void 0!==e.useDevicePixels&&this._canvasContext?.setProps)for(let t of(this._canvasContext.setProps({useDevicePixels:e.useDevicePixels}),Object.values(this._canvasManager.targets)))t.presentationContext.setProps({useDevicePixels:e.useDevicePixels});this.layerManager&&(this.viewManager.setProps(t),this.layerManager.activateViewport(this.getViewports()[0]),this.layerManager.setProps(t),this.effectManager.setProps(t),this.deckRenderer.setProps(t),this.deckPicker.setProps(t),this.widgetManager.setProps(t)),this.stats.get("setProps Time").timeEnd()}needsRedraw(e={clearRedrawFlags:!1}){if(!this.layerManager)return!1;if(this.props._animate)return"Deck._animate";let t=this._needsRedraw;e.clearRedrawFlags&&(this._needsRedraw=!1);let i=this.viewManager.needsRedraw(e),o=this.layerManager.needsRedraw(e),r=this.effectManager.needsRedraw(e),n=this.deckRenderer.needsRedraw(e);return t||i||o||r||n}redraw(e){if(!this.layerManager)return;let t=this.needsRedraw({clearRedrawFlags:!0});(t=e||t)&&(this.stats.get("Redraw Count").incrementCount(),this.props._customRender?this.props._customRender(t):this._drawLayers(t))}get isInitialized(){return null!==this.viewManager}getViews(){return(0,ny.f)(this.viewManager),this.viewManager.views}getView(e){return(0,ny.f)(this.viewManager),this.viewManager.getView(e)}getViewports(e){return(0,ny.f)(this.viewManager),this.viewManager.getViewports(e)}getCanvas(){return this.canvas}getCanvasContext(e){let t=e?this.viewManager?.getView(e)?.props.canvasId:void 0;return this._getCanvasContext(t)}getEventManager(e){if(!e||!this.viewManager)return this.eventManager;let t=this.viewManager.getCanvasId(e)||rN;return this.eventManagers[t]||this.eventManager}async pickObjectAsync(e){let t=(await this._pickAsync("pickObjectAsync","pickObject Time",e)).result;return t.length?t[0]:null}async pickObjectsAsync(e){return await this._pickAsync("pickObjectsAsync","pickObjects Time",e)}pickObject(e){let t=this._pick("pickObject","pickObject Time",e).result;return t.length?t[0]:null}pickMultipleObjects(e){return e.depth=e.depth||10,this._pick("pickObject","pickMultipleObjects Time",e).result}pickObjects(e){return this._pick("pickObjects","pickObjects Time",e)}_pickPositionForController(e,t,i){return"sync"!==this._getInternalPickingMode()?null:this.pickObject({x:e,y:t,radius:0,unproject3D:!0,canvasId:i?this.viewManager?.getCanvasId(i):void 0})}_addResources(e,t=!1){for(let i in e)this.layerManager.resourceManager.add({resourceId:i,data:e[i],forceUpdate:t})}_removeResources(e){for(let t of e)this.layerManager.resourceManager.remove(t)}_addDefaultEffect(e){this.effectManager.addDefaultEffect(e)}_addDefaultShaderModule(e){this.layerManager.addDefaultShaderModule(e)}_removeDefaultShaderModule(e){this.layerManager?.removeDefaultShaderModule(e)}_resolveInternalPickingMode(){let{pickAsync:e}=this.props,t=this.device?.type||this.props.deviceProps?.type;if("auto"===e)return"webgpu"===t?"async":"sync";if("sync"===e&&"webgpu"===t)throw Error('`pickAsync: "sync"` is not supported when Deck is using a WebGPU device.');return e}_getInternalPickingMode(){try{return this._resolveInternalPickingMode()}catch(e){return this.props.onError?.(e),null}}_validateInternalPickingMode(){this._getInternalPickingMode()}_getFirstPickedInfo({result:e,emptyInfo:t}){return e[0]||t}_shouldUnproject3D(e=this.layerManager?.getLayers()||[]){return e.some(e=>"3d"===e.props.pickable)}_getPointPickOptions(e,t,i={},o=this.layerManager?.getLayers()||[]){return{x:e,y:t,canvasId:i.canvasId,radius:this.props.pickingRadius,unproject3D:this._shouldUnproject3D(o),...i}}_pickPointSync(e){return this._pick("pickObject","pickObject Time",e)}_pickPointAsync(e){return this._pickAsync("pickObjectAsync","pickObject Time",e)}_getLastPointerDownPickingInfo(e,t,i,o=this.layerManager?.getLayers()||[]){return this.deckPicker.getLastPickedObject({x:e,y:t,layers:o,viewports:this.getViewports({x:e,y:t,canvasId:i})},this._lastPointerDownInfo)}_applyHoverCallbacks({result:e,emptyInfo:t},i){if(!this.widgetManager)return;this.cursorState.isHovering=e.length>0;let o=t,r=!1;for(let t of e)o=t,r=t.layer?.onHover(t,i)||r;r||(this.props.onHover?.(o,i),this.widgetManager.onHover(o,i))}_dispatchPickingEvent(e,t){if(!this.layerManager||!this.widgetManager)return;let i=ih.S[t.type];if(!i)return;let{layer:o}=e,r=o&&(o[i]||o.props[i]),n=this.props[i],s=!1;r&&(s=r.call(o,e,t)),s||(n?.(e,t),this.widgetManager.onEvent(e,t))}_pickAsync(e,t,i){(0,ny.f)(this.deckPicker);let{stats:o}=this,r=this._isMultiCanvasMode()?i.canvasId||this._getDefaultCanvasId():i.canvasId,n=this._getCanvasContext(r)||void 0;o.get("Pick Count").incrementCount(),o.get(t).timeStart(),this._resizeForCanvasTarget(r);let s=this.deckPicker[e]({layers:this.layerManager.getLayers(i),views:this.viewManager.getViews(),viewports:this.getViewports({...i,canvasId:r}),onViewportActive:this.layerManager.activateViewport,effects:this.effectManager.getEffects(),...i,canvasId:r,canvasContext:n});return o.get(t).timeEnd(),s}_pick(e,t,i){(0,ny.f)(this.deckPicker);let{stats:o}=this,r=this._isMultiCanvasMode()?i.canvasId||this._getDefaultCanvasId():i.canvasId,n=this._getCanvasContext(r)||void 0;o.get("Pick Count").incrementCount(),o.get(t).timeStart(),this._resizeForCanvasTarget(r);let s=this.deckPicker[e]({layers:this.layerManager.getLayers(i),views:this.viewManager.getViews(),viewports:this.getViewports({...i,canvasId:r}),onViewportActive:this.layerManager.activateViewport,effects:this.effectManager.getEffects(),...i,canvasId:r,canvasContext:n});return o.get(t).timeEnd(),s}_createCanvas(e){let t=e.canvas;return"string"==typeof t&&(t=document.getElementById(t),(0,ny.f)(t)),t?this._ownedCanvas=null:((t=document.createElement("canvas")).id=e.id||"deckgl-overlay",e.width&&"number"==typeof e.width&&(t.width=e.width),e.height&&"number"==typeof e.height&&(t.height=e.height),(e.parent||document.body).appendChild(t),this._ownedCanvas=t),Object.assign(t.style,e.style),t}_isMultiCanvasMode(){return Array.isArray(this.props._canvases)}_getDefaultCanvasId(){return this._canvasManager.order[0]||rN}_validateCanvasConfiguration(e){Array.isArray(e._canvases)&&((0,ny.f)(!e.canvas),(0,ny.f)(!e.gl),(0,ny.f)(!e.device?.canvasContext||e.device.getDefaultCanvasContext().offscreenCanvas))}_createEventManager(e){let t=new n6.f(e,{touchAction:this.props.touchAction,recognizers:Object.keys(ih.d).map(e=>{let[t,i,o,r]=ih.d[e],n=this.props.eventRecognizerOptions?.[e];return{recognizer:new t({...i,...n,event:e}),recognizeWith:o,requireFailure:r}}),events:{pointerdown:this._onPointerDown,pointermove:this._onPointerMove,pointerleave:this._onPointerMove}});for(let e in ih.S)"dblclick"===e?t.watch(e,this._onEvent):t.on(e,this._onEvent);return t}_getEventRoot(e){return e.closest(".deck-events-root")||this.props.parent?.querySelector(".deck-events-root")||e}_syncCanvasTargets(){if(!this.device||!this._isMultiCanvasMode())return;this._canvasManager.syncCanvasEntries({device:this.device,canvases:this.props._canvases||[],useDevicePixels:this.props.useDevicePixels}),this.eventManagers=this._canvasManager.eventManagers;let e=this._getDefaultCanvasId();this.eventManager=this.eventManagers[e]||null,this.canvas=this._canvasManager.targets[e]?.canvas||null}_setCanvasContext(e){this._canvasContext=e,"style"in e.canvas&&(this.canvas=e.canvas)}_setDeviceCanvasContext(e,t={}){let i=e.getDefaultCanvasContext();this._setCanvasContext(i),this._setDeviceResizeHandler(e,t)}_setDeviceResizeHandler(e,t={}){let i=!!t.syncDrawingBuffer;if(this._deviceResizeHandler?.device===e){this._deviceResizeHandler.syncDrawingBuffer=i;return}this._restoreDeviceResizeHandler();let o=e=>{this._isMultiCanvasMode()?this._updateMultiCanvasDimensions():e===this._canvasContext&&this._canvasContext&&this._onCanvasContextResize(this._canvasContext,{syncDrawingBuffer:this._deviceResizeHandler?.syncDrawingBuffer})};e.props.onResize=o,this._deviceResizeHandler={device:e,onResize:o,syncDrawingBuffer:i}}_restoreDeviceResizeHandler(){let e=this._deviceResizeHandler;e&&e.device.props?.onResize===e.onResize&&(e.device.props.onResize=n5),this._deviceResizeHandler=null}_setCanvasSize(e){if(this._isMultiCanvasMode()||!this.canvas)return;let{width:t,height:i}=e;if(t||0===t){let e=Number.isFinite(t)?`${t}px`:t;this.canvas.style.width=e}if(i||0===i){let t=Number.isFinite(i)?`${i}px`:i;this.canvas.style.position=e.style?.position||"absolute",this.canvas.style.height=t}}_getCanvasIdFromEvent(e){return this._canvasManager.getCanvasIdFromEvent(e?.rootElement)}_getCanvasContext(e){return this._canvasManager.getTarget(e)?.presentationContext||this._canvasContext}_resizeForCanvasTarget(e){let t=this._canvasManager.getTarget(e);if(!t||!this.device?.canvasContext)return;let[i,o]=t.presentationContext.getDrawingBufferSize();this.device.canvasContext.setDrawingBufferSize(i,o)}_createDeviceCanvas(e){if(this._isMultiCanvasMode()){let t=globalThis.OffscreenCanvas;if(!t)throw Error("`_canvases` requires OffscreenCanvas support.");return new t("number"==typeof e.width&&Number.isFinite(e.width)?e.width:1,"number"==typeof e.height&&Number.isFinite(e.height)?e.height:1)}return this._createCanvas(e)}_updateCanvasSize(e=this._canvasContext){if(this._isMultiCanvasMode())return void this._updateMultiCanvasDimensions();let{canvas:t}=this,[i,o]=e?e.getCSSSize():[t?.clientWidth??t?.width??0,t?.clientHeight??t?.height??0];(i!==this.width||o!==this.height)&&(this.width=i,this.height=o,this.viewManager?.setProps({width:i,height:o}),this.layerManager?.activateViewport(this.getViewports()[0]),this.props.onResize({width:i,height:o},e||void 0))}_onCanvasContextResize(e,t={}){if(t.syncDrawingBuffer){let{width:t,height:i}=e.canvas;e.setDrawingBufferSize(t,i)}this._needsRedraw="Canvas resized",this._updateCanvasSize(e)}_updateMultiCanvasDimensions(){let[e,t]=this._getCanvasContext()?.getCSSSize()||[0,0];(e!==this.width||t!==this.height)&&(this.width=e,this.height=t,this.props.onResize({width:e,height:t})),this._needsRedraw="Canvas resized",this.viewManager?.setNeedsUpdate("Canvas resized"),this.viewManager?.setProps({width:this.width,height:this.height})}_createAnimationLoop(e,t){let{gl:i,onError:o}=t;return new n4({device:e,autoResizeDrawingBuffer:!i&&!Array.isArray(t._canvases),autoResizeViewport:!1,onInitialize:e=>this._setDevice(e.device),onRender:this._onRenderFrame.bind(this),onError:o})}_createDevice(e){let t=this.props.deviceProps?.createCanvasContext,i={adapters:[],_cacheShaders:!0,_cachePipelines:!0,...e.deviceProps,debug:n8(e)};i.adapters.includes(nQ)||i.adapters.push(nQ);let o={alphaMode:this.props.deviceProps?.type==="webgpu"?"premultiplied":void 0};return n$.createDevice({_reuseDevices:!0,type:"webgl",...i,createCanvasContext:{...o,..."object"==typeof t?t:void 0,canvas:this._createDeviceCanvas(e),useDevicePixels:this.props.useDevicePixels,autoResize:!0}})}_getViewState(){return this.props.viewState||this.viewState}_getViews(){let{views:e}=this.props,t=Array.isArray(e)?e:e?[e]:[new rV.f({id:"default-view"})];return t.length&&this.props.controller&&(t[0]=t[0].clone({controller:this.props.controller})),t}_onContextLost(){let{onError:e}=this.props;this.animationLoop&&e&&e(Error("WebGL context is lost"))}_pickAndCallback(){let{_pickRequest:e}=this;if(e.event){let t=e.event,i=this.layerManager?.getLayers()||[],o=this._getPointPickOptions(e.x,e.y,{canvasId:e.canvasId,radius:e.radius,mode:e.mode},i),r=this._getInternalPickingMode(),n=++this._hoverPickSequence;if(e.event=null,e.canvasId=void 0,!r)return;if("sync"===r)return void this._applyHoverCallbacks(this._pickPointSync(o),t);this._pickPointAsync(o).then(({result:e,emptyInfo:i})=>{n===this._hoverPickSequence&&this._applyHoverCallbacks({result:e,emptyInfo:i},t)}).catch(e=>this.props.onError?.(e))}}_updateCursor(){let e=this.props.getCursor(this.cursorState);if(this._isMultiCanvasMode()){for(let t of Object.values(this._canvasManager.targets))t.canvas.style.cursor=e;return}let t=this.props.parent||this.canvas;t&&(t.style.cursor=e)}_setDevice(e){if(this.device=e,this._validateInternalPickingMode(),!this.animationLoop)return;this._setDeviceCanvasContext(e,{syncDrawingBuffer:!!(this.props.gl&&this.props.device!==e)}),this._isMultiCanvasMode()?this._syncCanvasTargets():this.canvas&&!this.canvas.isConnected&&this.props.parent&&this.props.parent.insertBefore(this.canvas,this.props.parent.firstChild),"webgl"===this.device.type&&this.device.setParametersWebGL({blend:!0,blendFunc:[770,771,1,771],polygonOffsetFill:!0,depthTest:!0,depthFunc:515}),this.props.onDeviceInitialized(this.device),"webgl"===this.device.type&&this.props.onWebGLInitialized(this.device.gl);let t=new tZ;if(t.play(),this.animationLoop.attachTimeline(t),!this._isMultiCanvasMode()){let e=this.canvas&&this._getEventRoot(this.canvas);(0,ny.f)(e),this.eventManager=this._createEventManager(e),this.eventManagers={[rN]:this.eventManager}}this.viewManager=new rU({timeline:t,eventManager:this.eventManager,eventManagers:this.eventManagers,getCanvasContext:this._isMultiCanvasMode()?this.getCanvasContext.bind(this):void 0,onViewStateChange:this._onViewStateChange.bind(this),onInteractionStateChange:this._onInteractionStateChange.bind(this),pickPosition:this._pickPositionForController.bind(this),views:this._getViews(),viewState:this._getViewState(),width:this.width,height:this.height});let i=this.viewManager.getViewports()[0];this.layerManager=new rD(this.device,{deck:this,stats:this.stats,viewport:i,timeline:t}),this.effectManager=new r5({deck:this,device:this.device}),this.deckRenderer=new ni(this.device,{stats:this.stats}),this.deckPicker=new nd(this.device,{stats:this.stats});let o=this.props.parent?.querySelector(".deck-widgets-root")||(this._isMultiCanvasMode()?this.props.parent||this.canvas?.parentElement:null)||this.canvas?.parentElement;this.widgetManager=new nh({deck:this,parentElement:o}),this.widgetManager.addDefault(new n_),this.setProps({}),this._updateCanvasSize(this._canvasContext),this.props.onLoad()}_drawLayers(e,t){let{device:i,gl:o}=this.layerManager.context;this.props.onBeforeRender({device:i,gl:o});let r={target:this.props._framebuffer,layers:this.layerManager.getLayers(),viewports:this.viewManager.getViewports(),onViewportActive:this.layerManager.activateViewport,views:this.viewManager.getViews(),pass:"screen",effects:this.effectManager.getEffects(),...t};if(this._isMultiCanvasMode()&&"screen"===r.pass&&!r.target&&this._canvasManager.order.length)for(let e of this._canvasManager.order){let t=r.viewports.filter(t=>this.viewManager.getCanvasId(t.id)===e);if(!t.length){let t=this._canvasManager.targets[e];this._resizeForCanvasTarget(e),this.deckRenderer?.renderLayers({...r,canvasContext:t.presentationContext,target:t.presentationContext.getCurrentFramebuffer(),viewports:[],clearCanvas:!0}),t.presentationContext.present();continue}let i=this._canvasManager.targets[e];this._resizeForCanvasTarget(e);let o=i.presentationContext.getCurrentFramebuffer();this.deckRenderer?.renderLayers({...r,canvasContext:i.presentationContext,target:o,viewports:t}),i.presentationContext.present()}else this.deckRenderer?.renderLayers(r);"screen"===r.pass&&this.widgetManager.onRedraw({viewports:r.viewports,layers:r.layers}),this.props.onAfterRender({device:i,gl:o})}_onRenderFrame(){this._getFrameStats(),this._metricsCounter++%60==0&&(this._getMetrics(),this.stats.reset(),iJ.f.table(4,this.metrics)(),this.props._onMetrics&&this.props._onMetrics(this.metrics)),this._updateCursor(),this.layerManager.updateLayers(),this._pickAndCallback(),this.redraw(),this.viewManager&&this.viewManager.updateViewStates()}_onViewStateChange(e){let t=this.props.onViewStateChange(e)||e.viewState;this.viewState&&(this.viewState={...this.viewState,[e.viewId]:t},!this.props.viewState&&this.viewManager&&this.viewManager.setProps({viewState:this.viewState}))}_onInteractionStateChange(e){this.cursorState.isDragging=e.isDragging||!1,this.props.onInteractionStateChange(e)}_getFrameStats(){let{stats:e}=this;e.get("frameRate").timeEnd(),e.get("frameRate").timeStart();let t=this.animationLoop.stats;e.get("GPU Time").addTime(t.get("GPU Time").lastTiming),e.get("CPU Time").addTime(t.get("CPU Time").lastTiming)}_getMetrics(){let{metrics:e,stats:t}=this;e.fps=t.get("frameRate").getHz(),e.setPropsTime=t.get("setProps Time").time,e.updateAttributesTime=t.get("Update Attributes").time,e.framesRedrawn=t.get("Redraw Count").count,e.pickTime=t.get("pickObject Time").time+t.get("pickMultipleObjects Time").time+t.get("pickObjects Time").time,e.pickCount=t.get("Pick Count").count,e.layersCount=this.layerManager?.layers.length??0,e.drawLayersCount=t.get("Layers rendered").lastSampleCount,e.pickLayersCount=t.get("Layers picked").lastSampleCount,e.updateLayersCount=t.get("Layer updates").count,e.updateAttributesCount=t.get("Attributes updated").count,e.gpuTime=t.get("GPU Time").time,e.cpuTime=t.get("CPU Time").time,e.gpuTimePerFrame=t.get("GPU Time").getAverageTime(),e.cpuTimePerFrame=t.get("CPU Time").getAverageTime();let i=n$.stats.get("GPU Time and Memory");e.bufferMemory=i.get("Buffer Memory").count,e.textureMemory=i.get("Texture Memory").count,e.renderbufferMemory=i.get("Renderbuffer Memory").count,e.gpuMemory=i.get("GPU Memory").count}}n7.defaultProps=n9,n7.VERSION=nN;var se=ny,st=e.i(261200),si=e.i(818005),so=e.i(429851),so=so,sr=so,sn=so,ss=so,sa=e.i(116305),sl=rB,sc=e.i(42448);let su=Math.PI/180,sd=180/Math.PI;class sf extends sl.f{constructor(e={}){let t,{longitude:i=0,bearing:o=0,pitch:r=0,zoom:n=0,nearZMultiplier:s=.5,farZMultiplier:a=1,resolution:l=10}=e,{latitude:c=0,height:u,altitude:d=1.5,fovy:f}=e;c=Math.max(Math.min(c,90),-90),u=u||1,f?d=(0,iF.v)(f):f=(0,iF.P)(d);let p=Math.pow(2,n-sp(Math.max(Math.min(c,iF.Q),-iF.Q))),h=r*su,g=e.nearZ??s,m=e.farZ??(d+512*p/u/Math.max(Math.cos(h),.1))*a,v=new iD.f().lookAt({eye:[0,-d,0],up:[0,0,1]}).rotateX(-h).rotateY(-o*su).rotateX(c*su).rotateZ(-i*su).scale(p/u);super({...e,height:u,viewMatrix:v,longitude:i,latitude:c,zoom:n,distanceScales:{unitsPerMeter:[256/6370972,256/6370972,256/6370972],unitsPerMeter2:[0,0,0],metersPerUnit:[1/(256/6370972),1/(256/6370972),1/(256/6370972)],unitsPerDegree:[t=Math.PI/180*256,t,256/6370972],unitsPerDegree2:[0,0,0],degreesPerUnit:[1/t,1/t,1/(256/6370972)]},fovy:f,focalDistance:d,near:g,far:m}),this.scale=p,this.latitude=c,this.longitude=i,this.bearing=o,this.pitch=r,this.fovy=f,this.resolution=l}get projectionMode(){return ih.y.GLOBE}getDistanceScales(){return this.distanceScales}getBounds(e={}){let t={targetZ:e.z||0},i=this.unproject([0,this.height/2],t),o=this.unproject([this.width/2,0],t),r=this.unproject([this.width,this.height/2],t),n=this.unproject([this.width/2,this.height],t);return r[0]<this.longitude&&(r[0]+=360),i[0]>this.longitude&&(i[0]-=360),[Math.min(i[0],r[0],o[0],n[0]),Math.min(i[1],r[1],o[1],n[1]),Math.max(i[0],r[0],o[0],n[0]),Math.max(i[1],r[1],o[1],n[1])]}_getRayToGlobe(e,{topLeft:t=!0,targetZ:i}={}){let[o,r]=e,n=t?r:this.height-r,{pixelUnprojectionMatrix:s}=this,a=sh(s,[o,n,-1,1]),l=sh(s,[o,n,1,1]),c=so.sqrLen(sr.sub([],a,l)),u=so.sqrLen(a),d=so.sqrLen(l),f=(4*u*d-(c-u-d)**2)/16*4/c;return{rayStartPosition:a,rayEndPosition:l,radius:((i||0)/6370972+1)*256,rayLengthSquared:c,rayStartDistanceSquared:u,distanceToCenterSquared:f}}_getRayDistanceToGlobeCenterRatio(e,t){let{distanceToCenterSquared:i,radius:o}=this._getRayToGlobe(e,t);return Math.sqrt(Math.max(0,i))/o}getZoomAnchorStrength(e){let t=this._getRayDistanceToGlobeCenterRatio(e);return t>1.15?0:1-.65*Math.max(0,Math.min(1,(t-.75)/.25))}unproject(e,{topLeft:t=!0,targetZ:i}={}){let o,[r,n,s]=e,a=t?n:this.height-n,{pixelUnprojectionMatrix:l}=this;if(Number.isFinite(s))o=sh(l,[r,a,s,1]);else{let{rayStartPosition:r,rayEndPosition:n,radius:s,rayLengthSquared:a,rayStartDistanceSquared:l,distanceToCenterSquared:c}=this._getRayToGlobe(e,{topLeft:t,targetZ:i}),u=(Math.sqrt(l-c)-Math.sqrt(Math.max(0,s*s-c)))/Math.sqrt(a);o=sn.lerp([],r,n,u)}let[c,u,d]=this.unprojectPosition(o);return Number.isFinite(s)?[c,u,d]:Number.isFinite(i)?[c,u,i]:[c,u]}projectPosition(e){let[t,i,o=0]=e,r=t*su,n=i*su,s=Math.cos(n),a=(o/6370972+1)*256;return[Math.sin(r)*s*a,-Math.cos(r)*s*a,Math.sin(n)*a]}unprojectPosition(e){let[t,i,o]=e,r=ss.len(e);return[Math.atan2(t,-i)*sd,Math.asin(o/r)*sd,(r/256-1)*6370972]}projectFlat(e){return e}unprojectFlat(e){return e}panByPosition(e,t,i){if(!i){let i=this.getZoomAnchorStrength(t);if(0===i)return{longitude:this.longitude,latitude:this.latitude};let o=this.unproject(t),r=(0,sc.L)(e[0]-o[0]+180,360)-180;return{longitude:this.longitude+r*i,latitude:Math.max(Math.min(this.latitude+(e[1]-o[1])*i,90),-90)}}let[o,r,n]=e,s=.25/Math.pow(2,this.zoom-sp(this.latitude)),a=o+s*(i[0]-t[0]),l=r-s*(i[1]-t[1]),c={longitude:a,latitude:l=Math.max(Math.min(l,90),-90),zoom:n-sp(r)};return c.zoom+=sp(c.latitude),c}}function sp(e,t){return t&&(e=Math.max(Math.min(e,iF.Q),-iF.Q)),Math.log2(Math.PI*Math.cos(e*Math.PI/180))}function sh(e,t){let i=ip.f.transformMat4([],t,e);return sa.f.scale(i,i,1/i[3]),i}sf.displayName="GlobeViewport";var sg=e.i(139973),sm=e.i(780073),sv=e.i(276452),s_=e.i(837349),sy=e.i(444858),sx=e.i(338793),sb=e.i(792682),sw=so,sP=so,sC=so,sS=so,sL=e.i(221957),sM=e.i(861048),sE=so,sA=e.i(274234),sI=e.i(465116);class sT extends sI.f{static get ZERO(){return t||Object.freeze(t=new sT(0,0,0,0)),t}constructor(e=0,t=0,i=0,o=0){super(-0,-0,-0,-0),(0,sm.o)(e)&&1==arguments.length?this.copy(e):(sm.S.debug&&((0,sM.z)(e),(0,sM.z)(t),(0,sM.z)(i),(0,sM.z)(o)),this[0]=e,this[1]=t,this[2]=i,this[3]=o)}set(e,t,i,o){return this[0]=e,this[1]=t,this[2]=i,this[3]=o,this.check()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this.check()}fromObject(e){return sm.S.debug&&((0,sM.z)(e.x),(0,sM.z)(e.y),(0,sM.z)(e.z),(0,sM.z)(e.w)),this[0]=e.x,this[1]=e.y,this[2]=e.z,this[3]=e.w,this}toObject(e){return e.x=this[0],e.y=this[1],e.z=this[2],e.w=this[3],e}get ELEMENTS(){return 4}get z(){return this[2]}set z(e){this[2]=(0,sM.z)(e)}get w(){return this[3]}set w(e){this[3]=(0,sM.z)(e)}transform(e){return(0,sE.transformMat4)(this,this,e),this.check()}transformByMatrix3(e){return(0,sA.Z)(this,this,e),this.check()}transformByMatrix2(e){return(0,sA.Y)(this,this,e),this.check()}transformByQuaternion(e){return(0,sE.transformQuat)(this,this,e),this.check()}applyMatrix4(e){return e.transform(this,this),this}}var sR=e.i(157919),sO=so,sk=e.i(943311);function sz(){let e=new sR.J(4);return sR.J!=Float32Array&&(e[0]=0,e[1]=0,e[2]=0),e[3]=1,e}function sj(e,t,i){let o=Math.sin(i*=.5);return e[0]=o*t[0],e[1]=o*t[1],e[2]=o*t[2],e[3]=Math.cos(i),e}function sB(e,t,i){let o=t[0],r=t[1],n=t[2],s=t[3],a=i[0],l=i[1],c=i[2],u=i[3];return e[0]=o*u+s*a+r*c-n*l,e[1]=r*u+s*l+n*a-o*c,e[2]=n*u+s*c+o*l-r*a,e[3]=s*u-o*a-r*l-n*c,e}sk.clone,sk.fromValues,sk.copy,sk.set;let sD=sk.add,sF=sk.scale,sN=sk.dot,sU=sk.lerp,sV=sk.length,sG=sk.squaredLength,sW=sk.normalize;sk.exactEquals;let s$=(o=sO.create(),r=sO.fromValues(1,0,0),n=sO.fromValues(0,1,0),function(e,t,i){let s=sO.dot(t,i);return s<-.999999?(sO.cross(o,r,t),1e-6>sO.len(o)&&sO.cross(o,n,t),sO.normalize(o,o),sj(e,o,Math.PI),e):s>.999999?(e[0]=0,e[1]=0,e[2]=0,e[3]=1,e):(sO.cross(o,t,i),e[0]=o[0],e[1]=o[1],e[2]=o[2],e[3]=1+s,sW(e,e))});sz(),sz(),s=new sR.J(9),sR.J!=Float32Array&&(s[1]=0,s[2]=0,s[3]=0,s[5]=0,s[6]=0,s[7]=0),s[0]=1,s[4]=1,s[8]=1;let sH=[0,0,0,1];class sZ extends sL.f{constructor(e=0,t=0,i=0,o=1){super(-0,-0,-0,-0),Array.isArray(e)&&1==arguments.length?this.copy(e):this.set(e,t,i,o)}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this.check()}set(e,t,i,o){return this[0]=e,this[1]=t,this[2]=i,this[3]=o,this.check()}fromObject(e){return this[0]=e.x,this[1]=e.y,this[2]=e.z,this[3]=e.w,this.check()}fromMatrix3(e){return!function(e,t){let i,o=t[0]+t[4]+t[8];if(o>0)i=Math.sqrt(o+1),e[3]=.5*i,i=.5/i,e[0]=(t[5]-t[7])*i,e[1]=(t[6]-t[2])*i,e[2]=(t[1]-t[3])*i;else{let o=0;t[4]>t[0]&&(o=1),t[8]>t[3*o+o]&&(o=2);let r=(o+1)%3,n=(o+2)%3;i=Math.sqrt(t[3*o+o]-t[3*r+r]-t[3*n+n]+1),e[o]=.5*i,i=.5/i,e[3]=(t[3*r+n]-t[3*n+r])*i,e[r]=(t[3*r+o]+t[3*o+r])*i,e[n]=(t[3*n+o]+t[3*o+n])*i}}(this,e),this.check()}fromAxisRotation(e,t){return sj(this,e,t),this.check()}identity(){return this[0]=0,this[1]=0,this[2]=0,this[3]=1,this.check()}setAxisAngle(e,t){return this.fromAxisRotation(e,t)}get ELEMENTS(){return 4}get x(){return this[0]}set x(e){this[0]=(0,sM.z)(e)}get y(){return this[1]}set y(e){this[1]=(0,sM.z)(e)}get z(){return this[2]}set z(e){this[2]=(0,sM.z)(e)}get w(){return this[3]}set w(e){this[3]=(0,sM.z)(e)}len(){return sV(this)}lengthSquared(){return sG(this)}dot(e){return sN(this,e)}rotationTo(e,t){return s$(this,e,t),this.check()}add(e){return sD(this,this,e),this.check()}calculateW(){let e,t,i;return e=this[0],t=this[1],i=this[2],this[0]=e,this[1]=t,this[2]=i,this[3]=Math.sqrt(Math.abs(1-e*e-t*t-i*i)),this.check()}conjugate(){return this[0]=-this[0],this[1]=-this[1],this[2]=-this[2],this[3]=this[3],this.check()}invert(){let e,t,i,o,r,n;return e=this[0],t=this[1],i=this[2],n=(r=e*e+t*t+i*i+(o=this[3])*o)?1/r:0,this[0]=-e*n,this[1]=-t*n,this[2]=-i*n,this[3]=o*n,this.check()}lerp(e,t,i){return void 0===i?this.lerp(this,e,t):(sU(this,e,t,i),this.check())}multiplyRight(e){return sB(this,this,e),this.check()}multiplyLeft(e){return sB(this,e,this),this.check()}normalize(){let e=this.len(),t=e>0?1/e:0;return this[0]=this[0]*t,this[1]=this[1]*t,this[2]=this[2]*t,this[3]=this[3]*t,0===e&&(this[3]=1),this.check()}rotateX(e){var t;let i,o,r,n,s,a;return t=.5*e,i=this[0],o=this[1],r=this[2],n=this[3],s=Math.sin(t),a=Math.cos(t),this[0]=i*a+n*s,this[1]=o*a+r*s,this[2]=r*a-o*s,this[3]=n*a-i*s,this.check()}rotateY(e){var t;let i,o,r,n,s,a;return t=.5*e,i=this[0],o=this[1],r=this[2],n=this[3],s=Math.sin(t),a=Math.cos(t),this[0]=i*a-r*s,this[1]=o*a+n*s,this[2]=r*a+i*s,this[3]=n*a-o*s,this.check()}rotateZ(e){var t;let i,o,r,n,s,a;return t=.5*e,i=this[0],o=this[1],r=this[2],n=this[3],s=Math.sin(t),a=Math.cos(t),this[0]=i*a+o*s,this[1]=o*a-i*s,this[2]=r*a+n*s,this[3]=n*a-r*s,this.check()}scale(e){return sF(this,this,e),this.check()}slerp(e,t,i){var o,r,n;let s,a,l,c,u,d,f,p,h,g,m,v,_,y,x,b;switch(arguments.length){case 1:({start:s=sH,target:a,ratio:l}=e);break;case 2:s=this,a=e,l=t;break;default:s=e,a=t,l=i}return o=s,r=a,n=l,h=o[0],g=o[1],m=o[2],v=o[3],_=r[0],y=r[1],(c=h*_+g*y+m*(x=r[2])+v*(b=r[3]))<0&&(c=-c,_=-_,y=-y,x=-x,b=-b),1-c>sR.Z?(p=Math.sin(u=Math.acos(c)),d=Math.sin((1-n)*u)/p,f=Math.sin(n*u)/p):(d=1-n,f=n),this[0]=d*h+f*_,this[1]=d*g+f*y,this[2]=d*m+f*x,this[3]=d*v+f*b,this.check()}transformVector4(e,t=new sT){return(0,sk.transformQuat)(t,e,this),(0,sM.e)(t,4)}lengthSq(){return this.lengthSquared()}setFromAxisAngle(e,t){return this.setAxisAngle(e,t)}premultiply(e){return this.multiplyLeft(e)}multiply(e){return this.multiplyRight(e)}}var sq=e.i(202729);let sY=Math.PI/180,sK=180/Math.PI;class sJ{static toPosition(e,t){let i=t*sY,o=e*sY,r=Math.cos(i);return[r*Math.cos(o),r*Math.sin(o),Math.sin(i)]}static toLngLat(e){return[Math.atan2(e[1],e[0])*sK,Math.asin((0,sm.O)(e[2],-1,1))*sK]}static tangentBasis(e,t){let i=t*sY,o=e*sY,r=Math.sin(i),n=Math.sin(o),s=Math.cos(o);return{N:[-r*s,-r*n,Math.cos(i)],E:[-n,s,0]}}static upVector(e,t,i){let{N:o,E:r}=sJ.tangentBasis(e,t),n=i*sY,s=Math.cos(n),a=Math.sin(n);return[o[0]*s+r[0]*a,o[1]*s+r[1]*a,o[2]*s+r[2]*a]}static bearing(e,t,i){let{N:o,E:r}=sJ.tangentBasis(t,i);return Math.atan2(sw.dot(e,r),sw.dot(e,o))*sK}static cameraFrame(e,t,i){let o=sJ.toPosition(e,t),r=sJ.upVector(e,t,i),{N:n,E:s}=sJ.tangentBasis(e,t),a=i*sY,l=Math.cos(a),c=Math.sin(a),u=[s[0]*l-n[0]*c,s[1]*l-n[1]*c,s[2]*l-n[2]*c];return{position:o,up:r,axisHorizontal:sP.cross([],o,u),axisVertical:sP.cross([],o,r),longitude:e,latitude:t,bearing:i}}static angularDistance(e,t){let i=sJ.toPosition(e.longitude,e.latitude),o=sJ.toPosition(t.longitude,t.latitude);return Math.acos((0,sm.O)(sw.dot(i,o),-1,1))}static greatCircleAxis(e,t){let i=sJ.toPosition(e.longitude,e.latitude),o=sJ.toPosition(t.longitude,t.latitude);return sC.normalize([],sP.cross([],i,o))}static rotate(e,t,i){let o=new sZ().fromAxisRotation(t,i);return sS.transformQuat([],e,o)}static rotateFrame(e,t,i,o){let r=sJ.rotate(e.position,e.axisHorizontal,t);r=sJ.rotate(r,e.axisVertical,i);let n=sJ.rotate(e.up,e.axisHorizontal,t);n=sJ.rotate(n,e.axisVertical,i);let[s,a]=sJ.toLngLat(r),l=o?0:sJ.bearing(n,s,a);return{...e,position:r,up:n,longitude:s,latitude:a,bearing:l}}}let sX=1/(1-Math.exp(-5)),sQ=e=>(1-Math.exp(-5*e))*sX;class s0 extends sq.f{constructor(e){let t="axis"in e;super({compare:["longitude","latitude"],extract:t?["longitude","latitude","zoom","bearing"]:["longitude","latitude","zoom"],required:["longitude","latitude"]}),t?(this._mode="rotation",this._axis=e.axis,this._totalAngle=e.totalAngle):(this._mode="linear",this._targetLongitude=e.targetLongitude)}initializeProps(e,t){let i=super.initializeProps(e,t);return this._startZoom=e.zoom,"rotation"===this._mode?this._startFrame={...sJ.cameraFrame(e.longitude,e.latitude,e.bearing||0),axisHorizontal:this._axis}:i.end.longitude=this._targetLongitude,i}interpolateProps(e,t,i){if("rotation"===this._mode){let{longitude:e,latitude:t,bearing:o}=sJ.rotateFrame(this._startFrame,this._totalAngle*i,0),r=this._startZoom+sp(t,!0)-sp(this._startFrame.latitude,!0);return{bearing:o,longitude:e,latitude:t,zoom:r}}let o=e.longitude+(t.longitude-e.longitude)*i,r=e.latitude+(t.latitude-e.latitude)*i,n=this._startZoom+sp(r,!0)-sp(e.latitude,!0);return{longitude:o,latitude:r,zoom:n}}}let s2=Math.PI/180,s3=180/Math.PI;function s1(e,t=0){return 512*Math.sin(Math.min(180,e)*s2/2)*Math.pow(2,t)}function s4(e,t=0){return 2*Math.asin(Math.min(1,e/Math.pow(2,t)/256/2))*s3}class s6 extends sy.w{constructor(e){let{startPanPos:t,startPanCameraFrame:i,startPanAngularRate:o,startPanLockBearing:r,...n}=e;n.normalize=!1,super(n);let s=this._state;void 0!==t&&(s.startPanPos=t),void 0!==i&&(s.startPanCameraFrame=i),void 0!==o&&(s.startPanAngularRate=o),void 0!==r&&(s.startPanLockBearing=r)}panStart({pos:e}){let{latitude:t,longitude:i,zoom:o,bearing:r=0}=this.getViewportProps(),n=sJ.cameraFrame(i,t,r),s=1>Math.abs(r);s&&(n.axisHorizontal=[0,0,1]);let a=Math.pow(2,o-sp(t,!0));return this._getUpdatedState({startPanPos:e,startPanCameraFrame:n,startPanAngularRate:.25/a*s2,startPanLockBearing:s,startZoom:o})}pan({pos:e,startPos:t}){let i=this.getState(),o=i.startPanPos||t;if(!o)return this;let r=i.startPanCameraFrame,n=i.startPanAngularRate,s=i.startZoom??this.getViewportProps().zoom;if(!r||!n)return this;let a=o[0]-e[0],l=o[1]-e[1],c=a*n,u=-l*n,d=i.startPanLockBearing;if(d){c=a*n/Math.max(Math.cos(r.latitude*s2),.25);let e=(iF.Q-r.latitude)*s2,t=-(iF.Q+r.latitude)*s2;u=(0,sm.O)(u,t,e)}let f=sJ.rotateFrame(r,c,u,d),p=s+sp(f.latitude,!0)-sp(r.latitude,!0);return this._getUpdatedState({longitude:f.longitude,latitude:f.latitude,bearing:f.bearing,zoom:p})}panEnd(){return this._getUpdatedState({startPanPos:null,startPanCameraFrame:null,startPanAngularRate:null,startPanLockBearing:null,startZoom:null})}_panFromCenter(e){let{width:t,height:i}=this.getViewportProps(),o=[t/2,i/2];return this.panStart({pos:o}).pan({pos:[o[0]+e[0],o[1]+e[1]]}).panEnd()}applyConstraints(e){let t=e[sx.P];delete e[sx.P];let{latitude:i,maxBounds:o}=e;if(e.zoom=this._constrainZoom(e.zoom,e),t){let i=this.makeViewport(e);Object.assign(e,i.panByPosition(t.position,t.screenPosition))}(e.longitude<-180||e.longitude>180)&&(e.longitude=(0,sc.L)(e.longitude+180,360)-180),e.latitude=(0,sm.O)(e.latitude,-90,90),(e.bearing<-180||e.bearing>180)&&(e.bearing=(0,sc.L)(e.bearing+180,360)-180),e.pitch=(0,sm.O)(e.pitch,e.minPitch,e.maxPitch);let r=o?(0,s_.T)(e.width,e.height,e.maxBoundsPadding):null;if(o&&r&&(r.width>=0&&(e.longitude=(0,sm.O)(e.longitude,o[0][0],o[1][0])),r.height>=0&&(e.latitude=(0,sm.O)(e.latitude,o[0][1],o[1][1]))),o&&r){let t=this.makeViewport({...e,bearing:0,pitch:0}),n=(0,s_.Q)(t,[e.longitude,e.latitude],r),s=e.zoom-sp(i),a=o[1][0]-o[0][0],l=o[1][1]-o[0][1];if(r.height>=0&&l>0&&l<180){let t=Math.min(s4(r.height,s),l),i=r.height?t*n.bottom/r.height:s4(n.bottom,s),a=r.height?t*n.top/r.height:s4(n.top,s);e.latitude=(0,sm.O)(e.latitude,o[0][1]+i,o[1][1]-a)}if(r.width>=0&&a>0&&a<360){let t=Math.min(s4(r.width/Math.cos(e.latitude*s2),s),a),i=r.width?t*n.left/r.width:s4(n.left/Math.cos(e.latitude*s2),s),l=r.width?t*n.right/r.width:s4(n.right/Math.cos(e.latitude*s2),s);e.longitude=(0,sm.O)(e.longitude,o[0][0]+i,o[1][0]-l)}}return e.latitude!==i&&(e.zoom+=sp(e.latitude,!0)-sp(i,!0)),e}_constrainZoom(e,t){t||(t=this.getViewportProps());let{maxZoom:i,maxBounds:o}=t,{minZoom:r}=t;if(null!==o&&t.width>0&&t.height>0){let e=(0,s_.T)(t.width,t.height,t.maxBoundsPadding),n=o[0][1],s=o[1][1],a=Math.sign(n)===Math.sign(s)?Math.min(Math.abs(n),Math.abs(s)):0,l=sp(0),c=s1(o[1][0]-o[0][0])*Math.cos(a*s2),u=s1(o[1][1]-o[0][1]);e.width>0&&c>0&&(r=Math.max(r,Math.log2(e.width/c)+l)),e.height>0&&u>0&&(r=Math.max(r,Math.log2(e.height/u)+l)),r>i&&(r=i)}let n=sp(t.latitude,!0)-sp(0,!0);return(0,sm.O)(e,r+n,i+n)}}class s5 extends sv.f{constructor(){super(...arguments),this.ControllerState=s6,this.transition={transitionDuration:300,transitionInterpolator:new sb.f({transitionProps:{compare:["longitude","latitude","zoom","bearing","pitch"],required:["longitude","latitude","zoom"]}})},this.dragMode="pan",this._panHistory=[]}getZoomPosition(e){let t=super.getZoomPosition(e),i=this.makeViewport(this.controllerState.getViewportProps());return!(i instanceof sf)||i.getZoomAnchorStrength(t)>0?t:i.project([i.longitude,i.latitude])}_onPanStart(e){return this._panHistory=[],super._onPanStart(e)}_onMultiPanStart(e){return this._panHistory=[],super._onMultiPanStart(e)}_onPanMove(e){if(!this.dragPan)return!1;let t=this.getCenter(e),i=this.controllerState.pan({pos:t});this.updateViewport(i,{transitionDuration:0},{isDragging:!0,isPanning:!0});let{longitude:o,latitude:r}=i.getViewportProps();return this._panHistory.push({longitude:o,latitude:r,timestamp:Date.now()}),this._panHistory.length>5&&this._panHistory.shift(),!0}_onPanMoveEnd(e){let{inertia:t}=this;if(this.dragPan&&t&&this._panHistory.length>=2){let e=this._panHistory[0],i=this._panHistory[this._panHistory.length-1],o=i.timestamp-e.timestamp;if(o>0){let r=this.controllerState.getViewportProps(),n=this.controllerState.getState(),s=sJ.angularDistance(e,i)/o;if(s>1e-6){let a,l,c,u=s*t/2;if(n.startPanLockBearing){let n=i.longitude-e.longitude;n>180?n-=360:n<-180&&(n+=360);let s=i.latitude-e.latitude,u=n/o;l=r.longitude+u*t/2,c=(0,sm.O)(r.latitude+s/o*t/2,-90,90),a=new s0({targetLongitude:l})}else{let t=sJ.greatCircleAxis(e,i),o=sJ.cameraFrame(r.longitude,r.latitude,r.bearing||0),n=sJ.rotateFrame({...o,axisHorizontal:t},u,0);l=n.longitude,c=(0,sm.O)(n.latitude,-90,90),a=new s0({axis:t,totalAngle:u})}let d=this.controllerState.panEnd();return this.updateViewport(d,{transitionInterpolator:a,transitionDuration:t,transitionEasing:sQ,longitude:l,latitude:c},{isDragging:!1,isPanning:!0}),this._panHistory=[],!0}}}this._panHistory=[];let i=this.controllerState.panEnd();return this.updateViewport(i,null,{isDragging:!1,isPanning:!1}),!0}}let s8={cullMode:"back"};class s9 extends si.f{constructor(e={}){super({...e,parameters:{...s8,...e.parameters}})}getViewportType(e){return e.zoom>12?sg.f:sf}get ControllerType(){return s5}}function s7(e){return e.getCenterElevation?e.getCenterElevation():e.getCameraTargetElevation?.()}function ae(e){let t="mercator";try{t=e.getProjection?.()?.type||"mercator"}catch{}if("globe"===t)return"globe";if("mercator"!==t)throw Error(`Unsupported MapLibre projection: ${String(t)}`);return"mercator"}function at(e){return!!e&&"object"==typeof e&&Number.isFinite(e.nearZ)&&Number.isFinite(e.farZ)}function ai(e){return e.props.beforeId?`deck-maplibre-layer-group-before:${e.props.beforeId}`:"deck-maplibre-layer-group-last"}s9.displayName="GlobeView";let ao="maplibre",ar=new WeakMap;function an(e,t){return t?{depthWriteEnabled:!0,depthCompare:"less-equal",depthBias:0,blend:!0,blendColorSrcFactor:"src-alpha",blendColorDstFactor:"one-minus-src-alpha",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one-minus-src-alpha",blendColorOperation:"add",blendAlphaOperation:"add"}:{}}function as(e){return"globe"===ae(e)?new s9({id:ao}):new st.f({id:ao})}function aa(e){let{lng:t,lat:i}=e.getCenter(),o=e.getPadding(),r={longitude:(t+540)%360-180,latitude:i,zoom:e.getZoom(),bearing:e.getBearing(),pitch:e.getPitch(),padding:{top:o.top??0,bottom:o.bottom??0,left:o.left??0,right:o.right??0},repeat:e.getRenderWorldCopies()},n=s7(e);return"number"==typeof n&&Number.isFinite(n)&&(r.position=[0,0,n]),r}function al(e){return ar.get(e)?.deck}function ac(e){let t=ar.get(e);t&&(ad(e,t),e.off("render",t.renderListener),t.deck.finalize(),ar.delete(e))}function au(e,t){t.watchingMove||(t.watchingMove=!0,e.on("move",t.moveListener))}function ad(e,t){t.watchingMove&&(t.watchingMove=!1,e.off("move",t.moveListener))}function af(e,t,i){let o=aa(t),r=e.getView(ao)||as(t);if(i){r.props.nearZMultiplier=.2;let e=t.getCanvas().clientHeight;e>0&&Number.isFinite(i.nearZ)&&Number.isFinite(i.farZ)&&(o.nearZ=i.nearZ/e,o.farZ=i.farZ/e)}return r.makeViewport({width:e.width,height:e.height,viewState:o})}function ap(e,t){e.setProps({viewState:aa(t)}),e.needsRedraw({clearRedrawFlags:!0})}var se=ny;class ah{constructor(e){this.type="custom",this.map=null,(0,se.f)(e.id,"id is required"),this.id=e.id,this.renderingMode=e.renderingMode||"3d",this.beforeId=e.beforeId}onAdd(e){this.map=e}onRemove(){this.map=null}render(e,t,i){if(!this.map)return;let o=al(this.map);o&&function(e,t,i,o){if(!e.isInitialized)return;let{currentViewport:r}=e.userData,n=!1;r||(r=af(e,t,o),e.userData.currentViewport=r,n=!0),r&&e._drawLayers("maplibre-repaint",{viewports:[r],layerFilter:t=>(!e.props.layerFilter||!!e.props.layerFilter(t))&&t.layer.props.beforeId===i.beforeId,clearStack:n,clearCanvas:!1})}(o,this.map,this,function(e,t){if(at(e))return e;if(at(t))return t;throw Error("MapLibreOverlay interleaved rendering requires MapLibre GL JS 4.5.1 or later")}(t,i))}}let ag=new WeakMap;function am(e,t,i){if(!e||!e.isStyleLoaded())return;let o=ag.get(e);o||(o=new Map,ag.set(e,o));let r=oa(i,Boolean),n=new Set(r.map(ai));if(t!==i)for(let i of new Set(oa(t,Boolean).map(ai)))!n.has(i)&&o.has(i)&&(e.getLayer(i)&&e.removeLayer(i),o.delete(i));for(let t of r){let i=ai(t);if(o.has(i)){e.getLayer(i)||e.addLayer(o.get(i),t.props.beforeId);continue}if(e.getLayer(i))throw Error(`MapLibre style already contains a non-deck layer with id ${i}`);let r=new ah({id:i,beforeId:t.props.beforeId});o.set(i,r),e.addLayer(r,t.props.beforeId)}for(let t of n){let i=o.get(t),r=e.getLayersOrder(),n=i.beforeId?r.indexOf(i.beforeId):r.length;n<0||r.indexOf(t)!==n-1&&e.moveLayer(t,i.beforeId)}}class av{constructor(e){this._handleStyleChange=()=>{am(this._map,this._props.layers,this._props.layers),this._map&&ae(this._map)&&this._deck?.setProps({views:this._getViews(this._map)})},this._updateContainerSize=()=>{if(this._map&&this._container){let{clientWidth:e,clientHeight:t}=this._map.getContainer();Object.assign(this._container.style,{width:`${e}px`,height:`${t}px`})}},this._updateViewState=()=>{let e=this._deck,t=this._map;e&&t&&(e.setProps({views:this._getViews(t),viewState:aa(t)}),e.isInitialized&&e.redraw())},this._handleMouseEvent=e=>{let t=this._deck;if(!t||!t.isInitialized)return;let i={type:e.type,offsetCenter:e.point||{x:0,y:0},srcEvent:e},o=this._lastMouseDownPoint;switch(!e.point&&o&&e.originalEvent instanceof MouseEvent&&(i.deltaX=e.originalEvent.clientX-o.clientX,i.deltaY=e.originalEvent.clientY-o.clientY,i.offsetCenter={x:o.x+i.deltaX,y:o.y+i.deltaY}),i.type){case"mousedown":if(t._onPointerDown(i),!(e.originalEvent instanceof MouseEvent))return;this._lastMouseDownPoint={...i.offsetCenter,clientX:e.originalEvent.clientX,clientY:e.originalEvent.clientY};break;case"dragstart":i.type="panstart",t._onEvent(i);break;case"drag":i.type="panmove",t._onEvent(i);break;case"dragend":i.type="panend",t._onEvent(i);break;case"click":i.tapCount=1,t._onEvent(i);break;case"dblclick":i.type="click",i.tapCount=2,t._onEvent(i);break;case"mousemove":i.type="pointermove",t._onPointerMove(i);break;case"mouseout":i.type="pointerleave",t._onPointerMove(i);break;default:return}};let{interleaved:t=!1}=e;this._interleaved=t,this._props=this._filterProps(e)}_filterProps(e){let{interleaved:t,useDevicePixels:i,device:o,...r}=e;return this._interleaved||(void 0!==i&&Object.assign(r,{useDevicePixels:i}),void 0!==o&&Object.assign(r,{device:o})),r}setProps(e){this._interleaved&&e.layers&&am(this._map,this._props.layers,e.layers),Object.assign(this._props,this._filterProps(e)),this._deck&&this._map&&this._deck.setProps({...this._props,views:this._getViews(this._map),parameters:{...an(this._map,this._interleaved),...this._props.parameters}})}onAdd(e){this._map=e;try{return this._interleaved?this._onAddInterleaved(e):this._onAddOverlaid(e)}catch(t){throw this._deck&&(this._interleaved?this._onRemoveInterleaved(e):this._onRemoveOverlaid(e)),this._deck=void 0,this._map=void 0,this._container=void 0,t}}onRemove(e){let t=this._map;t&&(this._interleaved?this._onRemoveInterleaved(t):this._onRemoveOverlaid(t)),this._deck=void 0,this._map=void 0,this._container=void 0}getDefaultPosition(){return"top-left"}pickObject(e){return(0,se.f)(this._deck),this._deck.pickObject(e)}pickMultipleObjects(e){return(0,se.f)(this._deck),this._deck.pickMultipleObjects(e)}pickObjects(e){return(0,se.f)(this._deck),this._deck.pickObjects(e)}finalize(){this._map?.removeControl(this)}getCanvas(){return this._map?this._interleaved?this._map.getCanvas():this._deck.getCanvas():null}_onAddOverlaid(e){let t=document.createElement("div");return Object.assign(t.style,{position:"absolute",left:0,top:0,textAlign:"initial",pointerEvents:"none"}),this._container=t,this._deck=new n7({...this._props,parent:t,deviceProps:{...this._props.deviceProps,createCanvasContext:{..."object"==typeof this._props.deviceProps?.createCanvasContext?this._props.deviceProps.createCanvasContext:void 0,pixelSizeSource:"css-dpr"}},parameters:{...an(e,!1),...this._props.parameters},views:this._getViews(e),viewState:aa(e)}),e.on("resize",this._updateContainerSize),e.on("render",this._updateViewState),e.on("mousedown",this._handleMouseEvent),e.on("dragstart",this._handleMouseEvent),e.on("drag",this._handleMouseEvent),e.on("dragend",this._handleMouseEvent),e.on("mousemove",this._handleMouseEvent),e.on("mouseout",this._handleMouseEvent),e.on("click",this._handleMouseEvent),e.on("dblclick",this._handleMouseEvent),this._updateContainerSize(),t}_onAddInterleaved(e){return this._deck=function(e,t){if(ar.has(e))throw Error("MapLibreOverlay supports one interleaved overlay per map");let i=e.getCanvas().getContext("webgl2");if(!i)throw Error("MapLibreOverlay interleaved rendering requires WebGL2.");let{device:o,...r}=t,n=new n7({...r,gl:i});try{var s=e,a=n;if(ar.get(s))throw Error("MapLibreOverlay supports one interleaved overlay per map");let t=a.props._customRender,i=a.props.onLoad,o={deck:a,watchingMove:!1,moveListener:()=>{a.isInitialized?ap(a,s):ad(s,o)},renderListener:()=>{var e,t;let i,o;a.isInitialized&&(e=a,i=s7(t=s),o=e.props.viewState,Number.isFinite(i)&&o?.position?.[2]!==i&&ap(e,t),function(e,t){let i=oa(e.props.layers,Boolean).some(e=>e&&!t.getLayer(ai(e))),o=e.getViewports(),r=o.findIndex(e=>e.id===ao),n=o.length>1||r<0;if(i||n){if(r>=0){o=o.slice();let i=af(e,t);i?o[r]=i:o.splice(r,1)}e._drawLayers("maplibre-repaint",{viewports:o,layerFilter:i=>(!e.props.layerFilter||e.props.layerFilter(i))&&(i.viewport.id!==ao||!t.getLayer(ai(i.layer))),clearCanvas:!1})}else{let t=e.device,i=t?.gl;e.props.onBeforeRender?.({device:t,gl:i}),e.props.onAfterRender?.({device:t,gl:i})}e.userData.currentViewport=null}(a,s))}};ar.set(s,o);let r={...a.props,_customRender:()=>{s.triggerRepaint(),t?.("")}};return r.views||(r.views=as(s)),Object.assign(r,{width:null,height:null,touchAction:"unset",viewState:aa(s)}),a.isInitialized?au(s,o):r.onLoad=()=>{ar.get(s)===o&&(au(s,o),ap(a,s)),i?.()},a.setProps(r),s.on("render",o.renderListener),a}catch(t){throw al(e)===n?ac(e):n.finalize(),t}}(e,{...this._props,views:this._getViews(e),parameters:{...an(e,!0),...this._props.parameters}}),e.on("styledata",this._handleStyleChange),am(e,[],this._props.layers),document.createElement("div")}_onRemoveOverlaid(e){e.off("resize",this._updateContainerSize),e.off("render",this._updateViewState),e.off("mousedown",this._handleMouseEvent),e.off("dragstart",this._handleMouseEvent),e.off("drag",this._handleMouseEvent),e.off("dragend",this._handleMouseEvent),e.off("mousemove",this._handleMouseEvent),e.off("mouseout",this._handleMouseEvent),e.off("click",this._handleMouseEvent),e.off("dblclick",this._handleMouseEvent),this._deck?.finalize(),this._container?.remove()}_onRemoveInterleaved(e){e.off("styledata",this._handleStyleChange);try{am(e,this._props.layers,[])}finally{ac(e)}}_getViews(e){if(!this._props.views)return as(e);let t=Array.isArray(this._props.views)?this._props.views:[this._props.views];return t.some(e=>e.id===ao)?this._props.views:[as(e),...t]}}let a_={parameters:{depthCompare:"less-equal"}},ay=new Set,ax={requestAnimationFrame:e=>requestAnimationFrame(e),cancelAnimationFrame:e=>cancelAnimationFrame(e)};function ab(e){let{current:t}=(0,eI.Z)(),i=t?.getMap(),o=(0,b.useRef)(void 0);try{var r;let t,n,s={...a_,...e},a=(r=()=>new av(s),t=(0,b.useContext)(v.c),n=(0,b.useMemo)(()=>r(),[]),(0,b.useEffect)(()=>{let{map:e}=t;return e.hasControl(n)||e.addControl(n,void 0),()=>{e.hasControl(n)&&e.removeControl(n)}},[]),n);if((0,b.useEffect)(()=>{let e,t,r,n,s,l,c,u,d=a._deck,f=d?.animationLoop;if(!d||!f||!i)return;let{provider:p,wake:h,hasWork:g,hasPickable:m}=(e=null,t=null,r=1,n=()=>{let{layerManager:e}=d;return!d.isInitialized||!e||!!d.needsRedraw({clearRedrawFlags:!1})||!!e.needsUpdate()||e.getLayers().some(e=>!e.isLoaded)},s=i=>{t=null,r>0&&r--;let o=e;e=null,o?.(i)},l=()=>{null===t&&(t=requestAnimationFrame(s))},c=null,u=!1,{provider:{requestAnimationFrame:t=>(e=t,(r>0||n())&&l(),1),cancelAnimationFrame:()=>{null!==t&&cancelAnimationFrame(t),t=null,e=null}},wake:t=>{r=Math.max(r,t),e&&l()},hasWork:n,hasPickable:()=>{let e=d.layerManager?.getLayers();return!!e&&(e!==c&&(c=e,u=e.some(e=>!!e.props.pickable)),u)}});f.setProps({animationFrameProvider:p}),o.current=h,ay.add(h);let v=()=>{g()&&h(1)},_=()=>{m()&&h(2)};return i.on("render",v),i.on("mousemove",_),i.on("mouseout",_),()=>{i.off("render",v),i.off("mousemove",_),i.off("mouseout",_),ay.delete(h),o.current=void 0,d.animationLoop?.setProps({animationFrameProvider:ax})}},[a,i]),a)try{a.setProps(e),o.current?.(1)}catch(e){console.warn("DeckGLOverlay setProps failed (map may be unloaded):",e)}return null}catch(e){return console.warn("Error in DeckGLOverlay:",e),null}}var aw=e.i(759270),aP=e.i(39345),aC=e.i(493479);let aS=aP.f.getDataType.bind(aP.f);function aL(e,t,i){if(t.size>4)return null;let o="webgpu"===i&&"uint8"===t.type?"unorm8":t.type,r=t.size,n=!!("webgpu"!==i&&3===r&&o&&["uint8","sint8","unorm8","snorm8","uint16","sint16","unorm16","snorm16"].includes(o));return{attribute:e,format:r>1?`${o}x${r}${n?"-webgl":""}`:t.type,byteOffset:t.offset||0}}function aM(e){return e.stride||e.size*e.bytesPerElement}function aE(e,t){t.offset&&iJ.f.removed("shaderAttribute.offset","vertexOffset, elementOffset")();let i=aM(e),o=(void 0!==t.vertexOffset?t.vertexOffset:e.vertexOffset||0)*i+(t.elementOffset||0)*e.bytesPerElement+(e.offset||0);return{...t,offset:o,stride:i}}class aA{constructor(e,t,i){let o;this._buffer=null,this.device=e,this.id=t.id||"",this.size=t.size||1;let r=t.logicalType||t.type,n="float64"===r,{defaultValue:s}=t;s=Number.isFinite(s)?[s]:s||Array(this.size).fill(0),o=n?"float32":!r&&t.isIndexed?"uint32":r||"float32";let a=function(e){switch(e){case"float64":return Float64Array;case"uint8":case"unorm8":return Uint8ClampedArray;default:return(0,aC.G)(e)}}(r||o);this.doublePrecision=n,n&&!1===t.fp64&&(a=Float32Array),this.value=null,this.settings={...t,defaultType:a,defaultValue:s,logicalType:r,type:o,normalized:o.includes("norm"),size:this.size,bytesPerElement:a.BYTES_PER_ELEMENT},this.state={...i,externalBuffer:null,bufferAccessor:this.settings,allocatedValue:null,numInstances:0,bounds:null,constant:!1}}get isConstant(){return this.state.constant}get buffer(){return this._buffer}get byteOffset(){let e=this.getAccessor();return e.vertexOffset?e.vertexOffset*aM(e):0}get numInstances(){return this.state.numInstances}set numInstances(e){this.state.numInstances=e}get isDoublePrecisionBuffer(){return this._shouldSplitDoublePrecisionValue(this.value)}delete(){this._buffer&&(this._buffer.delete(),this._buffer=null),nb.f.release(this.state.allocatedValue),this.state.allocatedValue=null}getBuffer(){return this.state.constant&&"webgpu"!==this.device.type?null:this.state.externalBuffer||this._buffer}getValue(e=this.id,t=null){let i={};if(this.state.constant){let o=this.value;if("webgpu"===this.device.type&&this._buffer)i[e]=this._buffer;else if(t){let r=aE(this.getAccessor(),t),n=r.offset/o.BYTES_PER_ELEMENT,s=r.size||this.size;i[e]=o.subarray(n,n+s)}else i[e]=o}else i[e]=this.getBuffer();return this.doublePrecision&&(this.isDoublePrecisionBuffer?i[`${e}64Low`]=i[e]:i[`${e}64Low`]=new Float32Array(this.size)),i}_getBufferLayout(e=this.id,t=null){let i=this.getAccessor(),o=[],r={name:this.id,byteStride:"webgpu"===this.device.type&&this.state.constant?0:aM(i)};if(this.doublePrecision){let r,n={high:r=aE(i,t||{}),low:{...r,offset:r.offset+4*i.size}};o.push(aL(e,{...i,...n.high},this.device.type),aL(`${e}64Low`,{...i,...n.low},this.device.type))}else if(t){let r=aE(i,t);o.push(aL(e,{...i,...r},this.device.type))}else o.push(aL(e,i,this.device.type));return r.attributes=o.filter(Boolean),r}setAccessor(e){this.state.bufferAccessor=e}getAccessor(){return this.state.bufferAccessor}getBounds(){if(this.state.bounds)return this.state.bounds;let e=null;if(this.state.constant&&this.value){let t=Array.from(this.value);e=[t,t]}else{let{value:t,numInstances:i,size:o}=this,r=i*o;if(t&&r&&t.length>=r){let i=Array(o).fill(1/0),n=Array(o).fill(-1/0);for(let e=0;e<r;)for(let r=0;r<o;r++){let o=t[e++];o<i[r]&&(i[r]=o),o>n[r]&&(n[r]=o)}e=[i,n]}}return this.state.bounds=e,e}setData(e){let t,{state:i}=this;t=ArrayBuffer.isView(e)?{value:e}:e instanceof no.f?{buffer:e}:e;let o={...this.settings,...t};if(ArrayBuffer.isView(t.value)){if(!t.type)if(this.doublePrecision&&t.value instanceof Float64Array)o.type="float32";else{let e=aS(t.value);o.type=o.normalized?e.replace("int","norm"):e}o.bytesPerElement=t.value.BYTES_PER_ELEMENT,o.stride=aM(o)}if(i.bounds=null,t.constant){let e=t.value;if(e=this._normalizeValue(e,[],0),this.settings.normalized&&(e=this.normalizeConstant(e)),!(!i.constant||!this._areValuesEqual(e,this.value)))return!1;i.externalBuffer=null,i.constant=!0,this.value=ArrayBuffer.isView(e)?e:new Float32Array(e)}else if(t.buffer)i.externalBuffer=t.buffer,i.constant=!1,this.value=t.value||null;else if(t.value){this._checkExternalBuffer(t);let e=t.value,r=e;i.externalBuffer=null,i.constant=!1,this.value=e,this._shouldSplitDoublePrecisionValue(r)&&(r=(0,sc.q)(r,o),e instanceof Float32Array&&(o.stride=2*o.size*Float32Array.BYTES_PER_ELEMENT));let{buffer:n}=this,s=aM(o),a=(o.vertexOffset||0)*s;if(this.settings.isIndexed){let e=this.settings.defaultType;r.constructor!==e&&(r=new e(r))}let l=r.byteLength+a+2*s;(!n||n.byteLength<l)&&(n=this._createBuffer(l)),n.write(r,a)}return this.setAccessor(o),!0}updateSubBuffer(e={}){this.state.bounds=null;let t=this.value,{startOffset:i=0,endOffset:o}=e,r=this._shouldSplitDoublePrecisionValue(t);this.buffer.write(r?(0,sc.q)(t,{size:this.size,startIndex:i,endIndex:o}):t.subarray(i,o),i*(r?8:t.BYTES_PER_ELEMENT)+this.byteOffset)}allocate(e,t=!1){let{state:i}=this,o=i.allocatedValue,r=nb.f.allocate(o,e+1,{size:this.size,type:this.settings.defaultType,copy:t});this.value=r;let n=this._shouldSplitDoublePrecisionValue(r),s=n&&r instanceof Float32Array?{...this.settings,stride:2*this.size*Float32Array.BYTES_PER_ELEMENT}:this.settings;this.setAccessor(s);let{byteOffset:a}=this,{buffer:l}=this,c=r.byteLength*(n&&r instanceof Float32Array?2:1);return(!l||l.byteLength<c+a)&&(l=this._createBuffer(c+a),t&&o&&l.write(this._shouldSplitDoublePrecisionValue(o)?(0,sc.q)(o,this):o,a)),i.allocatedValue=r,i.constant=!1,i.externalBuffer=null,!0}_shouldSplitDoublePrecisionValue(e){return!!(this.doublePrecision&&(e instanceof Float64Array||"webgpu"===this.device.type&&e instanceof Float32Array))}_checkExternalBuffer(e){let{value:t}=e;if(!ArrayBuffer.isView(t))throw Error(`Attribute ${this.id} value is not TypedArray`);let i=this.settings.defaultType,o=!1;if(this.doublePrecision&&(o=t.BYTES_PER_ELEMENT<4),o)throw Error(`Attribute ${this.id} does not support ${t.constructor.name}`);t instanceof i||!this.settings.normalized||"normalized"in e||iJ.f.warn(`Attribute ${this.id} is normalized`)()}normalizeConstant(e){switch(this.settings.type){case"snorm8":return new Float32Array(e).map(e=>(e+128)/255*2-1);case"snorm16":return new Float32Array(e).map(e=>(e+32768)/65535*2-1);case"unorm8":return new Float32Array(e).map(e=>e/255);case"unorm16":return new Float32Array(e).map(e=>e/65535);default:return e}}_normalizeValue(e,t,i){let{defaultValue:o,size:r}=this.settings;if(Number.isFinite(e))return t[i]=e,t;if(!e){let e=r;for(;--e>=0;)t[i+e]=o[e];return t}switch(r){case 4:t[i+3]=Number.isFinite(e[3])?e[3]:o[3];case 3:t[i+2]=Number.isFinite(e[2])?e[2]:o[2];case 2:t[i+1]=Number.isFinite(e[1])?e[1]:o[1];case 1:t[i+0]=Number.isFinite(e[0])?e[0]:o[0];break;default:let n=r;for(;--n>=0;)t[i+n]=Number.isFinite(e[n])?e[n]:o[n]}return t}_areValuesEqual(e,t){if(!e||!t)return!1;let{size:i}=this;for(let o=0;o<i;o++)if(e[o]!==t[o])return!1;return!0}_createBuffer(e){this._buffer&&this._buffer.destroy();let{isIndexed:t,type:i}=this.settings,o="webgpu"!==this.device.type||t?(t?no.f.INDEX:no.f.VERTEX)|no.f.COPY_DST:no.f.VERTEX|no.f.STORAGE|no.f.COPY_DST|no.f.COPY_SRC;return this._buffer=this.device.createBuffer({...this._buffer?.props,id:this.id,usage:o,indexType:t?i:void 0,byteLength:e}),this._buffer}}let aI=[],aT=[];function aR(e,t=0,i=1/0){let o=aI,r={index:-1,data:e,target:[]};return e?"function"==typeof e[Symbol.iterator]?o=e:e.length>0&&(aT.length=e.length,o=aT):o=aI,(t>0||Number.isFinite(i))&&(o=(Array.isArray(o)?o:Array.from(o)).slice(t,i),r.index=t-1),{iterable:o,objectInfo:r}}function aO(e){return e&&e[Symbol.asyncIterator]}function ak(e,t){let{size:i,stride:o,offset:r,startIndices:n,nested:s}=t,a=e.BYTES_PER_ELEMENT,l=o?o/a:i,c=r?r/a:0,u=Math.floor((e.length-c)/l);return(t,{index:o,target:r})=>{let a;if(!n){let t=o*l+c;for(let o=0;o<i;o++)r[o]=e[t+o];return r}let d=n[o],f=n[o+1]||u;if(s){a=Array(f-d);for(let t=d;t<f;t++){let o=t*l+c;r=Array(i);for(let t=0;t<i;t++)r[t]=e[o+t];a[t-d]=r}}else if(l===i)a=e.subarray(d*i+c,f*i+c);else{a=new e.constructor((f-d)*i);let t=0;for(let o=d;o<f;o++){let r=o*l+c;for(let o=0;o<i;o++)a[t++]=e[r+o]}}return a}}let az=[],aj=[[0,1/0]],aB={interpolation:{duration:0,easing:e=>e},spring:{stiffness:.05,damping:.5}};function aD(e,t){if(!e)return null;Number.isFinite(e)&&(e={type:"interpolation",duration:e});let i=e.type||"interpolation";return{...aB[i],...t,...e,type:i}}class aF extends aA{constructor(e,t){super(e,t,{startIndices:null,constantValue:null,lastExternalBuffer:null,binaryValue:null,binaryAccessor:null,needsUpdate:!0,needsRedraw:!1,layoutChanged:!1,updateRanges:aj}),this.constant=!1,this.settings.update=t.update||(t.accessor?this._autoUpdater:void 0),Object.seal(this.settings),Object.seal(this.state),this._validateAttributeUpdaters()}get startIndices(){return this.state.startIndices}set startIndices(e){this.state.startIndices=e}needsUpdate(){return this.state.needsUpdate}needsRedraw({clearChangedFlags:e=!1}={}){let t=this.state.needsRedraw;return this.state.needsRedraw=t&&!e,t}layoutChanged(){return this.state.layoutChanged}setAccessor(e){var t,i;(t=this.state).layoutChanged||(i=this.getAccessor(),t.layoutChanged=e.type!==i.type||e.size!==i.size||aM(e)!==aM(i)||(e.offset||0)!==(i.offset||0)),super.setAccessor(e)}getUpdateTriggers(){let{accessor:e}=this.settings;return[this.id].concat("function"!=typeof e&&e||[])}supportsTransition(){return!!this.settings.transition}getTransitionSetting(e){if(!e||!this.supportsTransition())return null;let{accessor:t}=this.settings,i=this.settings.transition;return aD(Array.isArray(t)?e[t.find(t=>e[t])]:e[t],i)}setNeedsUpdate(e=this.id,t){if(this.state.needsUpdate=this.state.needsUpdate||e,this.setNeedsRedraw(e),t){let{startRow:e=0,endRow:i=1/0}=t;this.state.updateRanges=function(e,t){if(e===aj||(t[0]<0&&(t[0]=0),t[0]>=t[1]))return e;let i=[],o=e.length,r=0;for(let n=0;n<o;n++){let o=e[n];o[1]<t[0]?(i.push(o),r=n+1):o[0]>t[1]?i.push(o):t=[Math.min(o[0],t[0]),Math.max(o[1],t[1])]}return i.splice(r,0,t),i}(this.state.updateRanges,[e,i])}else this.state.updateRanges=aj}clearNeedsUpdate(){this.state.needsUpdate=!1,this.state.updateRanges=az}setNeedsRedraw(e=this.id){this.state.needsRedraw=this.state.needsRedraw||e}allocate(e){let{state:t,settings:i}=this;if(i.noAlloc)return!1;if(i.update){let i=this.isConstant;return super.allocate(e,t.updateRanges!==aj),t.layoutChanged||(t.layoutChanged=i&&"webgpu"===this.device.type),!0}return!1}updateBuffer({numInstances:e,data:t,props:i,context:o}){if(!this.needsUpdate())return!1;let{state:{updateRanges:r},settings:{update:n,noAlloc:s}}=this,a=!0;if(n){for(let[s,a]of r)n.call(o,this,{data:t,startRow:s,endRow:a,props:i,numInstances:e});if(this.value)if(this.constant||!this.buffer||this.buffer.byteLength<this.value.byteLength+this.byteOffset){if(this.constant){let e=this.value;this.value=null,this.setConstantValue(o,e)}else this.setData({value:this.value,constant:this.constant});this.constant=!1}else for(let[t,i]of r){let o=Number.isFinite(t)?this.getVertexOffset(t):0,r=Number.isFinite(i)?this.getVertexOffset(i):s||!Number.isFinite(e)?this.value.length:e*this.size;super.updateSubBuffer({startOffset:o,endOffset:r})}this._checkAttributeArray()}else a=!1;return this.clearNeedsUpdate(),this.setNeedsRedraw(),a}setConstantValue(e,t){var i;if(void 0===t||"function"==typeof t)return!1;let o=this.isConstant,r=this.settings.transform&&e?this.settings.transform.call(e,t):t,n=this.settings.defaultType;this.state.constantValue=this._normalizeValue(r,new n(this.size),0);let s=this.setData({constant:!0,value:r});if("webgpu"===this.device.type){let e=this.state.constantValue;this.doublePrecision&&(e instanceof Float32Array||e instanceof Float64Array)&&(e=(0,sc.q)(e,{size:this.size}),this.setAccessor({...this.getAccessor(),stride:2*this.size*Float32Array.BYTES_PER_ELEMENT}));let t=this._buffer;(!t||t.byteLength<e.byteLength)&&(t=this._createBuffer(e.byteLength)),t.write(e),(i=this.state).layoutChanged||(i.layoutChanged=!o),this.constant=!1}return s&&this.setNeedsRedraw(),this.clearNeedsUpdate(),!0}getConstantValue(){return this.isConstant?this.state.constantValue:null}setExternalBuffer(e){let{state:t}=this;return e?(this.clearNeedsUpdate(),t.lastExternalBuffer===e||(t.lastExternalBuffer=e,this.setNeedsRedraw(),this.setData(e),!0)):(t.lastExternalBuffer=null,!1)}setBinaryValue(e,t=null){let{state:i,settings:o}=this;if(!e)return i.binaryValue=null,i.binaryAccessor=null,!1;if(o.noAlloc)return!1;if(i.binaryValue===e)return this.clearNeedsUpdate(),!0;if(i.binaryValue=e,this.setNeedsRedraw(),o.transform||t!==this.startIndices){ArrayBuffer.isView(e)&&(e={value:e});let r=e;(0,ny.f)(ArrayBuffer.isView(r.value),`invalid ${o.accessor}`);let n=!!r.size&&r.size!==this.size;return i.binaryAccessor=ak(r.value,{size:r.size||this.size,stride:r.stride,offset:r.offset,startIndices:t,nested:n}),!1}return this.clearNeedsUpdate(),this.setData(e),!0}getVertexOffset(e){let{startIndices:t}=this;return(t?e<t.length?t[e]:this.numInstances:e)*this.size}getValue(){let e=this.settings.shaderAttributes,t=super.getValue();if(!e)return t;for(let i in e)Object.assign(t,super.getValue(i,e[i]));return t}getBufferLayout(e){this.state.layoutChanged=!1;let t=this.settings.shaderAttributes,i=super._getBufferLayout(),{stepMode:o}=this.settings;if("dynamic"===o?i.stepMode=e?e.isInstanced?"instance":"vertex":"instance":i.stepMode=o??"vertex",!t)return i;for(let e in t){let o=super._getBufferLayout(e,t[e]);i.attributes.push(...o.attributes)}return i}_autoUpdater(e,{data:t,startRow:i,endRow:o,props:r,numInstances:n}){let{settings:s,state:a,value:l,size:c,startIndices:u}=e,{accessor:d,transform:f}=s,p=a.binaryAccessor||("function"==typeof d?d:r[d]);(0,ny.f)("function"==typeof p,`accessor "${d}" is not a function`);let h=e.getVertexOffset(i),{iterable:g,objectInfo:m}=aR(t,i,o);for(let t of g){m.index++;let i=p(t,m);if(f&&(i=f.call(this,i)),u){let t=(m.index<u.length-1?u[m.index+1]:n)-u[m.index];if(i&&Array.isArray(i[0])){let t=h;for(let o of i)e._normalizeValue(o,l,t),t+=c}else i&&i.length>c?l.set(i,h):(e._normalizeValue(i,m.target,0),function({target:e,source:t,start:i=0,count:o=1}){let r=t.length,n=o*r,s=0;for(let o=i;s<r;s++)e[o++]=t[s];for(;s<n;)s<n-s?(e.copyWithin(i+s,i,i+s),s*=2):(e.copyWithin(i+s,i,i+n-s),s=n)}({target:l,source:m.target,start:h,count:t}));h+=t*c}else e._normalizeValue(i,l,h),h+=c}}_validateAttributeUpdaters(){let{settings:e}=this;if(!(e.noAlloc||"function"==typeof e.update))throw Error(`Attribute ${this.id} missing update or accessor`)}_checkAttributeArray(){let{value:e}=this,t=Math.min(4,this.size);if(e&&e.length>=t){let i=!0;switch(t){case 4:i=i&&Number.isFinite(e[3]);case 3:i=i&&Number.isFinite(e[2]);case 2:i=i&&Number.isFinite(e[1]);case 1:i=i&&Number.isFinite(e[0]);break;default:i=!1}if(!i)throw Error(`Illegal attribute generated for ${this.id}`)}}}var aN=e.i(256108);function aU({elementWise:e,func:t,inputs:i,output:o,outputBuffer:r}){let n=Array.isArray(i)?i:Object.values(i);for(let e of n)if(!e.value)throw Error(`${e} does not have CPU value`);let s=o.length,a=o.size,l=new o.ValueType(s*a);for(let i=0;i<s;i++){let o=n.map(e=>aV(e,i));if(e)for(let e=0;e<a;e++)l[i*a+e]=t.apply(null,o.map(t=>t[e]));else t.call(null,l.subarray(i*a,i*a+a),...o)}let c=o.ValueType.BYTES_PER_ELEMENT,u=o.offset/c,d=o.stride/c,f=l;if(0!==u||d!==a){f=new o.ValueType(u+o.byteLength/c);for(let e=0;e<s;e++){let t=e*a,i=u+e*d,o=l.subarray(t,t+a);f.set(o,i),r.write(o,i*c)}}else r.write(l);return{success:!0,value:f}}function aV(e,t){let i=e.value,o=e.size,r=e.offset/e.ValueType.BYTES_PER_ELEMENT,n=e.stride/e.ValueType.BYTES_PER_ELEMENT,s=r+(e.isConstant?0:t)*n,a=i.slice(s,s+o);if(!e.normalized)return a;let l=new Float32Array(o);for(let t=0;t<o;t++)l[t]=function(e,t){switch(t){case"uint8":return e/255;case"uint16":return e/65535;case"uint32":return e/0xffffffff;case"sint8":return Math.max(e/127,-1);case"sint16":return Math.max(e/32767,-1);case"sint32":return Math.max(e/0x7fffffff,-1);case"float32":return e;default:throw Error(`Unsupported normalized source type ${t}`)}}(a[t],e.type);return l}let aG=async({inputs:e,output:t,target:i})=>{let{ids:o,sourceValues:r}=e,n=o.value,s=r.value;if(!n)throw Error(`${o} does not have CPU value`);if(!s)throw Error(`${r} does not have CPU value`);let a=new t.ValueType(t.length*t.size),l=Array(t.size).fill(0);for(let e=0;e<t.length;e++){var c,u;let i=Number(aV(o,e)[0]),n=(c=i,u=r.length,Number.isInteger(c)&&c>=0&&c<u)?aV(r,i):l;a.set(n,e*t.size)}return i.write(a),{success:!0,value:a}},aW=async({inputs:e,output:t,target:i})=>{let{segments:o,vertexCount:r}=e,n=o.value;if(!n)throw Error(`${o} does not have CPU value`);var s=n,a=o,l=r;if(a.length<1)throw Error("segmentedMap segments must contain at least one segment start");let c=0;for(let e=0;e<a.length;e++){let t=s[a$(a,e)];if(0===e&&0!==t)throw Error(`segmentedMap segments must start at 0, got ${t}`);if(e>0&&t<c)throw Error(`segmentedMap segments must be non-decreasing, got ${t} after ${c}`);c=t}if(c>l)throw Error(`segmentedMap last segment start must be <= vertexCount, got ${c} > ${l}`);let u=new t.ValueType(t.length*t.size),d=0;for(let e=0;e<r;e++){for(;d+1<o.length&&n[a$(o,d+1)]<=e;)d++;let i=n[a$(o,d)],r=e*t.size;u[r]=d,u[r+1]=e-i}return i.write(u),{success:!0,value:u}};function a$(e,t){return e.offset/e.ValueType.BYTES_PER_ELEMENT+t*(e.stride/e.ValueType.BYTES_PER_ELEMENT)}let aH=async({inputs:e,output:t,target:i})=>{let{condition:o,whenTrue:r,whenFalse:n}=e,s=new t.ValueType(t.length*t.size);for(let e=0;e<t.length;e++){let i=aV(o,e),a=aV(r,e),l=aV(n,e);for(let c=0;c<t.size;c++){let u=aZ(i,o.size,c);s[e*t.size+c]=0!==u?aZ(a,r.size,c):aZ(l,n.size,c)}}return i.write(s),{success:!0,value:s}};function aZ(e,t,i){return i<t?e[i]:1===t?e[0]:0}e.s(["arithmetic",0,({inputs:e,output:t,target:i})=>{for(let t of Object.values(e.namedInputs))if(!t.value)throw Error(`${t} does not have CPU value`);let o=new t.ValueType(t.length*t.size);for(let i=0;i<t.length;i++){let r=Object.fromEntries(Object.entries(e.namedInputs).map(([e,t])=>[e,aV(t,i)]));for(let n=0;n<t.size;n++)o[i*t.size+n]=function e(t,i,o){switch(t.kind){case"input":{let e=i[t.name];if(o<e.length)return e[o];return 1===e.length?e[0]:0}case"literal":if(Array.isArray(t.value))return t.value[o]??0;return t.value;case"call":{!function(e,t){let i=aN.f[e].arity;if(t!==i)throw Error(`Arithmetic op '${e}' expects ${i} args, got ${t}`)}(t.op,t.args.length);let r=t.args.map(t=>e(t,i,o));switch(t.op){case"add":return r[0]+r[1];case"subtract":return r[0]-r[1];case"multiply":return r[0]*r[1];case"divide":return r[0]/r[1];case"pow":return Math.pow(r[0],r[1]);case"sqrt":return Math.sqrt(r[0]);case"abs":return Math.abs(r[0]);case"sin":return Math.sin(r[0]);case"cos":return Math.cos(r[0]);case"tan":return Math.tan(r[0]);case"exp":return Math.exp(r[0]);case"log":return Math.log(r[0]);default:{let e=t.op;throw Error(`Unsupported arithmetic op ${e}`)}}}default:throw Error(`Unsupported expression node ${t.kind}`)}}(e.expression,r,n)}return i.write(o),{success:!0,value:o}},"dot",0,({inputs:e,output:t,target:i})=>{let{x:o,y:r}=e,n=new t.ValueType(t.length);for(let e=0;e<t.length;e++){let t=aV(o,e),i=aV(r,e),s=0;for(let e=0;e<o.size;e++)s+=t[e]*i[e];n[e]=s}return i.write(n),{success:!0,value:n}},"equalAll",0,({inputs:e,output:t,target:i})=>{let{x:o,y:r}=e,n=new t.ValueType(t.length);for(let e=0;e<t.length;e++){let t=aV(o,e),i=aV(r,e),s=1;for(let e=0;e<o.size;e++)if(t[e]!==i[e]){s=0;break}n[e]=s}return i.write(n),{success:!0,value:n}},"extent",0,({inputs:e,output:t,target:i})=>{let{sourceValues:o}=e;if(!o.value)throw Error(`${o} does not have CPU value`);let r=new t.ValueType(t.length*t.size);if(0===o.length)return{success:!1,error:Error(`${o} is empty`)};for(let e=0;e<o.size;e++){let i=aV(o,0)[e],n=e*t.size,s=n+1;r[n]=i,r[s]=i;for(let t=1;t<o.length;t++){let i=aV(o,t)[e];i<r[n]&&(r[n]=i),i>r[s]&&(r[s]=i)}}return i.write(r),{success:!0,value:r}},"fround",0,({inputs:e,output:t,target:i})=>aU({func:(e,t)=>{let i=e.length/2,o=new Float64Array(t.buffer);for(let t=0;t<i;t++){let r=o[t];e[t]=Math.fround(r),e[t+i]=r-e[t]}return e},inputs:e,output:t,outputBuffer:i}),"gather",0,aG,"interleave",0,({inputs:e,output:t,target:i})=>aU({func:(e,...t)=>{let i=0;for(let o of t)e.set(o,i),i+=o.length},inputs:e,output:t,outputBuffer:i}),"length",0,({inputs:e,output:t,target:i})=>{let{x:o}=e,r=new t.ValueType(t.length);for(let e=0;e<t.length;e++){let t=aV(o,e),i=0;for(let e=0;e<o.size;e++)i+=t[e]*t[e];r[e]=Math.sqrt(i)}return i.write(r),{success:!0,value:r}},"segmentedMap",0,aW,"select",0,aH,"sequence",0,({inputs:e,output:t,target:i})=>{let o=new t.ValueType(t.length);for(let i=0;i<t.length;i++)o[i]=e.start+i*e.step;return i.write(o),{success:!0,value:o}},"swizzle",0,({inputs:e,output:t,target:i})=>{let{columns:o}=e;return aU({func:(e,t)=>{for(let i=0;i<o.length;i++)e[i]=t[o[i]]},inputs:{x:e.x},output:t,outputBuffer:i})}],827588);var aq=e.i(827588);let aY=new class{_modules={cpu:aq};add(e,t){let i=this._modules[e];if("function"==typeof t.then){let o=Promise.all([Promise.resolve(i||{}),t]).then(([e,t])=>({...e,...t}));return this._modules[e]=o,o.then(t=>{this._modules[e]=t}).catch(t=>{t0.f.error(`Failed to register ${e} backend: ${t}`)()}),o}if(i&&"function"==typeof i.then){let o=Promise.resolve(i).then(e=>({...e,...t})).then(t=>(this._modules[e]=t,t)).catch(t=>{throw t0.f.error(`Failed to register ${e} backend: ${t}`)(),t});return this._modules[e]=o,o}let o={...i||{},...t};return this._modules[e]=o,Promise.resolve(o)}async get(t,i){let o=this._modules[t];if(!o)if("webgl"===t)o=this.add("webgl",e.A(469316));else if("webgpu"===t)o=this.add("webgpu",e.A(713658));else throw Error(`${t} backend not registered`);let r=(await o)[i];if("function"!=typeof r)throw Error(`${t} backend does not implement ${i}`);return r}getSync(e,t){let i=this._modules[e];if(!i)throw Error(`${e} backend not registered`);if("function"==typeof i.then)throw Error(`${e} backend is not loaded yet`);let o=i[t];if("function"!=typeof o)throw Error(`${e} backend does not implement ${t}`);return o}clear(){this._modules={}}};var aK=e.i(884510),aJ=e.i(852370),aX=e.i(371059);class aQ{gpuDataEvaluators;format;length;id;_gpuVector;_ownsGPUDataEvaluators;_destroyed=!1;static fromGPUVector(e){if(e.bufferLayout)throw Error(`GPUVectorEvaluator.fromGPUVector() does not accept interleaved vector "${e.name}"`);if(0===e.data.length)throw Error(`GPUVectorEvaluator.fromGPUVector() requires GPUData for "${e.name}"`);return new aQ({id:e.name,gpuDataEvaluators:e.data.map(t=>aJ.y.fromGPUData(t,{id:e.name})),gpuVector:e,format:e.format})}static fromGPUDataEvaluators(e,t={}){return new aQ({id:t.id,gpuDataEvaluators:e,format:t.format})}constructor({id:e,gpuDataEvaluators:t,gpuVector:i,format:o}){if(0===t.length)throw Error("GPUVectorEvaluator requires at least one GPUData evaluator");(function(e){let t=e[0];for(let i of e.slice(1))if(i.type!==t.type||i.size!==t.size||i.normalized!==t.normalized||i.format!==t.format)throw Error("GPUVectorEvaluator requires matching GPUData evaluator layouts")})(t),this.id=e,this.gpuDataEvaluators=t,this.format=o??t[0].format,this.length=t.reduce((e,t)=>e+t.length,0),this._gpuVector=i,this._ownsGPUDataEvaluators=!i}get evaluated(){return!!this._gpuVector}get gpuVector(){if(!this._gpuVector)throw Error(`${this} not evaluated`);return this._gpuVector}mapGPUData(e){return aQ.fromGPUDataEvaluators(this.gpuDataEvaluators.map((t,i)=>e(t,i)),{id:this.id})}async evaluate(e,t={}){if(this._destroyed)throw Error(`GPUVectorEvaluator ${this} already destroyed`);if(this._gpuVector)return this._gpuVector;let i=await Promise.all(this.gpuDataEvaluators.map(i=>i.evaluate(e,t))),o=i[0],r=i.map(a0),n=t.format??this.format??o.format;return this._gpuVector=new aX.f({type:"data",name:t.name??this.id??"vector",format:n,data:r,stride:o.stride,byteStride:o.byteStride,rowByteLength:o.rowByteLength,bufferLayout:o.bufferLayout}),this._gpuVector}evaluateSync(e,t={}){if(this._destroyed)throw Error(`GPUVectorEvaluator ${this} already destroyed`);if(this._gpuVector)return this._gpuVector;let i=this.gpuDataEvaluators.map(i=>i.evaluateSync(e,t)),o=i[0],r=i.map(a0),n=t.format??this.format??o.format;return this._gpuVector=new aX.f({type:"data",name:t.name??this.id??"vector",format:n,data:r,stride:o.stride,byteStride:o.byteStride,rowByteLength:o.rowByteLength,bufferLayout:o.bufferLayout}),this._gpuVector}destroy(){if(this._ownsGPUDataEvaluators)for(let e of this.gpuDataEvaluators)e.destroy();this._gpuVector=void 0,this._destroyed=!0}toString(){return this.id??this.constructor.name}}function a0(e){let[t,...i]=e.data;if(!t||i.length>0)throw Error(`GPUVectorEvaluator requires one GPUData chunk for "${e.name}"`);return t}function a2(e){return e instanceof aJ.y?[e.buffer]:e.gpuVector.data.map(e=>e.buffer instanceof aK.q?e.buffer.buffer:e.buffer)}class a3{inputs;dependencies;constructor(e){this.inputs=e,this.dependencies=Array.from(e instanceof Array?e:Object.values(e)).filter(e=>e instanceof aJ.y)}async execute(e,t){return await this._resolveDependencies(e),await this._executeWithHandler(await aY.get(this._getHandlerRegistry(e),this.name),t)}executeSync(e,t){var i;this._resolveDependenciesSync(e);let o=this._executeWithHandler(aY.getSync(this._getHandlerRegistry(e),this.name),t);if(i=o,"function"==typeof i?.then)throw Error(`${this.name} returned a Promise in executeSync()`);return o}shouldExecuteOnCPU(){return this.output.length<=1&&Array.from(this.dependencies).every(e=>!!e.value)}_getHandlerRegistry(e){return this.shouldExecuteOnCPU()?"cpu":e.type}async _resolveDependencies(e){for(let t of this.dependencies)await t.evaluate(e);if("cpu"===this._getHandlerRegistry(e)||"null"===e.type)for(let e of this.dependencies)await e.ensureCPUValue()}_resolveDependenciesSync(e){for(let t of this.dependencies)t.evaluateSync(e);if("cpu"===this._getHandlerRegistry(e)||"null"===e.type)for(let e of this.dependencies)e.ensureCPUValueSync()}_executeWithHandler(e,t){return e({device:t.device,inputs:this.inputs,output:this.output,target:t})}}class a1 extends a3{name="interleave";output;constructor(e){super(e);let{isConstant:t,type:i,length:o}=function(...e){let t=function(e){let t=0,i=0;for(let o of e){if("f"===o[0])return"float32";let e=o.endsWith("8")?8:o.endsWith("6")?16:32;"u"===o[0]?t=Math.max(t,e):i=Math.max(i,e)}return t&&!i?`uint${t}`:i&&t<32?`sint${Math.max(i,2*t)}`:"float32"}(e.map(e=>e.type));return"f"!==t[0]&&e.some(e=>e.normalized)&&(t="float32"),{isConstant:e.every(e=>e.isConstant),type:t,size:e.reduce((e,t)=>Math.max(e,t.size),0),length:e.reduce((e,t)=>Math.max(e,t.length),0)}}(...e);this.output=new aJ.y({isConstant:t,type:i,size:e.reduce((e,t)=>e+t.size,0),length:o,source:this})}toString(){return`_${this.inputs.join("_")}_`}}var a4=e.i(945121);class a6{constructor(e,{id:t,isTransitionAttribute:i}){this.packedBuffers={},this.device=e,this.id=t,this.isTransitionAttribute=i,"webgpu"===this.device.type&&aY.add("webgpu",{interleave:a4.f})}hasGroups(e){return"webgpu"===this.device.type&&Object.values(e).some(e=>!!e.settings.bufferGroup)}finalize(){for(let e of Object.values(this.packedBuffers))e.packed.destroy();this.packedBuffers={}}getBufferLayouts(e,t){let i=this._getPackedGroups(e,t,{requireValues:!1,excludeAttributes:{}});return this._getBufferLayouts(e,i,t)}getBindings(e,t,i,o){let r=this._getPackedGroups(e,i,{requireValues:!0,excludeAttributes:o}),n={},s=new Set;for(let e of r.values()){let i=!this.packedBuffers[e.id]||e.attributes.some(e=>!!t[e.id]);for(let t of(n[e.id]=this._getPackedBuffer(e,i),e.attributes))s.add(t.id)}return{bufferLayouts:this._getBufferLayouts(e,r,i).filter(t=>!o[t.name]&&!e[t.name]?.settings.isIndexed),buffers:n,groupedAttributeIds:s}}_getPackedGroups(e,t,{requireValues:i,excludeAttributes:o}){let r=new Map;for(let t of Object.values(e)){let e=t.settings.bufferGroup;if(!e)continue;let i=r.get(e)||[];i.push(t),r.set(e,i)}let n=new Map;for(let[e,s]of r){let r=this._getPackedGroup(e,s,t,i,o);r&&n.set(e,r)}return n}_getPackedGroup(e,t,i,o,r){if(t.length<2)return null;let n=t.map(e=>e.getBufferLayout(i)),s=n[0].stepMode,a=Math.max(1,t[0].numInstances),l=o&&t.every(e=>e.isConstant);for(let e=0;e<t.length;e++){let i=t[e],l=i.getAccessor(),c=l.size*l.bytesPerElement;if(r[i.id]||i.settings.isIndexed||i.settings.noAlloc||i.doublePrecision||this.isTransitionAttribute(i.id)||n[e].stepMode!==s||i.numInstances!==t[0].numInstances||0!==(l.offset||0)||0!==(l.vertexOffset||0)||aM(l)!==c||o&&(i.isConstant?!i.getConstantValue()||i.getConstantValue().byteLength<c:!ArrayBuffer.isView(i.value)||i.value.byteLength<a*c))return null}let c={},u=[],d=0;for(let e=0;e<t.length;e++){let i=t[e];for(let t of(d=a5(d),c[i.id]=d,n[e].attributes||[]))u.push({...t,byteOffset:d+(t.byteOffset||0)});d+=aM(i.getAccessor())}return{id:e,attributes:t,byteStride:d=a5(d),byteOffsets:c,rowCount:a,layout:{name:e,byteStride:l?0:d,stepMode:s,attributes:u}}}_getBufferLayouts(e,t,i){let o=[],r=new Set,n=new Set;for(let e of t.values())for(let t of e.attributes)n.add(t.id);for(let s of Object.values(e)){let e=s.settings.bufferGroup,a=e&&t.get(e);a&&n.has(s.id)?r.has(a.id)||(o.push(a.layout),r.add(a.id)):o.push(s.getBufferLayout(i))}return o}_getPackedBuffer(e,t){let i=JSON.stringify({byteStride:e.layout.byteStride,attributes:e.layout.attributes}),o=this.packedBuffers[e.id];if(o&&o.layoutKey===i||(t=!0),t){o&&(o.packed.destroy(),delete this.packedBuffers[e.id]);let t=this._interleavePackedGroup(e);return this.packedBuffers[e.id]={packed:t,layoutKey:i},t.buffer}if(!o)throw Error(`Attribute buffer group ${e.id} has no packed buffer`);return o.packed.buffer}_interleavePackedGroup(e){let t=function(...e){if(0===e.length)throw Error("interleave() requires at least one input");return 1===e.length?(0,aJ.e)(e[0]):new a1(e.map(aJ.e)).output}(...e.attributes.map(t=>this._getInterleaveInput(e,t)));return!function(e,t){let i,o=(function e(t,i,o){var r;if((r=t)instanceof aJ.y||r instanceof aQ)return void i.add(t);if(!(!t||"object"!=typeof t||o.has(t))){let r;if(o.add(t),Array.isArray(t)){for(let r of t)e(r,i,o);return}if((r=Object.getPrototypeOf(t))===Object.prototype||null===r)for(let r of Object.values(t))e(r,i,o)}}(t,i=new Set,new Set),Array.from(i));for(let t of o)t.evaluateSync(e);var r=o;let n=new Set(r.flatMap(a2)),s=new Set;for(let e of r)!function e(t,i){if(t instanceof aQ){for(let o of t.gpuDataEvaluators)e(o,i);return}let o=t.source;if(o){if(o instanceof aJ.y){i.has(o)||(i.add(o),e(o,i));return}for(let t of o.dependencies)i.has(t)||(i.add(t),e(t,i))}}(e,s);for(let e of s)e.evaluated&&!n.has(e.buffer)&&e.destroy()}(this.device,t),t}_getInterleaveInput(e,t){let i=aM(t.getAccessor()),o=e.byteOffsets[t.id];if(a8(`${e.id}.${t.id} rowByteLength`,i),a8(`${e.id}.${t.id} groupByteOffset`,o),t.isConstant){let o=t.getConstantValue();if(!o)throw Error(`Attribute group ${e.id} is missing constant value ${t.id}`);return a8(`${e.id}.${t.id} constant byteOffset`,o.byteOffset),new aJ.y({id:t.id,type:"uint32",size:i/4,isConstant:!0,value:new Uint32Array(o.buffer,o.byteOffset,i/Uint32Array.BYTES_PER_ELEMENT)})}let r=t.getBuffer(),n=t.byteOffset,s=t.getAccessor().stride||i;if(a8(`${e.id}.${t.id} byteOffset`,n),a8(`${e.id}.${t.id} stride`,s),!r)throw Error(`Attribute group ${e.id} cannot interleave missing buffer ${t.id}`);return new aJ.y({id:t.id,type:"uint32",size:i/4,offset:n,stride:s,length:e.rowCount,buffer:r})}}function a5(e){return 4*Math.ceil(e/4)}function a8(e,t){if(t%4!=0)throw Error(`Attribute buffer groups require 32-bit alignment: ${e}=${t}`)}var a9=e.i(17720);function a7(e,t=[],i=0){let o=Math.fround(e),r=e-o;return t[i]=o,t[i+1]=r,t}let le=`\

layout(std140) uniform fp64arithmeticUniforms {
  uniform float ONE;
  uniform float SPLIT;
} fp64;

/*
About LUMA_FP64_CODE_ELIMINATION_WORKAROUND

The purpose of this workaround is to prevent shader compilers from
optimizing away necessary arithmetic operations by swapping their sequences
or transform the equation to some 'equivalent' form.

These helpers implement Dekker/Veltkamp-style error tracking. If the compiler
folds constants or reassociates the arithmetic, the high/low split can stop
tracking the rounding error correctly. That failure mode tends to look fine in
simple coordinate setup, but then breaks down inside iterative arithmetic such
as fp64 Mandelbrot loops.

The method is to multiply an artifical variable, ONE, which will be known to
the compiler to be 1 only at runtime. The whole expression is then represented
as a polynomial with respective to ONE. In the coefficients of all terms, only one a
and one b should appear

err = (a + b) * ONE^6 - a * ONE^5 - (a + b) * ONE^4 + a * ONE^3 - b - (a + b) * ONE^2 + a * ONE
*/

float prevent_fp64_optimization(float value) {
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  return value + fp64.ONE * 0.0;
#else
  return value;
#endif
}

// Divide float number to high and low floats to extend fraction bits
vec2 split(float a) {
  // Keep SPLIT as a runtime uniform so the compiler cannot fold the Dekker
  // split into a constant expression and reassociate the recovery steps.
  float split = prevent_fp64_optimization(fp64.SPLIT);
  float t = prevent_fp64_optimization(a * split);
  float temp = t - a;
  float a_hi = t - temp;
  float a_lo = a - a_hi;
  return vec2(a_hi, a_lo);
}

// Divide float number again when high float uses too many fraction bits
vec2 split2(vec2 a) {
  vec2 b = split(a.x);
  b.y += a.y;
  return b;
}

// Special sum operation when a > b
vec2 quickTwoSum(float a, float b) {
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float sum = (a + b) * fp64.ONE;
  float err = b - (sum - a) * fp64.ONE;
#else
  float sum = a + b;
  float err = b - (sum - a);
#endif
  return vec2(sum, err);
}

// General sum operation
vec2 twoSum(float a, float b) {
  float s = (a + b);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float v = (s * fp64.ONE - a) * fp64.ONE;
  float err = (a - (s - v) * fp64.ONE) * fp64.ONE * fp64.ONE * fp64.ONE + (b - v);
#else
  float v = s - a;
  float err = (a - (s - v)) + (b - v);
#endif
  return vec2(s, err);
}

vec2 twoSub(float a, float b) {
  float s = (a - b);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float v = (s * fp64.ONE - a) * fp64.ONE;
  float err = (a - (s - v) * fp64.ONE) * fp64.ONE * fp64.ONE * fp64.ONE - (b + v);
#else
  float v = s - a;
  float err = (a - (s - v)) - (b + v);
#endif
  return vec2(s, err);
}

vec2 twoSqr(float a) {
  float prod = a * a;
  vec2 a_fp64 = split(a);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float err = ((a_fp64.x * a_fp64.x - prod) * fp64.ONE + 2.0 * a_fp64.x *
    a_fp64.y * fp64.ONE * fp64.ONE) + a_fp64.y * a_fp64.y * fp64.ONE * fp64.ONE * fp64.ONE;
#else
  float err = ((a_fp64.x * a_fp64.x - prod) + 2.0 * a_fp64.x * a_fp64.y) + a_fp64.y * a_fp64.y;
#endif
  return vec2(prod, err);
}

vec2 twoProd(float a, float b) {
  float prod = a * b;
  vec2 a_fp64 = split(a);
  vec2 b_fp64 = split(b);
  // twoProd is especially sensitive because mul_fp64 and div_fp64 both depend
  // on the split terms and cross terms staying in the original evaluation
  // order. If the compiler folds or reassociates them, the low part tends to
  // collapse to zero or NaN on some drivers.
  float highProduct = prevent_fp64_optimization(a_fp64.x * b_fp64.x);
  float crossProduct1 = prevent_fp64_optimization(a_fp64.x * b_fp64.y);
  float crossProduct2 = prevent_fp64_optimization(a_fp64.y * b_fp64.x);
  float lowProduct = prevent_fp64_optimization(a_fp64.y * b_fp64.y);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float err1 = (highProduct - prod) * fp64.ONE;
  float err2 = crossProduct1 * fp64.ONE * fp64.ONE;
  float err3 = crossProduct2 * fp64.ONE * fp64.ONE * fp64.ONE;
  float err4 = lowProduct * fp64.ONE * fp64.ONE * fp64.ONE * fp64.ONE;
#else
  float err1 = highProduct - prod;
  float err2 = crossProduct1;
  float err3 = crossProduct2;
  float err4 = lowProduct;
#endif
  float err = ((err1 + err2) + err3) + err4;
  return vec2(prod, err);
}

vec2 sum_fp64(vec2 a, vec2 b) {
  vec2 s, t;
  s = twoSum(a.x, b.x);
  t = twoSum(a.y, b.y);
  s.y += t.x;
  s = quickTwoSum(s.x, s.y);
  s.y += t.y;
  s = quickTwoSum(s.x, s.y);
  return s;
}

vec2 sub_fp64(vec2 a, vec2 b) {
  vec2 s, t;
  s = twoSub(a.x, b.x);
  t = twoSub(a.y, b.y);
  s.y += t.x;
  s = quickTwoSum(s.x, s.y);
  s.y += t.y;
  s = quickTwoSum(s.x, s.y);
  return s;
}

vec2 mul_fp64(vec2 a, vec2 b) {
  vec2 prod = twoProd(a.x, b.x);
  // y component is for the error
  prod.y += a.x * b.y;
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  prod.y += a.y * b.x;
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  return prod;
}

vec2 div_fp64(vec2 a, vec2 b) {
  float xn = 1.0 / b.x;
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  vec2 yn = mul_fp64(a, vec2(xn, 0));
#else
  vec2 yn = a * xn;
#endif
  float diff = (sub_fp64(a, mul_fp64(b, yn))).x;
  vec2 prod = twoProd(xn, diff);
  return sum_fp64(yn, prod);
}

vec2 sqrt_fp64(vec2 a) {
  if (a.x == 0.0 && a.y == 0.0) return vec2(0.0, 0.0);
  if (a.x < 0.0) return vec2(0.0 / 0.0, 0.0 / 0.0);

  float x = 1.0 / sqrt(a.x);
  float yn = a.x * x;
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  vec2 yn_sqr = twoSqr(yn) * fp64.ONE;
#else
  vec2 yn_sqr = twoSqr(yn);
#endif
  float diff = sub_fp64(a, yn_sqr).x;
  vec2 prod = twoProd(x * 0.5, diff);
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  return sum_fp64(split(yn), prod);
#else
  return sum_fp64(vec2(yn, 0.0), prod);
#endif
}
`,lt=`\
struct Fp64F32Bits {
  sign: u32,
  baseExponent: i32,
  significand: u32,
  isZero: bool,
  isInf: bool,
  isNan: bool,
};

// Decode an f32 as (-1)^sign * significand * 2^baseExponent.
fn fp64_decode_f32_bits(bits: u32) -> Fp64F32Bits {
  let sign = bits >> 31u;
  let exponentBits = (bits >> 23u) & 0xffu;
  let fraction = bits & 0x7fffffu;

  if (exponentBits == 0xffu) {
    return Fp64F32Bits(sign, 0, 0u, false, fraction == 0u, fraction != 0u);
  }
  if (exponentBits == 0u) {
    return Fp64F32Bits(sign, -149, fraction, fraction == 0u, false, false);
  }
  return Fp64F32Bits(sign, i32(exponentBits) - 150, 0x800000u | fraction, false, false, false);
}

fn fp64_f32_magnitude_compare(aBits: u32, bBits: u32) -> i32 {
  let aMagnitude = aBits & 0x7fffffffu;
  let bMagnitude = bBits & 0x7fffffffu;
  if (aMagnitude == bMagnitude) {
    return 0;
  }
  return select(-1, 1, aMagnitude > bMagnitude);
}

fn fp64_make_residual_f32_bits(
  exactSign: u32,
  exactMagnitude: vec2u,
  exactBaseExponent: i32,
  highBits: u32
) -> u32 {
  if (fp64_u64_is_zero(exactMagnitude)) {
    return 0u;
  }

  let high = fp64_decode_f32_bits(highBits);
  if (high.isInf || high.isNan) {
    return exactSign << 31u;
  }
  if (high.isZero) {
    return fp64_make_f32_bits_from_u64(exactSign, exactMagnitude, exactBaseExponent);
  }

  let commonBaseExponent = min(exactBaseExponent, high.baseExponent);
  let exactShift = exactBaseExponent - commonBaseExponent;
  let highShift = high.baseExponent - commonBaseExponent;

  // A normal two-sum/two-product residual never needs a shift this large.
  // This guard gives deterministic underflow behavior outside that contract.
  if (exactShift >= 64 || highShift >= 64) {
    return exactSign << 31u;
  }

  let exactAligned = fp64_u64_shift_left(exactMagnitude, u32(exactShift));
  let highAligned = fp64_u64_shift_left(vec2u(0u, high.significand), u32(highShift));
  let comparison = fp64_u64_compare(exactAligned, highAligned);
  if (comparison == 0) {
    return 0u;
  }

  var residualSign = exactSign;
  var residualMagnitude: vec2u;
  if (comparison > 0) {
    residualMagnitude = fp64_u64_sub(exactAligned, highAligned);
  } else {
    residualSign = exactSign ^ 1u;
    residualMagnitude = fp64_u64_sub(highAligned, exactAligned);
  }
  return fp64_make_f32_bits_from_u64(
    residualSign,
    residualMagnitude,
    commonBaseExponent
  );
}

fn fp64_split_accumulator_bits(
  sign: u32,
  magnitude: vec2u,
  baseExponent: i32
) -> vec2u {
  let highBits = fp64_make_f32_bits_from_u64(sign, magnitude, baseExponent);
  let lowBits = fp64_make_residual_f32_bits(sign, magnitude, baseExponent, highBits);
  return vec2u(highBits, lowBits);
}

fn fp64_two_sum_integer_bits(aBits: u32, bBits: u32) -> vec2u {
  let a = fp64_decode_f32_bits(aBits);
  let b = fp64_decode_f32_bits(bBits);

  if (a.isNan || b.isNan) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf || b.isInf) {
    if (a.isInf && b.isInf && a.sign != b.sign) {
      return vec2u(0x7fc00000u, 0u);
    }
    return select(vec2u(bBits, 0u), vec2u(aBits, 0u), a.isInf);
  }
  if (a.isZero && b.isZero) {
    return vec2u((a.sign & b.sign) << 31u, 0u);
  }
  if (a.isZero) {
    return vec2u(bBits, 0u);
  }
  if (b.isZero) {
    return vec2u(aBits, 0u);
  }

  let exponentDifference = select(
    b.baseExponent - a.baseExponent,
    a.baseExponent - b.baseExponent,
    a.baseExponent >= b.baseExponent
  );

  // Beyond half an ulp, rounding cannot change the larger operand. Returning
  // the smaller operand intact also avoids an unbounded integer alignment.
  // At a power-of-two boundary the spacing below the larger operand is half
  // the spacing above it, so an opposite-sign gap-25 operand can still change
  // the rounded high limb. Gap 26 is the first universally safe early-out.
  if (exponentDifference > 25) {
    if (fp64_f32_magnitude_compare(aBits, bBits) >= 0) {
      return vec2u(aBits, bBits);
    }
    return vec2u(bBits, aBits);
  }

  let commonBaseExponent = min(a.baseExponent, b.baseExponent);
  let aMagnitude = fp64_u64_shift_left(
    vec2u(0u, a.significand),
    u32(a.baseExponent - commonBaseExponent)
  );
  let bMagnitude = fp64_u64_shift_left(
    vec2u(0u, b.significand),
    u32(b.baseExponent - commonBaseExponent)
  );

  var resultSign = a.sign;
  var resultMagnitude: vec2u;
  if (a.sign == b.sign) {
    resultMagnitude = fp64_u64_add(aMagnitude, bMagnitude);
  } else {
    let comparison = fp64_u64_compare(aMagnitude, bMagnitude);
    if (comparison == 0) {
      return vec2u(0u, 0u);
    }
    if (comparison > 0) {
      resultMagnitude = fp64_u64_sub(aMagnitude, bMagnitude);
    } else {
      resultSign = b.sign;
      resultMagnitude = fp64_u64_sub(bMagnitude, aMagnitude);
    }
  }

  return fp64_split_accumulator_bits(resultSign, resultMagnitude, commonBaseExponent);
}

fn fp64_two_sum_integer(a: f32, b: f32) -> vec2f {
  let resultBits = fp64_two_sum_integer_bits(bitcast<u32>(a), bitcast<u32>(b));
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

fn fp64_multiply_significands(a: u32, b: u32) -> vec2u {
  let aLow = a & 0xffffu;
  let aHigh = a >> 16u;
  let bLow = b & 0xffffu;
  let bHigh = b >> 16u;
  let lowProduct = aLow * bLow;
  let crossProduct = aLow * bHigh + aHigh * bLow;
  let highProduct = aHigh * bHigh;

  var result = vec2u(0u, lowProduct);
  result = fp64_u64_add(
    result,
    fp64_u64_shift_left(vec2u(0u, crossProduct), 16u)
  );
  result = fp64_u64_add(result, vec2u(highProduct, 0u));
  return result;
}

fn fp64_two_prod_integer_bits(aBits: u32, bBits: u32) -> vec2u {
  let a = fp64_decode_f32_bits(aBits);
  let b = fp64_decode_f32_bits(bBits);
  let resultSign = a.sign ^ b.sign;

  if (a.isNan || b.isNan || ((a.isZero || b.isZero) && (a.isInf || b.isInf))) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf || b.isInf) {
    return vec2u((resultSign << 31u) | 0x7f800000u, resultSign << 31u);
  }
  if (a.isZero || b.isZero) {
    return vec2u(resultSign << 31u, resultSign << 31u);
  }

  let magnitude = fp64_multiply_significands(a.significand, b.significand);
  return fp64_split_accumulator_bits(
    resultSign,
    magnitude,
    a.baseExponent + b.baseExponent
  );
}

fn fp64_two_prod_integer(a: f32, b: f32) -> vec2f {
  let resultBits = fp64_two_prod_integer_bits(bitcast<u32>(a), bitcast<u32>(b));
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

fn fp64_round_add_integer(a: f32, b: f32) -> f32 {
  return fp64_two_sum_integer(a, b).x;
}

fn fp64_round_mul_integer(a: f32, b: f32) -> f32 {
  return fp64_two_prod_integer(a, b).x;
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_f32_finite_exponent(value: Fp64F32Bits) -> i32 {
  let mostSignificantBit = 31u - countLeadingZeros(value.significand);
  return value.baseExponent + i32(mostSignificantBit);
}

fn fp64_scale_f32_integer(value: f32, exponent: i32) -> f32 {
  let decoded = fp64_decode_f32_bits(bitcast<u32>(value));
  if (decoded.isZero || decoded.isInf || decoded.isNan) {
    return value;
  }
  let resultBits = fp64_make_f32_bits_from_u64(
    decoded.sign,
    vec2u(0u, decoded.significand),
    decoded.baseExponent + exponent
  );
  return bitcast<f32>(resultBits);
}

// Divide normalized significands so the hardware operation cannot overflow,
// underflow, or flush a subnormal result. Reapply the exponent with integer
// packing, which also produces subnormal correction limbs without relying on
// floating-point arithmetic to preserve them.
fn fp64_divide_f32_integer(aValue: f32, bValue: f32) -> f32 {
  let a = fp64_decode_f32_bits(bitcast<u32>(aValue));
  let b = fp64_decode_f32_bits(bitcast<u32>(bValue));
  if (a.isZero || b.isZero || a.isInf || b.isInf || a.isNan || b.isNan) {
    return aValue / bValue;
  }

  let aMostSignificantBit = 31u - countLeadingZeros(a.significand);
  let bMostSignificantBit = 31u - countLeadingZeros(b.significand);
  let normalizedABits = fp64_make_f32_bits_from_u64(
    a.sign,
    vec2u(0u, a.significand),
    -i32(aMostSignificantBit)
  );
  let normalizedBBits = fp64_make_f32_bits_from_u64(
    b.sign,
    vec2u(0u, b.significand),
    -i32(bMostSignificantBit)
  );
  let normalizedQuotient = bitcast<f32>(normalizedABits) / bitcast<f32>(normalizedBBits);
  let quotient = fp64_decode_f32_bits(bitcast<u32>(normalizedQuotient));
  let exponentShift =
    a.baseExponent + i32(aMostSignificantBit) -
    b.baseExponent - i32(bMostSignificantBit);
  let quotientBits = fp64_make_f32_bits_from_u64(
    quotient.sign,
    vec2u(0u, quotient.significand),
    quotient.baseExponent + exponentShift
  );
  return bitcast<f32>(quotientBits);
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn split(a: f32) -> vec2f {
  let aBits = bitcast<u32>(a);
  let decoded = fp64_decode_f32_bits(aBits);
  if (decoded.isZero || decoded.isInf || decoded.isNan) {
    return vec2f(a, 0.0);
  }

  var roundedHigh = decoded.significand >> 12u;
  let remainder = decoded.significand & 0xfffu;
  if (remainder > 0x800u || (remainder == 0x800u && (roundedHigh & 1u) == 1u)) {
    roundedHigh = roundedHigh + 1u;
  }
  var highMagnitude = vec2u(0u, roundedHigh << 12u);
  var highBits = fp64_make_f32_bits_from_u64(
    decoded.sign,
    highMagnitude,
    decoded.baseExponent
  );
  // Rounding the high limb of a maximum-exponent value can overflow even
  // though the original value is finite. Truncate only in that boundary case
  // so split remains an exact finite decomposition.
  if (fp64_decode_f32_bits(highBits).isInf) {
    roundedHigh = decoded.significand >> 12u;
    highMagnitude = vec2u(0u, roundedHigh << 12u);
    highBits = fp64_make_f32_bits_from_u64(
      decoded.sign,
      highMagnitude,
      decoded.baseExponent
    );
  }
  let lowBits = fp64_make_residual_f32_bits(
    decoded.sign,
    vec2u(0u, decoded.significand),
    decoded.baseExponent,
    highBits
  );
  return vec2f(bitcast<f32>(highBits), bitcast<f32>(lowBits));
}

fn split2(a: vec2f) -> vec2f {
  var result = split(a.x);
  result.y = fp64_round_add_integer(result.y, a.y);
  return result;
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn quickTwoSum(a: f32, b: f32) -> vec2f {
  return fp64_two_sum_integer(a, b);
}
#endif

fn twoSum(a: f32, b: f32) -> vec2f {
  return fp64_two_sum_integer(a, b);
}

fn twoSub(a: f32, b: f32) -> vec2f {
  let bBits = bitcast<u32>(b) ^ 0x80000000u;
  let resultBits = fp64_two_sum_integer_bits(bitcast<u32>(a), bBits);
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn twoSqr(a: f32) -> vec2f {
  return fp64_two_prod_integer(a, a);
}

fn twoProd(a: f32, b: f32) -> vec2f {
  return fp64_two_prod_integer(a, b);
}
#endif

fn sum_fp64(a: vec2f, b: vec2f) -> vec2f {
  var sum = fp64_two_sum_integer(a.x, b.x);
  let lowSum = fp64_two_sum_integer(a.y, b.y);
  sum.y = fp64_round_add_integer(sum.y, lowSum.x);
  sum = fp64_two_sum_integer(sum.x, sum.y);
  sum.y = fp64_round_add_integer(sum.y, lowSum.y);
  return fp64_two_sum_integer(sum.x, sum.y);
}

fn sub_fp64(a: vec2f, b: vec2f) -> vec2f {
  let negatedB = vec2f(
    bitcast<f32>(bitcast<u32>(b.x) ^ 0x80000000u),
    bitcast<f32>(bitcast<u32>(b.y) ^ 0x80000000u)
  );
  return sum_fp64(a, negatedB);
}

fn mul_fp64(a: vec2f, b: vec2f) -> vec2f {
  var product = fp64_two_prod_integer(a.x, b.x);
  let crossProduct1 = fp64_round_mul_integer(a.x, b.y);
  product.y = fp64_round_add_integer(product.y, crossProduct1);
  product = fp64_two_sum_integer(product.x, product.y);
  let crossProduct2 = fp64_round_mul_integer(a.y, b.x);
  product.y = fp64_round_add_integer(product.y, crossProduct2);
  return fp64_two_sum_integer(product.x, product.y);
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_scale_fp64_integer(value: vec2f, exponent: i32) -> vec2f {
  let high = fp64_scale_f32_integer(value.x, exponent);
  let low = fp64_scale_f32_integer(value.y, exponent);
  return sum_fp64(vec2f(high, 0.0), vec2f(low, 0.0));
}

fn fp64_div_fp64_normalized(a: vec2f, b: vec2f) -> vec2f {
  let quotientHigh = fp64_divide_f32_integer(a.x, b.x);
  var quotient = vec2f(quotientHigh, 0.0);

  let remainder = sub_fp64(a, mul_fp64(b, quotient));
  let quotientLow = fp64_divide_f32_integer(remainder.x, b.x);
  quotient = sum_fp64(quotient, vec2f(quotientLow, 0.0));

  let secondRemainder = sub_fp64(a, mul_fp64(b, quotient));
  let correction = fp64_divide_f32_integer(secondRemainder.x, b.x);
  return sum_fp64(quotient, vec2f(correction, 0.0));
}

fn div_fp64(a: vec2f, b: vec2f) -> vec2f {
  let decodedA = fp64_decode_f32_bits(bitcast<u32>(a.x));
  let decodedB = fp64_decode_f32_bits(bitcast<u32>(b.x));
  if (
    decodedA.isZero || decodedB.isZero ||
    decodedA.isInf || decodedB.isInf ||
    decodedA.isNan || decodedB.isNan
  ) {
    return fp64_div_fp64_normalized(a, b);
  }

  let exponentA = fp64_f32_finite_exponent(decodedA);
  let exponentB = fp64_f32_finite_exponent(decodedB);
  // Correct the quotient near unity so b * q and the remainder stay clear of
  // both f32 underflow and overflow. The exponent difference is applied once.
  let normalizedA = fp64_scale_fp64_integer(a, -exponentA);
  let normalizedB = fp64_scale_fp64_integer(b, -exponentB);
  let normalizedQuotient = fp64_div_fp64_normalized(normalizedA, normalizedB);
  return fp64_scale_fp64_integer(normalizedQuotient, exponentA - exponentB);
}

fn fp64_sqrt_fp64_normalized(a: vec2f) -> vec2f {
  let estimate = sqrt(a.x);
  let difference = sub_fp64(a, fp64_two_prod_integer(estimate, estimate)).x;
  let denominator = fp64_round_add_integer(estimate, estimate);
  let correction = fp64_divide_f32_integer(difference, denominator);
  return sum_fp64(vec2f(estimate, 0.0), vec2f(correction, 0.0));
}

fn sqrt_fp64(a: vec2f) -> vec2f {
  let decoded = fp64_decode_f32_bits(bitcast<u32>(a.x));
  let decodedLow = fp64_decode_f32_bits(bitcast<u32>(a.y));
  if (decoded.isZero && decodedLow.isZero) {
    return vec2f(0.0, 0.0);
  }
  if (decoded.sign == 1u) {
    let nanValue = fp64_nan(a.x);
    return vec2f(nanValue, nanValue);
  }

  if (decoded.isInf || decoded.isNan) {
    return fp64_sqrt_fp64_normalized(a);
  }
  let exponent = fp64_f32_finite_exponent(decoded);
  // An even scale lets the final square-root rescale use an integer exponent.
  let evenExponent = exponent - (exponent & 1);
  let normalizedA = fp64_scale_fp64_integer(a, -evenExponent);
  let normalizedRoot = fp64_sqrt_fp64_normalized(normalizedA);
  return fp64_scale_fp64_integer(normalizedRoot, evenExponent / 2);
}
#endif
`,li={name:"fp64arithmetic",source:`\
struct Fp64ArithmeticUniforms {
  ONE: f32,
  SPLIT: f32,
};

@group(0) @binding(auto) var<uniform> fp64arithmetic : Fp64ArithmeticUniforms;

#ifndef LUMA_FP64_F32_INPUT_ONLY
struct Fp64Bits {
  sign: u32,
  exponent: i32,
  significand: vec2u,
  isZero: bool,
  isInf: bool,
  isNan: bool,
};
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_nan(seed: f32) -> f32 {
  let nanBits = 0x7fc00000u | select(0u, 1u, seed < 0.0);
  return bitcast<f32>(nanBits);
}
#endif

fn fp64_u64_is_zero(value: vec2u) -> bool {
  return value.x == 0u && value.y == 0u;
}

fn fp64_u64_compare(a: vec2u, b: vec2u) -> i32 {
  if (a.x != b.x) {
    return select(-1, 1, a.x > b.x);
  }
  if (a.y != b.y) {
    return select(-1, 1, a.y > b.y);
  }
  return 0;
}

fn fp64_u64_add(a: vec2u, b: vec2u) -> vec2u {
  let low = a.y + b.y;
  let carry = select(0u, 1u, low < a.y);
  return vec2u(a.x + b.x + carry, low);
}

fn fp64_u64_sub(a: vec2u, b: vec2u) -> vec2u {
  let borrow = select(0u, 1u, a.y < b.y);
  return vec2u(a.x - b.x - borrow, a.y - b.y);
}

fn fp64_u64_shift_left(value: vec2u, shift: u32) -> vec2u {
  if (shift == 0u) {
    return value;
  }
  if (shift < 32u) {
    return vec2u((value.x << shift) | (value.y >> (32u - shift)), value.y << shift);
  }
  if (shift == 32u) {
    return vec2u(value.y, 0u);
  }
  if (shift < 64u) {
    return vec2u(value.y << (shift - 32u), 0u);
  }
  return vec2u(0u);
}

fn fp64_u64_shift_right(value: vec2u, shift: u32) -> vec2u {
  if (shift == 0u) {
    return value;
  }
  if (shift < 32u) {
    return vec2u(value.x >> shift, (value.y >> shift) | (value.x << (32u - shift)));
  }
  if (shift == 32u) {
    return vec2u(0u, value.x);
  }
  if (shift < 64u) {
    return vec2u(0u, value.x >> (shift - 32u));
  }
  return vec2u(0u);
}

fn fp64_u64_get_bit(value: vec2u, bitIndex: u32) -> bool {
  if (bitIndex >= 64u) {
    return false;
  }
  if (bitIndex >= 32u) {
    return ((value.x >> (bitIndex - 32u)) & 1u) != 0u;
  }
  return ((value.y >> bitIndex) & 1u) != 0u;
}

fn fp64_u64_has_bits_below(value: vec2u, bitCount: u32) -> bool {
  if (bitCount == 0u) {
    return false;
  }
  if (bitCount >= 64u) {
    return !fp64_u64_is_zero(value);
  }
  if (bitCount > 32u) {
    let highBitCount = bitCount - 32u;
    let highMask = (1u << highBitCount) - 1u;
    return value.y != 0u || (value.x & highMask) != 0u;
  }
  if (bitCount == 32u) {
    return value.y != 0u;
  }
  let lowMask = (1u << bitCount) - 1u;
  return (value.y & lowMask) != 0u;
}

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_u64_shift_right_sticky(value: vec2u, shift: u32) -> vec2u {
  var shifted = fp64_u64_shift_right(value, shift);
  if (fp64_u64_has_bits_below(value, shift)) {
    shifted.y = shifted.y | 1u;
  }
  return shifted;
}
#endif

fn fp64_u64_count_leading_zeros(value: vec2u) -> u32 {
  if (value.x != 0u) {
    return countLeadingZeros(value.x);
  }
  return 32u + countLeadingZeros(value.y);
}

fn fp64_round_shift_right_to_u32(value: vec2u, shift: u32) -> u32 {
  if (shift == 0u) {
    return value.y;
  }

  let truncated = fp64_u64_shift_right(value, shift);
  var rounded = truncated.y;
  let guard = fp64_u64_get_bit(value, shift - 1u);
  let hasTrailingBits = fp64_u64_has_bits_below(value, shift - 1u);
  if (guard && (hasTrailingBits || (rounded & 1u) == 1u)) {
    rounded = rounded + 1u;
  }
  return rounded;
}

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_round_shift_right(value: vec2u, shift: u32) -> vec2u {
  if (shift == 0u) {
    return value;
  }

  var rounded = fp64_u64_shift_right(value, shift);
  let guard = fp64_u64_get_bit(value, shift - 1u);
  let hasTrailingBits = fp64_u64_has_bits_below(value, shift - 1u);
  if (guard && (hasTrailingBits || (rounded.y & 1u) == 1u)) {
    rounded = fp64_u64_add(rounded, vec2u(0u, 1u));
  }
  return rounded;
}
#endif

fn fp64_make_f32_bits_from_u64(sign: u32, significand: vec2u, baseExponent: i32) -> u32 {
  if (fp64_u64_is_zero(significand)) {
    return sign << 31u;
  }

  let leadingZeros = fp64_u64_count_leading_zeros(significand);
  let mostSignificantBit = 63u - leadingZeros;
  var exponent = baseExponent + i32(mostSignificantBit);

  if (exponent > 127) {
    return (sign << 31u) | 0x7f800000u;
  }

  if (exponent >= -126) {
    let shift = i32(mostSignificantBit) - 23;
    var significand24: u32;
    if (shift > 0) {
      significand24 = fp64_round_shift_right_to_u32(significand, u32(shift));
    } else {
      significand24 = fp64_u64_shift_left(significand, u32(-shift)).y;
    }

    if (significand24 >= 0x1000000u) {
      significand24 = significand24 >> 1u;
      exponent = exponent + 1;
      if (exponent > 127) {
        return (sign << 31u) | 0x7f800000u;
      }
    }

    return (sign << 31u) | (u32(exponent + 127) << 23u) | (significand24 & 0x7fffffu);
  }

  let scaleExponent = baseExponent + 149;
  var mantissa: u32;
  if (scaleExponent >= 0) {
    mantissa = fp64_u64_shift_left(significand, u32(scaleExponent)).y;
  } else {
    mantissa = fp64_round_shift_right_to_u32(significand, u32(-scaleExponent));
  }

  if (mantissa >= 0x800000u) {
    return (sign << 31u) | 0x00800000u;
  }
  return (sign << 31u) | mantissa;
}

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_decode_bits(bits: vec2u) -> Fp64Bits {
  let sign = bits.x >> 31u;
  let exponentBits = (bits.x >> 20u) & 0x7ffu;
  let fractionHigh = bits.x & 0xfffffu;
  let fractionLow = bits.y;
  let fraction = vec2u(fractionHigh, fractionLow);

  if (exponentBits == 0x7ffu) {
    let isInf = fp64_u64_is_zero(fraction);
    return Fp64Bits(sign, 0, vec2u(0u), false, isInf, !isInf);
  }

  if (exponentBits == 0u) {
    let isZero = fp64_u64_is_zero(fraction);
    return Fp64Bits(sign, -1022, fraction, isZero, false, false);
  }

  return Fp64Bits(sign, i32(exponentBits) - 1023, vec2u((1u << 20u) | fractionHigh, fractionLow), false, false, false);
}

fn fp64_finite_magnitude_compare(a: Fp64Bits, b: Fp64Bits) -> i32 {
  if (a.exponent != b.exponent) {
    return select(-1, 1, a.exponent > b.exponent);
  }
  return fp64_u64_compare(a.significand, b.significand);
}
#endif

#ifndef LUMA_FP64_F32_INPUT_ONLY
struct Fp64RawF32Bits {
  sign: u32,
  baseExponent: i32,
  significand: u32,
  isZero: bool,
  isInf: bool,
  isNan: bool,
};

// Decode an f32 as (-1)^sign * significand * 2^baseExponent. This shared
// integer representation lets normalization remain independent of the
// selected double-single arithmetic implementation.
fn fp64_decode_raw_f32_bits(bits: u32) -> Fp64RawF32Bits {
  let sign = bits >> 31u;
  let exponentBits = (bits >> 23u) & 0xffu;
  let fraction = bits & 0x7fffffu;

  if (exponentBits == 0xffu) {
    return Fp64RawF32Bits(sign, 0, 0u, false, fraction == 0u, fraction != 0u);
  }
  if (exponentBits == 0u) {
    return Fp64RawF32Bits(sign, -149, fraction, fraction == 0u, false, false);
  }
  return Fp64RawF32Bits(
    sign,
    i32(exponentBits) - 150,
    0x800000u | fraction,
    false,
    false,
    false
  );
}

fn fp64_raw_f32_magnitude_compare(aBits: u32, bBits: u32) -> i32 {
  let aMagnitude = aBits & 0x7fffffffu;
  let bMagnitude = bBits & 0x7fffffffu;
  if (aMagnitude == bMagnitude) {
    return 0;
  }
  return select(-1, 1, aMagnitude > bMagnitude);
}

fn fp64_make_raw_residual_f32_bits(
  exactSign: u32,
  exactMagnitude: vec2u,
  exactBaseExponent: i32,
  highBits: u32
) -> u32 {
  if (fp64_u64_is_zero(exactMagnitude)) {
    return 0u;
  }

  let high = fp64_decode_raw_f32_bits(highBits);
  if (high.isInf || high.isNan) {
    return 0u;
  }
  if (high.isZero) {
    return fp64_make_f32_bits_from_u64(exactSign, exactMagnitude, exactBaseExponent);
  }

  let commonBaseExponent = min(exactBaseExponent, high.baseExponent);
  let exactShift = exactBaseExponent - commonBaseExponent;
  let highShift = high.baseExponent - commonBaseExponent;
  if (exactShift >= 64 || highShift >= 64) {
    return 0u;
  }

  let exactAligned = fp64_u64_shift_left(exactMagnitude, u32(exactShift));
  let highAligned = fp64_u64_shift_left(vec2u(0u, high.significand), u32(highShift));
  let comparison = fp64_u64_compare(exactAligned, highAligned);
  if (comparison == 0) {
    return 0u;
  }

  var residualSign = exactSign;
  var residualMagnitude: vec2u;
  if (comparison > 0) {
    residualMagnitude = fp64_u64_sub(exactAligned, highAligned);
  } else {
    residualSign = exactSign ^ 1u;
    residualMagnitude = fp64_u64_sub(highAligned, exactAligned);
  }
  return fp64_make_f32_bits_from_u64(
    residualSign,
    residualMagnitude,
    commonBaseExponent
  );
}

fn fp64_split_raw_accumulator_bits(
  sign: u32,
  magnitude: vec2u,
  baseExponent: i32
) -> vec2u {
  if (fp64_u64_is_zero(magnitude)) {
    return vec2u(0u);
  }
  let highBits = fp64_make_f32_bits_from_u64(sign, magnitude, baseExponent);
  let rawLowBits = fp64_make_raw_residual_f32_bits(sign, magnitude, baseExponent, highBits);
  let lowBits = select(rawLowBits, 0u, (rawLowBits & 0x7fffffffu) == 0u);
  if ((highBits & 0x7fffffffu) == 0u && (lowBits & 0x7fffffffu) == 0u) {
    return vec2u(0u);
  }
  return vec2u(highBits, lowBits);
}
#endif

#ifndef LUMA_FP64_F32_INPUT_ONLY
// Round an arithmetic accumulator to binary64 before splitting it. The
// aligned add/subtract paths retain three guard bits plus a sticky bit, which
// is sufficient for round-to-nearest-even at the binary64 boundary.
fn fp64_split_binary64_accumulator_bits(
  sign: u32,
  magnitude: vec2u,
  baseExponent: i32
) -> vec2u {
  if (fp64_u64_is_zero(magnitude)) {
    return vec2u(0u);
  }

  let mostSignificantBit = 63u - fp64_u64_count_leading_zeros(magnitude);
  let exponent = baseExponent + i32(mostSignificantBit);
  if (exponent > 1023) {
    return vec2u((sign << 31u) | 0x7f800000u, 0u);
  }

  var roundedMagnitude = magnitude;
  var roundedBaseExponent = baseExponent;
  if (exponent >= -1022) {
    if (mostSignificantBit > 52u) {
      let shift = mostSignificantBit - 52u;
      roundedMagnitude = fp64_round_shift_right(magnitude, shift);
      roundedBaseExponent = baseExponent + i32(shift);
    }
  } else {
    let shift = -1074 - baseExponent;
    if (shift > 0) {
      roundedMagnitude = fp64_round_shift_right(magnitude, u32(shift));
      roundedBaseExponent = -1074;
    }
  }

  if (fp64_u64_is_zero(roundedMagnitude)) {
    return vec2u(0u);
  }
  return fp64_split_raw_accumulator_bits(sign, roundedMagnitude, roundedBaseExponent);
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_add_raw_f32_bits(aBits: u32, bBits: u32) -> vec2u {
  let a = fp64_decode_raw_f32_bits(aBits);
  let b = fp64_decode_raw_f32_bits(bBits);

  if (a.isNan || b.isNan) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf || b.isInf) {
    if (a.isInf && b.isInf && a.sign != b.sign) {
      return vec2u(0x7fc00000u, 0u);
    }
    return select(vec2u(bBits, 0u), vec2u(aBits, 0u), a.isInf);
  }
  if (a.isZero && b.isZero) {
    return vec2u(0u);
  }
  if (a.isZero) {
    return vec2u(bBits, 0u);
  }
  if (b.isZero) {
    return vec2u(aBits, 0u);
  }

  let exponentDifference = abs(a.baseExponent - b.baseExponent);
  if (exponentDifference > 25) {
    if (fp64_raw_f32_magnitude_compare(aBits, bBits) >= 0) {
      return vec2u(aBits, bBits);
    }
    return vec2u(bBits, aBits);
  }

  let commonBaseExponent = min(a.baseExponent, b.baseExponent);
  let aMagnitude = fp64_u64_shift_left(
    vec2u(0u, a.significand),
    u32(a.baseExponent - commonBaseExponent)
  );
  let bMagnitude = fp64_u64_shift_left(
    vec2u(0u, b.significand),
    u32(b.baseExponent - commonBaseExponent)
  );

  var resultSign = a.sign;
  var resultMagnitude: vec2u;
  if (a.sign == b.sign) {
    resultMagnitude = fp64_u64_add(aMagnitude, bMagnitude);
  } else {
    let comparison = fp64_u64_compare(aMagnitude, bMagnitude);
    if (comparison == 0) {
      return vec2u(0u);
    }
    if (comparison > 0) {
      resultMagnitude = fp64_u64_sub(aMagnitude, bMagnitude);
    } else {
      resultSign = b.sign;
      resultMagnitude = fp64_u64_sub(bMagnitude, aMagnitude);
    }
  }

  return fp64_split_raw_accumulator_bits(
    resultSign,
    resultMagnitude,
    commonBaseExponent
  );
}
#endif

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_add_aligned_magnitudes_to_fp64_bits(
  sign: u32,
  larger: Fp64Bits,
  smaller: Fp64Bits
) -> vec2u {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_add(largeSignificand, smallSignificand);
  return fp64_split_binary64_accumulator_bits(
    sign,
    resultSignificand,
    larger.exponent - 55
  );
}

fn fp64_sub_aligned_magnitudes_to_fp64_bits(
  sign: u32,
  larger: Fp64Bits,
  smaller: Fp64Bits
) -> vec2u {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_sub(largeSignificand, smallSignificand);
  return fp64_split_binary64_accumulator_bits(
    sign,
    resultSignificand,
    larger.exponent - 55
  );
}

fn fp64_add_aligned_magnitudes_to_f32_bits(sign: u32, larger: Fp64Bits, smaller: Fp64Bits) -> u32 {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_add(largeSignificand, smallSignificand);
  return fp64_make_f32_bits_from_u64(sign, resultSignificand, larger.exponent - 55);
}

fn fp64_sub_aligned_magnitudes_to_f32_bits(sign: u32, larger: Fp64Bits, smaller: Fp64Bits) -> u32 {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_sub(largeSignificand, smallSignificand);
  return fp64_make_f32_bits_from_u64(sign, resultSignificand, larger.exponent - 55);
}

// Subtract two raw binary64 values and round the exact result once to f32.
// The input words are canonical high/low words: .x contains sign/exponent/high
// fraction bits, and .y contains the low 32 fraction bits.
fn sub_fp64u32_to_f32_bits(aBits: vec2u, bBits: vec2u) -> u32 {
  let a = fp64_decode_bits(aBits);
  let b = fp64_decode_bits(bBits);
  let bSubtractionSign = b.sign ^ 1u;

  if (a.isNan || b.isNan) {
    return 0x7fc00000u;
  }
  if (a.isInf && b.isInf) {
    if (a.sign == bSubtractionSign) {
      return (a.sign << 31u) | 0x7f800000u;
    }
    return 0x7fc00000u;
  }
  if (a.isInf) {
    return (a.sign << 31u) | 0x7f800000u;
  }
  if (b.isInf) {
    return (bSubtractionSign << 31u) | 0x7f800000u;
  }
  if (a.isZero && b.isZero) {
    return select(0u, 0x80000000u, a.sign == 1u && b.sign == 0u);
  }

  let magnitudeComparison = fp64_finite_magnitude_compare(a, b);
  if (a.sign == bSubtractionSign) {
    if (magnitudeComparison >= 0) {
      return fp64_add_aligned_magnitudes_to_f32_bits(a.sign, a, b);
    }
    return fp64_add_aligned_magnitudes_to_f32_bits(a.sign, b, a);
  }

  if (magnitudeComparison == 0) {
    return 0u;
  }
  if (magnitudeComparison > 0) {
    return fp64_sub_aligned_magnitudes_to_f32_bits(a.sign, a, b);
  }
  return fp64_sub_aligned_magnitudes_to_f32_bits(bSubtractionSign, b, a);
}

fn sub_fp64u32_to_f32(aBits: vec2u, bBits: vec2u) -> f32 {
  return bitcast<f32>(sub_fp64u32_to_f32_bits(aBits, bBits));
}

// Subtract two raw binary64 values, round once to binary64, then split the
// result into normalized f32 limbs. Finite results must fit within the f32
// exponent range; larger magnitudes map to infinity and smaller magnitudes
// map to zero. The input words use canonical high/low word order.
fn sub_fp64u32_to_fp64_bits(aBits: vec2u, bBits: vec2u) -> vec2u {
  let a = fp64_decode_bits(aBits);
  let b = fp64_decode_bits(bBits);
  let bSubtractionSign = b.sign ^ 1u;

  if (a.isNan || b.isNan) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf && b.isInf) {
    if (a.sign == bSubtractionSign) {
      return vec2u((a.sign << 31u) | 0x7f800000u, 0u);
    }
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf) {
    return vec2u((a.sign << 31u) | 0x7f800000u, 0u);
  }
  if (b.isInf) {
    return vec2u((bSubtractionSign << 31u) | 0x7f800000u, 0u);
  }
  if (a.isZero && b.isZero) {
    return vec2u(0u);
  }

  let magnitudeComparison = fp64_finite_magnitude_compare(a, b);
  if (a.sign == bSubtractionSign) {
    if (magnitudeComparison >= 0) {
      return fp64_add_aligned_magnitudes_to_fp64_bits(a.sign, a, b);
    }
    return fp64_add_aligned_magnitudes_to_fp64_bits(a.sign, b, a);
  }

  if (magnitudeComparison == 0) {
    return vec2u(0u);
  }
  if (magnitudeComparison > 0) {
    return fp64_sub_aligned_magnitudes_to_fp64_bits(a.sign, a, b);
  }
  return fp64_sub_aligned_magnitudes_to_fp64_bits(bSubtractionSign, b, a);
}

fn sub_fp64u32_to_fp64(aBits: vec2u, bBits: vec2u) -> vec2f {
  let resultBits = sub_fp64u32_to_fp64_bits(aBits, bBits);
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_runtime_zero() -> f32 {
  return fp64arithmetic.ONE * 0.0;
}

fn prevent_fp64_optimization(value: f32) -> f32 {
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  return value + fp64_runtime_zero();
#else
  return value;
#endif
}
#endif

#ifdef LUMA_FP64_INTEGER_ARITHMETIC
${lt}
#else
fn split(a: f32) -> vec2f {
  let splitValue = prevent_fp64_optimization(fp64arithmetic.SPLIT + fp64_runtime_zero());
  let t = prevent_fp64_optimization(a * splitValue);
  let temp = prevent_fp64_optimization(t - a);
  let aHi = prevent_fp64_optimization(t - temp);
  let aLo = prevent_fp64_optimization(a - aHi);
  return vec2f(aHi, aLo);
}

fn split2(a: vec2f) -> vec2f {
  var b = split(a.x);
  b.y = b.y + a.y;
  return b;
}

fn quickTwoSum(a: f32, b: f32) -> vec2f {
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let sum = prevent_fp64_optimization((a + b) * fp64arithmetic.ONE);
  let err = prevent_fp64_optimization(b - (sum - a) * fp64arithmetic.ONE);
#else
  let sum = prevent_fp64_optimization(a + b);
  let err = prevent_fp64_optimization(b - (sum - a));
#endif
  return vec2f(sum, err);
}

fn twoSum(a: f32, b: f32) -> vec2f {
  let s = prevent_fp64_optimization(a + b);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let v = prevent_fp64_optimization((s * fp64arithmetic.ONE - a) * fp64arithmetic.ONE);
  let err =
    prevent_fp64_optimization((a - (s - v) * fp64arithmetic.ONE) *
      fp64arithmetic.ONE *
      fp64arithmetic.ONE *
      fp64arithmetic.ONE) +
    prevent_fp64_optimization(b - v);
#else
  let v = prevent_fp64_optimization(s - a);
  let err = prevent_fp64_optimization(a - (s - v)) + prevent_fp64_optimization(b - v);
#endif
  return vec2f(s, err);
}

fn twoSub(a: f32, b: f32) -> vec2f {
  let s = prevent_fp64_optimization(a - b);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let v = prevent_fp64_optimization((s * fp64arithmetic.ONE - a) * fp64arithmetic.ONE);
  let err =
    prevent_fp64_optimization((a - (s - v) * fp64arithmetic.ONE) *
      fp64arithmetic.ONE *
      fp64arithmetic.ONE *
      fp64arithmetic.ONE) -
    prevent_fp64_optimization(b + v);
#else
  let v = prevent_fp64_optimization(s - a);
  let err = prevent_fp64_optimization(a - (s - v)) - prevent_fp64_optimization(b + v);
#endif
  return vec2f(s, err);
}

fn twoSqr(a: f32) -> vec2f {
  let prod = prevent_fp64_optimization(a * a);
  let aFp64 = split(a);
  let highProduct = prevent_fp64_optimization(aFp64.x * aFp64.x);
  let crossProduct = prevent_fp64_optimization(2.0 * aFp64.x * aFp64.y);
  let lowProduct = prevent_fp64_optimization(aFp64.y * aFp64.y);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let err =
    (prevent_fp64_optimization(highProduct - prod) * fp64arithmetic.ONE +
      crossProduct * fp64arithmetic.ONE * fp64arithmetic.ONE) +
    lowProduct * fp64arithmetic.ONE * fp64arithmetic.ONE * fp64arithmetic.ONE;
#else
  let err = ((prevent_fp64_optimization(highProduct - prod) + crossProduct) + lowProduct);
#endif
  return vec2f(prod, err);
}

fn twoProd(a: f32, b: f32) -> vec2f {
  let prod = prevent_fp64_optimization(a * b);
  let aFp64 = split(a);
  let bFp64 = split(b);
  let highProduct = prevent_fp64_optimization(aFp64.x * bFp64.x);
  let crossProduct1 = prevent_fp64_optimization(aFp64.x * bFp64.y);
  let crossProduct2 = prevent_fp64_optimization(aFp64.y * bFp64.x);
  let lowProduct = prevent_fp64_optimization(aFp64.y * bFp64.y);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let err1 = (highProduct - prod) * fp64arithmetic.ONE;
  let err2 = crossProduct1 * fp64arithmetic.ONE * fp64arithmetic.ONE;
  let err3 = crossProduct2 * fp64arithmetic.ONE * fp64arithmetic.ONE * fp64arithmetic.ONE;
  let err4 =
    lowProduct *
    fp64arithmetic.ONE *
    fp64arithmetic.ONE *
    fp64arithmetic.ONE *
    fp64arithmetic.ONE;
#else
  let err1 = highProduct - prod;
  let err2 = crossProduct1;
  let err3 = crossProduct2;
  let err4 = lowProduct;
#endif
  let err12InputA = prevent_fp64_optimization(err1);
  let err12InputB = prevent_fp64_optimization(err2);
  let err12 = prevent_fp64_optimization(err12InputA + err12InputB);
  let err123InputA = prevent_fp64_optimization(err12);
  let err123InputB = prevent_fp64_optimization(err3);
  let err123 = prevent_fp64_optimization(err123InputA + err123InputB);
  let err1234InputA = prevent_fp64_optimization(err123);
  let err1234InputB = prevent_fp64_optimization(err4);
  let err = prevent_fp64_optimization(err1234InputA + err1234InputB);
  return vec2f(prod, err);
}

fn sum_fp64(a: vec2f, b: vec2f) -> vec2f {
  var s = twoSum(a.x, b.x);
  let t = twoSum(a.y, b.y);
  s.y = prevent_fp64_optimization(s.y + t.x);
  s = quickTwoSum(s.x, s.y);
  s.y = prevent_fp64_optimization(s.y + t.y);
  s = quickTwoSum(s.x, s.y);
  return s;
}

fn sub_fp64(a: vec2f, b: vec2f) -> vec2f {
  var s = twoSub(a.x, b.x);
  let t = twoSub(a.y, b.y);
  s.y = prevent_fp64_optimization(s.y + t.x);
  s = quickTwoSum(s.x, s.y);
  s.y = prevent_fp64_optimization(s.y + t.y);
  s = quickTwoSum(s.x, s.y);
  return s;
}

fn mul_fp64(a: vec2f, b: vec2f) -> vec2f {
  var prod = twoProd(a.x, b.x);
  let crossProduct1 = prevent_fp64_optimization(a.x * b.y);
  prod.y = prevent_fp64_optimization(prod.y + crossProduct1);
#ifdef LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  let crossProduct2 = prevent_fp64_optimization(a.y * b.x);
  prod.y = prevent_fp64_optimization(prod.y + crossProduct2);
#ifdef LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  return prod;
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn div_fp64(a: vec2f, b: vec2f) -> vec2f {
  let xn = prevent_fp64_optimization(1.0 / b.x);
  let yn = mul_fp64(a, vec2f(xn, fp64_runtime_zero()));
  let diff = prevent_fp64_optimization(sub_fp64(a, mul_fp64(b, yn)).x);
  let prod = twoProd(xn, diff);
  return sum_fp64(yn, prod);
}

fn sqrt_fp64(a: vec2f) -> vec2f {
  if (a.x == 0.0 && a.y == 0.0) {
    return vec2f(0.0, 0.0);
  }
  if (a.x < 0.0) {
    let nanValue = fp64_nan(a.x);
    return vec2f(nanValue, nanValue);
  }

  let x = prevent_fp64_optimization(1.0 / sqrt(a.x));
  let yn = prevent_fp64_optimization(a.x * x);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let ynSqr = twoSqr(yn) * fp64arithmetic.ONE;
#else
  let ynSqr = twoSqr(yn);
#endif
  let diff = prevent_fp64_optimization(sub_fp64(a, ynSqr).x);
  let prod = twoProd(prevent_fp64_optimization(x * 0.5), diff);
#ifdef LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND
  return sum_fp64(split(yn), prod);
#else
  return sum_fp64(vec2f(yn, 0.0), prod);
#endif
}
#endif
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_f32_bits_is_nan(bits: u32) -> bool {
  return (bits & 0x7fffffffu) > 0x7f800000u;
}

fn fp64_f32_bits_is_inf(bits: u32) -> bool {
  return (bits & 0x7fffffffu) == 0x7f800000u;
}

fn fp64_compare_f32_bits(aBits: u32, bBits: u32) -> i32 {
  let aMagnitude = aBits & 0x7fffffffu;
  let bMagnitude = bBits & 0x7fffffffu;
  if (aMagnitude == 0u && bMagnitude == 0u) {
    return 0;
  }
  let aSign = aBits >> 31u;
  let bSign = bBits >> 31u;
  if (aSign != bSign) {
    return select(1, -1, aSign == 1u);
  }
  if (aMagnitude == bMagnitude) {
    return 0;
  }
  let magnitudeComparison = select(-1, 1, aMagnitude > bMagnitude);
  return select(magnitudeComparison, -magnitudeComparison, aSign == 1u);
}

// Normalize an arbitrary pair of finite f32 limbs with integer accumulation.
// This is independent of LUMA_FP64_INTEGER_ARITHMETIC and canonicalizes every
// representation of zero to vec2f(+0.0, +0.0).
fn normalize_fp64(value: vec2f) -> vec2f {
  let resultBits = fp64_add_raw_f32_bits(bitcast<u32>(value.x), bitcast<u32>(value.y));
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

fn is_nan_fp64(value: vec2f) -> bool {
  let normalized = normalize_fp64(value);
  return fp64_f32_bits_is_nan(bitcast<u32>(normalized.x)) ||
    fp64_f32_bits_is_nan(bitcast<u32>(normalized.y));
}

fn is_finite_fp64(value: vec2f) -> bool {
  let normalized = normalize_fp64(value);
  let highBits = bitcast<u32>(normalized.x);
  let lowBits = bitcast<u32>(normalized.y);
  return !fp64_f32_bits_is_nan(highBits) && !fp64_f32_bits_is_nan(lowBits) &&
    !fp64_f32_bits_is_inf(highBits) && !fp64_f32_bits_is_inf(lowBits);
}

// Returns -1, 0, or 1. NaN is unordered and returns 0; call is_nan_fp64 or
// is_finite_fp64 first when 0 must mean a finite zero.
fn sign_fp64(value: vec2f) -> i32 {
  let normalized = normalize_fp64(value);
  let highBits = bitcast<u32>(normalized.x);
  let lowBits = bitcast<u32>(normalized.y);
  if (fp64_f32_bits_is_nan(highBits) || fp64_f32_bits_is_nan(lowBits)) {
    return 0;
  }
  if ((highBits & 0x7fffffffu) != 0u) {
    return select(1, -1, (highBits >> 31u) == 1u);
  }
  if ((lowBits & 0x7fffffffu) != 0u) {
    return select(1, -1, (lowBits >> 31u) == 1u);
  }
  return 0;
}

// Compares double-single values and returns -1, 0, or 1. NaN is unordered
// and returns 0; callers that require equality semantics must first check
// is_nan_fp64 or is_finite_fp64.
fn compare_fp64(a: vec2f, b: vec2f) -> i32 {
  let normalizedA = normalize_fp64(a);
  let normalizedB = normalize_fp64(b);
  let aHighBits = bitcast<u32>(normalizedA.x);
  let aLowBits = bitcast<u32>(normalizedA.y);
  let bHighBits = bitcast<u32>(normalizedB.x);
  let bLowBits = bitcast<u32>(normalizedB.y);
  if (fp64_f32_bits_is_nan(aHighBits) || fp64_f32_bits_is_nan(aLowBits) ||
      fp64_f32_bits_is_nan(bHighBits) || fp64_f32_bits_is_nan(bLowBits)) {
    return 0;
  }
  let highComparison = fp64_compare_f32_bits(aHighBits, bHighBits);
  if (highComparison != 0) {
    return highComparison;
  }
  return fp64_compare_f32_bits(aLowBits, bLowBits);
}
#endif
`,fs:le,vs:le,defaultUniforms:{ONE:1,SPLIT:4097},uniformTypes:{ONE:"f32",SPLIT:"f32"},fp64ify:a7,fp64LowPart:function(e){return e-Math.fround(e)},fp64ifyMatrix4:function(e){let t=new Float32Array(32);for(let i=0;i<4;++i)for(let o=0;o<4;++o){let r=4*i+o;a7(e[4*o+i],t,2*r)}return t}};function lo(e){let{source:t,target:i,start:o=0,size:r,getData:n}=e,s=e.end||i.length,a=t.length,l=s-o;if(a>l)return void i.set(t.subarray(0,l),o);if(i.set(t,o),!n)return;let c=a;for(;c<l;){let e=n(c,t);for(let t=0;t<r;t++)i[o+c]=e[t]||0,c++}}function lr(e){switch(e){case 1:return"float";case 2:return"vec2";case 3:return"vec3";case 4:return"vec4";default:throw Error(`No defined attribute type for size "${e}"`)}}function ln(e){switch(e){case 1:return"float32";case 2:return"float32x2";case 3:return"float32x3";case 4:return"float32x4";default:throw Error("invalid type size")}}function ls(e){e.push(e.shift())}function la({device:e,source:t,target:i}){return(!i||i.byteLength<t.byteLength)&&(i?.destroy(),i=e.createBuffer({byteLength:t.byteLength,usage:t.usage})),i}function ll({device:e,buffer:t,attribute:i,fromLength:o,toLength:r,fromStartIndices:n,getData:s=e=>e}){let a=i.isDoublePrecisionBuffer?2:1,l=i.size*a,c=i.byteOffset,u=i.settings.bytesPerElement<4?c/i.settings.bytesPerElement*4:c,d=i.startIndices,f=n&&d,p=i.isConstant;if(!f&&t&&o>=r)return t;let h=i.value instanceof Float64Array?Float32Array:i.value.constructor,g=p?i.value:new h(i.getBuffer().readSyncWebGL(c,r*h.BYTES_PER_ELEMENT).buffer);if(i.settings.normalized&&!p){let e=s;s=(t,o)=>i.normalizeConstant(e(t,o))}let m=p?(e,t)=>s(g,t):(e,t)=>s(g.subarray(e,e+l),t),v=new Float32Array(t?t.readSyncWebGL(u,4*o).buffer:0),_=new Float32Array(r);return!function({source:e,target:t,size:i,getData:o,sourceStartIndices:r,targetStartIndices:n}){if(!r||!n)return lo({source:e,target:t,size:i,getData:o});let s=0,a=0,l=o&&((e,t)=>o(e+a,t)),c=Math.min(r.length,n.length);for(let o=1;o<c;o++){let c=r[o]*i,u=n[o]*i;lo({source:e.subarray(s,c),target:t,start:a,end:u,size:i,getData:l}),s=c,a=u}a<t.length&&lo({source:[],target:t,start:a,size:i,getData:l})}({source:v,target:_,sourceStartIndices:n,targetStartIndices:d,size:l,getData:m}),(!t||t.byteLength<_.byteLength+u)&&(t?.destroy(),t=e.createBuffer({byteLength:_.byteLength+u,usage:35050})),t.write(_,u),t}var lc=e.i(79798);class lu{constructor({device:e,attribute:t,timeline:i}){this.buffers=[],this.currentLength=0,this.device=e,this.transition=new lc.f(i),this.attribute=t,this.attributeInTransition=function(e){let{device:t,settings:i,value:o}=e,r=new aF(t,i);return r.setData({value:o instanceof Float64Array?new Float64Array(0):new Float32Array(0),normalized:i.normalized}),r}(t),this.currentStartIndices=t.startIndices}get inProgress(){return this.transition.inProgress}start(e,t,i=1/0){this.settings=e,this.currentStartIndices=this.attribute.startIndices,this.currentLength=function(e,t){let{settings:i,value:o,size:r}=e,n=e.isDoublePrecisionBuffer?2:1,s=0,{shaderAttributes:a}=e.settings;if(a)for(let e of Object.values(a))s=Math.max(s,e.vertexOffset??0);return(i.noAlloc?o.length:(t+s)*r)*n}(this.attribute,t),this.transition.start({...e,duration:i})}update(){let e=this.transition.update();return e&&this.onUpdate(),e}setBuffer(e){let{stride:t}=this.attributeInTransition.getAccessor();this.attributeInTransition.setData({buffer:e,normalized:this.attribute.settings.normalized,value:this.attributeInTransition.value,stride:t})}cancel(){this.transition.cancel()}delete(){for(let e of(this.cancel(),this.buffers))e.destroy();this.buffers.length=0}}let ld={name:"interpolation",vs:`\
layout(std140) uniform interpolationUniforms {
  float time;
} interpolation;
`,uniformTypes:{time:"f32"}},lf=`\
#version 300 es
#define SHADER_NAME interpolation-transition-vertex-shader

in ATTRIBUTE_TYPE aFrom;
in ATTRIBUTE_TYPE aTo;
out ATTRIBUTE_TYPE vCurrent;

void main(void) {
  vCurrent = mix(aFrom, aTo, interpolation.time);
  gl_Position = vec4(0.0);
}
`,lp=`\
#version 300 es
#define SHADER_NAME interpolation-transition-vertex-shader

in ATTRIBUTE_TYPE aFrom;
in ATTRIBUTE_TYPE aFrom64Low;
in ATTRIBUTE_TYPE aTo;
in ATTRIBUTE_TYPE aTo64Low;
out ATTRIBUTE_TYPE vCurrent;
out ATTRIBUTE_TYPE vCurrent64Low;

vec2 mix_fp64(vec2 a, vec2 b, float x) {
  vec2 range = sub_fp64(b, a);
  return sum_fp64(a, mul_fp64(range, vec2(x, 0.0)));
}

void main(void) {
  for (int i=0; i<ATTRIBUTE_SIZE; i++) {
    vec2 value = mix_fp64(vec2(aFrom[i], aFrom64Low[i]), vec2(aTo[i], aTo64Low[i]), interpolation.time);
    vCurrent[i] = value.x;
    vCurrent64Low[i] = value.y;
  }
  gl_Position = vec4(0.0);
}
`;function lh(e){return e.isDoublePrecisionBuffer}let lg={name:"spring",vs:`\
layout(std140) uniform springUniforms {
  float damping;
  float stiffness;
} spring;
`,uniformTypes:{damping:"f32",stiffness:"f32"}},lm=`\
#version 300 es
#define SHADER_NAME spring-transition-vertex-shader

#define EPSILON 0.00001

in ATTRIBUTE_TYPE aPrev;
in ATTRIBUTE_TYPE aCur;
in ATTRIBUTE_TYPE aTo;
out ATTRIBUTE_TYPE vNext;
out float vIsTransitioningFlag;

ATTRIBUTE_TYPE getNextValue(ATTRIBUTE_TYPE cur, ATTRIBUTE_TYPE prev, ATTRIBUTE_TYPE dest) {
  ATTRIBUTE_TYPE velocity = cur - prev;
  ATTRIBUTE_TYPE delta = dest - cur;
  ATTRIBUTE_TYPE force = delta * spring.stiffness;
  ATTRIBUTE_TYPE resistance = velocity * spring.damping;
  return force - resistance + velocity + cur;
}

void main(void) {
  bool isTransitioning = length(aCur - aPrev) > EPSILON || length(aTo - aCur) > EPSILON;
  vIsTransitioningFlag = isTransitioning ? 1.0 : 0.0;

  vNext = getNextValue(aCur, aPrev, aTo);
  gl_Position = vec4(0, 0, 0, 1);
  gl_PointSize = 100.0;
}
`,lv=`\
#version 300 es
#define SHADER_NAME spring-transition-is-transitioning-fragment-shader

in float vIsTransitioningFlag;

out vec4 fragColor;

void main(void) {
  if (vIsTransitioningFlag == 0.0) {
    discard;
  }
  fragColor = vec4(1.0);
}`,l_={interpolation:class extends lu{constructor({device:e,attribute:t,timeline:i}){var o,r;let n,s,a,l;super({device:e,attribute:t,timeline:i}),this.type="interpolation",this.hasUpdated=!1,this.transform=(o=e,s=lr(n=(r=t).size),a=ln(n),l=r.getBufferLayout(),lh(r)?new a9.f(o,{vs:lp,bufferLayout:[{name:"aFrom",byteStride:8*n,attributes:[{attribute:"aFrom",format:a,byteOffset:0},{attribute:"aFrom64Low",format:a,byteOffset:4*n}]},{name:"aTo",byteStride:8*n,attributes:[{attribute:"aTo",format:a,byteOffset:0},{attribute:"aTo64Low",format:a,byteOffset:4*n}]}],modules:[li,ld],defines:{ATTRIBUTE_TYPE:s,ATTRIBUTE_SIZE:n},moduleSettings:{},varyings:["vCurrent","vCurrent64Low"],bufferMode:35980,disableWarnings:!0}):new a9.f(o,{vs:lf,bufferLayout:[{name:"aFrom",format:a},{name:"aTo",format:l.attributes[0].format}],modules:[ld],defines:{ATTRIBUTE_TYPE:s},varyings:["vCurrent"],disableWarnings:!0}))}start(e,t){let i=this.currentLength,o=this.currentStartIndices;if(super.start(e,t,e.duration),e.duration<=0)return void this.transition.cancel();let{buffers:r,attribute:n}=this;this.hasUpdated&&ls(r),this.hasUpdated=!1,r[0]=ll({device:this.device,buffer:r[0],attribute:n,fromLength:i,toLength:this.currentLength,fromStartIndices:o,getData:e.enter}),r[1]=la({device:this.device,source:r[0],target:r[1]}),this.setBuffer(r[1]);let{transform:s}=this,a=s.model,l=Math.floor(this.currentLength/n.size);lh(n)&&(l/=2),a.setVertexCount(l),n.isConstant?(a.setAttributes({aFrom:r[0]}),a.setConstantAttributes({aTo:n.value})):a.setAttributes({aFrom:r[0],aTo:n.getBuffer()}),s.transformFeedback.setBuffers({vCurrent:r[1]})}onUpdate(){let{duration:e,easing:t}=this.settings,{time:i}=this.transition,o=i/e;t&&(o=t(o));let{model:r}=this.transform,n={time:o};r.shaderInputs.setProps({interpolation:n}),this.transform.run({discard:!0}),this.hasUpdated=!0}delete(){super.delete(),this.transform.destroy()}},spring:class extends lu{constructor({device:e,attribute:t,timeline:i}){var o,r,n,s;let a,l;super({device:e,attribute:t,timeline:i}),this.type="spring",this.texture=e.createTexture({data:new Uint8Array(4),format:"rgba8unorm",width:1,height:1}),this.framebuffer=(o=e,r=this.texture,o.createFramebuffer({id:"spring-transition-is-transitioning-framebuffer",width:1,height:1,colorAttachments:[r]})),this.transform=(n=e,a=lr((s=t).size),l=ln(s.size),new a9.f(n,{vs:lm,fs:lv,bufferLayout:[{name:"aPrev",format:l},{name:"aCur",format:l},{name:"aTo",format:s.getBufferLayout().attributes[0].format}],varyings:["vNext"],modules:[lg],defines:{ATTRIBUTE_TYPE:a},parameters:{depthCompare:"always",blendColorOperation:"max",blendColorSrcFactor:"one",blendColorDstFactor:"one",blendAlphaOperation:"max",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one"}}))}start(e,t){let i=this.currentLength,o=this.currentStartIndices;super.start(e,t);let{buffers:r,attribute:n}=this;for(let t=0;t<2;t++)r[t]=ll({device:this.device,buffer:r[t],attribute:n,fromLength:i,toLength:this.currentLength,fromStartIndices:o,getData:e.enter});r[2]=la({device:this.device,source:r[0],target:r[2]}),this.setBuffer(r[1]);let{model:s}=this.transform;s.setVertexCount(Math.floor(this.currentLength/n.size)),n.isConstant?s.setConstantAttributes({aTo:n.value}):s.setAttributes({aTo:n.getBuffer()})}onUpdate(){let{buffers:e,transform:t,framebuffer:i,transition:o}=this,r=this.settings;t.model.setAttributes({aPrev:e[0],aCur:e[1]}),t.transformFeedback.setBuffers({vNext:e[2]});let n={stiffness:r.stiffness,damping:r.damping};t.model.shaderInputs.setProps({spring:n}),t.run({framebuffer:i,discard:!1,parameters:{viewport:[0,0,1,1]},clearColor:[0,0,0,0]}),ls(e),this.setBuffer(e[1]),this.device.readPixelsToArrayWebGL(i)[0]>0||o.end()}delete(){super.delete(),this.transform.destroy(),this.texture.destroy(),this.framebuffer.destroy()}}};class ly{constructor(e,{id:t,timeline:i}){if(!e)throw Error("AttributeTransitionManager is constructed without device");this.id=t,this.device=e,this.timeline=i,this.transitions={},this.needsRedraw=!1,this.numInstances=1}finalize(){for(let e in this.transitions)this._removeTransition(e)}update({attributes:e,transitions:t,numInstances:i}){for(let o in this.numInstances=i||1,e){let i=e[o],r=i.getTransitionSetting(t);r&&this._updateAttribute(o,i,r)}for(let i in this.transitions){let o=e[i];o&&o.getTransitionSetting(t)||this._removeTransition(i)}}hasAttribute(e){let t=this.transitions[e];return t&&t.inProgress}getAttributes(){let e={};for(let t in this.transitions){let i=this.transitions[t];i.inProgress&&(e[t]=i.attributeInTransition)}return e}run(){if(0===this.numInstances)return!1;for(let e in this.transitions)this.transitions[e].update()&&(this.needsRedraw=!0);let e=this.needsRedraw;return this.needsRedraw=!1,e}_removeTransition(e){this.transitions[e].delete(),delete this.transitions[e]}_updateAttribute(e,t,i){let o=this.transitions[e],r=!o||o.type!==i.type;if(r){o&&this._removeTransition(e);let n=l_[i.type];n?this.transitions[e]=new n({attribute:t,timeline:this.timeline,device:this.device}):(iJ.f.error(`unsupported transition type '${i.type}'`)(),r=!1)}(r||t.needsRedraw())&&(this.needsRedraw=!0,this.transitions[e].start(i,this.numInstances))}}let lx="attributeManager.invalidate";class lb{constructor(e,{id:t="attribute-manager",stats:i,timeline:o}={}){this.mergeBoundsMemoized=ig(sc.K),this.id=t,this.device=e,this.attributes={},this.updateTriggers={},this.needsRedraw=!0,this.userData={},this.stats=i,this.attributeTransitionManager=new ly(e,{id:`${t}-transitions`,timeline:o}),this.attributeBufferGroups="webgpu"===e.type?new a6(e,{id:t,isTransitionAttribute:e=>this.attributeTransitionManager.hasAttribute(e)}):null,Object.seal(this)}finalize(){for(let e in this.attributeBufferGroups?.finalize(),this.attributes)this.attributes[e].delete();this.attributeTransitionManager.finalize()}getNeedsRedraw(e={clearRedrawFlags:!1}){let t=this.needsRedraw;return this.needsRedraw=this.needsRedraw&&!e.clearRedrawFlags,t&&this.id}setNeedsRedraw(){this.needsRedraw=!0}add(e){this._add(e)}addInstanced(e){this._add(e,{stepMode:"instance"})}remove(e){for(let t of e)void 0!==this.attributes[t]&&(this.attributes[t].delete(),delete this.attributes[t])}invalidate(e,t){let i=this._invalidateTrigger(e,t);os(lx,this,e,i)}invalidateAll(e){for(let t in this.attributes)this.attributes[t].setNeedsUpdate(t,e);os(lx,this,"all")}update({data:e,numInstances:t,startIndices:i=null,transitions:o,props:r={},buffers:n={},context:s={}}){let a=!1;for(let o in os("attributeManager.updateStart",this),this.stats&&this.stats.get("Update Attributes").timeStart(),this.attributes){let l=this.attributes[o],c=l.settings.accessor;l.startIndices=i,l.numInstances=t,r[o]&&iJ.f.removed(`props.${o}`,`data.attributes.${o}`)(),l.setExternalBuffer(n[o])||l.setBinaryValue("string"==typeof c?n[c]:void 0,e.startIndices)||"string"==typeof c&&!n[c]&&l.setConstantValue(s,r[c])||l.needsUpdate()&&(a=!0,this._updateAttribute({attribute:l,numInstances:t,data:e,props:r,context:s})),this.needsRedraw=this.needsRedraw||l.needsRedraw()}a&&os("attributeManager.updateEnd",this,t),this.stats&&(this.stats.get("Update Attributes").timeEnd(),a&&this.stats.get("Attributes updated").incrementCount()),this.attributeTransitionManager.update({attributes:this.attributes,numInstances:t,transitions:o})}updateTransition(){let{attributeTransitionManager:e}=this,t=e.run();return this.needsRedraw=this.needsRedraw||t,t}getAttributes(){return{...this.attributes,...this.attributeTransitionManager.getAttributes()}}getBounds(e){let t=e.map(e=>this.attributes[e]?.getBounds());return this.mergeBoundsMemoized(t)}getChangedAttributes(e={clearChangedFlags:!1}){let{attributes:t,attributeTransitionManager:i}=this,o={...i.getAttributes()};for(let r in t){let n=t[r];n.needsRedraw(e)&&!i.hasAttribute(r)&&(o[r]=n)}return o}getBufferLayouts(e){return this.hasBufferGroups()?this.attributeBufferGroups.getBufferLayouts(this.getAttributes(),e):Object.values(this.getAttributes()).map(t=>t.getBufferLayout(e))}hasBufferGroups(){return!!this.attributeBufferGroups?.hasGroups(this.attributes)}getBufferGroupBindings(e,t,i={}){return this.attributeBufferGroups?this.attributeBufferGroups.getBindings(this.getAttributes(),e,t,i):{bufferLayouts:this.getBufferLayouts(t),buffers:{},groupedAttributeIds:new Set}}_add(e,t){for(let i in e){let o=e[i],r={...o,id:i,size:o.isIndexed&&1||o.size||1,...t};this.attributes[i]=new aF(this.device,r)}this._mapUpdateTriggersToAttributes()}_mapUpdateTriggersToAttributes(){let e={};for(let t in this.attributes)this.attributes[t].getUpdateTriggers().forEach(i=>{e[i]||(e[i]=[]),e[i].push(t)});this.updateTriggers=e}_invalidateTrigger(e,t){let{attributes:i,updateTriggers:o}=this,r=o[e];return r&&r.forEach(e=>{let o=i[e];o&&o.setNeedsUpdate(o.id,t)}),r}_updateAttribute(e){let{attribute:t,numInstances:i}=e;(os("attribute.updateStart",t),t.constant)?t.setConstantValue(e.context,t.value):(t.allocate(i)&&os("attribute.allocate",t,i),t.updateBuffer(e)&&(this.needsRedraw=!0,os("attribute.updateEnd",t,i)))}}var lw=lc;class lP extends lw.f{get value(){return this._value}_onUpdate(){let{time:e,settings:{fromValue:t,toValue:i,duration:o,easing:r}}=this,n=r(e/o);this._value=(0,sm.h)(t,i,n)}}var lC=lc;function lS(e,t,i,o,r){let n=t-e;return(i-t)*r+-n*o+n+t}function lL(e,t){if(Array.isArray(e)){let i=0;for(let o=0;o<e.length;o++){let r=e[o]-t[o];i+=r*r}return Math.sqrt(i)}return Math.abs(e-t)}class lM extends lC.f{get value(){return this._currValue}_onUpdate(){let{fromValue:e,toValue:t,damping:i,stiffness:o}=this.settings,{_prevValue:r=e,_currValue:n=e}=this,s=function(e,t,i,o,r){if(Array.isArray(i)){let n=[];for(let s=0;s<i.length;s++)n[s]=lS(e[s],t[s],i[s],o,r);return n}return lS(e,t,i,o,r)}(r,n,t,i,o),a=lL(s,t),l=lL(s,n);a<1e-5&&l<1e-5&&(s=t,this.end()),this._prevValue=n,this._currValue=s}}let lE={interpolation:lP,spring:lM};class lA{constructor(e){this.transitions=new Map,this.timeline=e}get active(){return this.transitions.size>0}add(e,t,i,o){let{transitions:r}=this;if(r.has(e)){let i=r.get(e),{value:o=i.settings.fromValue}=i;t=o,this.remove(e)}if(!(o=aD(o)))return;let n=lE[o.type];if(!n)return void iJ.f.error(`unsupported transition type '${o.type}'`)();let s=new n(this.timeline);s.start({...o,fromValue:t,toValue:i}),r.set(e,s)}remove(e){let{transitions:t}=this;t.has(e)&&(t.get(e).cancel(),t.delete(e))}update(){let e={};for(let[t,i]of this.transitions)i.update(),e[t]=i.value,i.inProgress||this.remove(t);return e}clear(){for(let e of this.transitions.keys())this.remove(e)}}function lI({newProps:e,oldProps:t,ignoreProps:i={},propTypes:o={},triggerName:r="props"}){if(t===e)return!1;if("object"!=typeof e||null===e||"object"!=typeof t||null===t)return`${r} changed shallowly`;for(let n of Object.keys(e))if(!(n in i)){if(!(n in t))return`${r}.${n} added`;let i=lT(e[n],t[n],o[n]);if(i)return`${r}.${n} ${i}`}for(let n of Object.keys(t))if(!(n in i)){if(!(n in e))return`${r}.${n} dropped`;if(!Object.hasOwnProperty.call(e,n)){let i=lT(e[n],t[n],o[n]);if(i)return`${r}.${n} ${i}`}}return!1}function lT(e,t,i){let o=i&&i.equal;return o&&!o(e,t,i)||!o&&(o=e&&t&&e.equals)&&!o.call(e,t)?"changed deeply":o||t===e?null:"changed shallowly"}function lR(e,t,i){let o=e.updateTriggers[i];o=null==o?{}:o;let r=t.updateTriggers[i];return lI({oldProps:r=null==r?{}:r,newProps:o,triggerName:i})}function lO(e,t){if(!t)return e;let i={...e,...t};if("defines"in t&&(i.defines={...e.defines,...t.defines}),"modules"in t&&(i.modules=(e.modules||[]).concat(t.modules),t.modules.some(e=>"project64"===e.name))){let e=i.modules.findIndex(e=>"project32"===e.name);e>=0&&i.modules.splice(e,1)}if("inject"in t)if(e.inject){let o={...e.inject};for(let e in t.inject)o[e]=(o[e]||"")+t.inject[e];i.inject=o}else i.inject=t.inject;return i}var sr=so;let lk=[0,0,0];function lz(e,t,i=!1){let o=t.projectPosition(e);if(i&&t instanceof sg.f){let[i,r,n=0]=e,s=t.getDistanceScales([i,r]);o[2]=n*s.unitsPerMeter[2]}return o}function lj(e,{viewport:t,modelMatrix:i,coordinateSystem:o,coordinateOrigin:r,offsetMode:n}){let[s,a,l=0]=e;switch(i&&([s,a,l]=ip.f.transformMat4([],[s,a,l,1],i)),o){case"default":return lj(e,{viewport:t,modelMatrix:i,coordinateSystem:t.isGeospatial?"lnglat":"cartesian",coordinateOrigin:r,offsetMode:n});case"lnglat":return lz([s,a,l],t,n);case"lnglat-offsets":return lz([s+r[0],a+r[1],l+(r[2]||0)],t,n);case"meter-offsets":return lz((0,iF.O)(r,[s,a,l]),t,n);case"cartesian":return t.isGeospatial?[s+r[0],a+r[1],l+r[2]]:t.projectPosition([s,a,l]);default:throw Error(`Invalid coordinateSystem: ${o}`)}}let lB={minFilter:"linear",mipmapFilter:"linear",magFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"},lD={},lF={boolean:{validate:(e,t)=>!0,equal:(e,t,i)=>!!e==!!t},number:{validate:(e,t)=>Number.isFinite(e)&&(!("max"in t)||e<=t.max)&&(!("min"in t)||e>=t.min)},color:{validate:(e,t)=>t.optional&&!e||lU(e)&&(3===e.length||4===e.length),equal:(e,t,i)=>(0,rF.f)(e,t,1)},accessor:{validate(e,t){let i=lV(e);return"function"===i||i===lV(t.value)},equal:(e,t,i)=>"function"==typeof t||(0,rF.f)(e,t,1)},array:{validate:(e,t)=>t.optional&&!e||lU(e),equal(e,t,i){let{compare:o}=i,r=Number.isInteger(o)?o:+!!o;return o?(0,rF.f)(e,t,r):e===t}},object:{equal(e,t,i){if(i.ignore)return!0;let{compare:o}=i,r=Number.isInteger(o)?o:+!!o;return o?(0,rF.f)(e,t,r):e===t}},function:{validate:(e,t)=>t.optional&&!e||"function"==typeof e,equal:(e,t,i)=>!i.compare&&!1!==i.ignore||e===t},data:{transform:(e,t,i)=>{if(!e)return e;let{dataTransform:o}=i.props;return o?o(e):"string"==typeof e.shape&&e.shape.endsWith("-table")&&Array.isArray(e.data)?e.data:e}},image:{transform:(e,t,i)=>{let o=i.context;return o&&o.device?function(e,t,i,o){if(i instanceof nr.f)return i;i.constructor&&"Object"!==i.constructor.name&&(i={data:i});let r=null;i.compressed&&(r={minFilter:"linear",mipmapFilter:i.data.length>1?"nearest":"linear"});let{width:n,height:s}=i.data,a=t.createTexture({...i,sampler:{...lB,...r,...o},mipLevels:t.getMipLevelCount(n,s)});return"webgl"===t.type?a.generateMipmapsWebGL():"webgpu"===t.type&&t.generateMipmapsWebGPU(a),lD[a.id]=e,a}(i.id,o.device,e,{...t.parameters,...i.props.textureParameters}):null},release:(e,t,i)=>{var o;o=i.id,e&&e instanceof nr.f&&lD[e.id]===o&&(e.delete(),delete lD[e.id])}}};function lN(e,t){return"type"in t?{name:e,...lF[t.type],...t}:"value"in t?{name:e,type:lV(t.value),...t}:{name:e,type:"object",value:t}}function lU(e){return Array.isArray(e)||ArrayBuffer.isView(e)}function lV(e){return lU(e)?"array":null===e?"null":typeof e}function lG(e,t){return Object.prototype.hasOwnProperty.call(e,t)}let lW=0;class l${constructor(...e){this.props=function(e,t){let i;for(let e=t.length-1;e>=0;e--){let o=t[e];"extensions"in o&&(i=o.extensions)}let o=Object.create(function e(t,i){var o,r;if(!(t instanceof lH.constructor))return{};let n="_mergedDefaultProps";if(i)for(let e of i){let t=e.constructor;t&&(n+=`:${t.extensionName||t.name}`)}let s=lG(o=t,r=n)&&o[r];return s||(t[n]=function(t,i){var o;let r;if(!t.prototype)return null;let n=e(Object.getPrototypeOf(t)),s=function(e){let t={},i={},o={};for(let[r,n]of Object.entries(e)){let e=n?.deprecatedFor;if(e)o[r]=Array.isArray(e)?e:[e];else{let e=function(e,t){switch(lV(t)){case"object":return lN(e,t);case"array":return lN(e,{type:"array",value:t,compare:!1});case"boolean":return lN(e,{type:"boolean",value:t});case"number":return lN(e,{type:"number",value:t});case"function":return lN(e,{type:"function",value:t,compare:!0});default:return{name:e,type:"unknown",value:t}}}(r,n);t[r]=e,i[r]=e.value}}return{propTypes:t,defaultProps:i,deprecatedProps:o}}(function(e,t){return lG(e,t)&&e[t]}(t,"defaultProps")||{}),a=Object.assign(Object.create(null),n,s.defaultProps),l=Object.assign(Object.create(null),n?.[i9],s.propTypes),c=Object.assign(Object.create(null),n?.[i7],s.deprecatedProps);for(let t of i){let i=e(t.constructor);i&&(Object.assign(a,i),Object.assign(l,i[i9]),Object.assign(c,i[i7]))}return Object.defineProperties(a,{id:{writable:!0,value:((r=(o=t).componentName)||iJ.f.warn(`${o.name}.componentName not specified`)(),r||o.name)}}),function(e,t){let i={},o={};for(let e in t){let r=t[e],{name:n,value:s}=r;r.async&&(i[n]=s,o[n]=function(e){return{enumerable:!0,set(t){"string"==typeof t||t instanceof Promise||aO(t)?this[ot][e]=t:this[oi][e]=t},get(){if(this[oi]){if(e in this[oi])return this[oi][e]||this[oe][e];if(e in this[ot]){let t=this[i8]&&this[i8].internalState;if(t&&t.hasAsyncProp(e))return t.getAsyncProp(e)||this[oe][e]}}return this[oe][e]}}}(n))}e[oe]=i,e[ot]={},Object.defineProperties(e,o)}(a,l),function(e,t){for(let i in t)Object.defineProperty(e,i,{enumerable:!1,set(e){let o=`${this.id}: ${i}`;for(let o of t[i])lG(this,o)||(this[o]=e);iJ.f.deprecated(o,t[i].join("/"))()}})}(a,c),a[i9]=l,a[i7]=c,0!==i.length||lG(t,"_propTypes")||(t._propTypes=l),a}(t,i||[]))}(e.constructor,i));o[i8]=e,o[ot]={},o[oi]={};for(let e=0;e<t.length;++e){let i=t[e];for(let e in i)o[e]=i[e]}return Object.freeze(o),o}(this,e),this.id=this.props.id,this.count=lW++}clone(e){let{props:t}=this,i={};for(let e in t[oe])e in t[oi]?i[e]=t[oi][e]:e in t[ot]&&(i[e]=t[ot][e]);return new this.constructor({...t,...i,...e})}}l$.componentName="Component",l$.defaultProps={};let lH=l$,lZ=Object.freeze({});class lq{constructor(e){this.component=e,this.asyncProps={},this.onAsyncPropUpdated=()=>{},this.oldProps=null,this.oldAsyncProps=null}finalize(){for(let e in this.asyncProps){let t=this.asyncProps[e];t&&t.type&&t.type.release&&t.type.release(t.resolvedValue,t.type,this.component)}this.asyncProps={},this.component=null,this.resetOldProps()}getOldProps(){return this.oldAsyncProps||this.oldProps||lZ}resetOldProps(){this.oldAsyncProps=null,this.oldProps=this.component?this.component.props:null}hasAsyncProp(e){return e in this.asyncProps}getAsyncProp(e){let t=this.asyncProps[e];return t&&t.resolvedValue}isAsyncPropLoading(e){if(e){let t=this.asyncProps[e];return!!(t&&t.pendingLoadCount>0&&t.pendingLoadCount!==t.resolvedLoadCount)}for(let e in this.asyncProps)if(this.isAsyncPropLoading(e))return!0;return!1}reloadAsyncProp(e,t){this._watchPromise(e,Promise.resolve(t))}setAsyncProps(e){this.component=e[i8]||this.component;let t=e[oi]||{},i=e[ot]||e,o=e[oe]||{};for(let e in t){let i=t[e];this._createAsyncPropData(e,o[e]),this._updateAsyncProp(e,i),t[e]=this.getAsyncProp(e)}for(let e in i){let t=i[e];this._createAsyncPropData(e,o[e]),this._updateAsyncProp(e,t)}}_fetch(e,t){return null}_onResolve(e,t){}_onError(e,t){}_updateAsyncProp(e,t){if(this._didAsyncInputValueChange(e,t)){if("string"==typeof t&&(t=this._fetch(e,t)),t instanceof Promise)return void this._watchPromise(e,t);if(aO(t))return void this._resolveAsyncIterable(e,t);this._setPropValue(e,t)}}_freezeAsyncOldProps(){if(!this.oldAsyncProps&&this.oldProps)for(let e in this.oldAsyncProps=Object.create(this.oldProps),this.asyncProps)Object.defineProperty(this.oldAsyncProps,e,{enumerable:!0,value:this.oldProps[e]})}_didAsyncInputValueChange(e,t){let i=this.asyncProps[e];return t!==i.resolvedValue&&t!==i.lastValue&&(i.lastValue=t,!0)}_setPropValue(e,t){this._freezeAsyncOldProps();let i=this.asyncProps[e];i&&(t=this._postProcessValue(i,t),i.resolvedValue=t,i.pendingLoadCount++,i.resolvedLoadCount=i.pendingLoadCount)}_setAsyncPropValue(e,t,i){let o=this.asyncProps[e];o&&i>=o.resolvedLoadCount&&void 0!==t&&(this._freezeAsyncOldProps(),o.resolvedValue=t,o.resolvedLoadCount=i,this.onAsyncPropUpdated(e,t))}_watchPromise(e,t){let i=this.asyncProps[e];if(i){i.pendingLoadCount++;let o=i.pendingLoadCount;t.then(t=>{this.component&&(t=this._postProcessValue(i,t),this._setAsyncPropValue(e,t,o),this._onResolve(e,t))}).catch(t=>{this._onError(e,t)})}}async _resolveAsyncIterable(e,t){if("data"!==e)return void this._setPropValue(e,t);let i=this.asyncProps[e];if(!i)return;i.pendingLoadCount++;let o=i.pendingLoadCount,r=[],n=0;for await(let i of t){if(!this.component)return;let{dataTransform:t}=this.component.props;Object.defineProperty(r=t?t(i,r):r.concat(i),"__diff",{enumerable:!1,value:[{startRow:n,endRow:r.length}]}),n=r.length,this._setAsyncPropValue(e,r,o)}this._onResolve(e,r)}_postProcessValue(e,t){let i=e.type;return i&&this.component&&(i.release&&i.release(e.resolvedValue,i,this.component),i.transform)?i.transform(t,i,this.component):t}_createAsyncPropData(e,t){if(!this.asyncProps[e]){let i=this.component&&this.component.props[i9];this.asyncProps[e]={type:i&&i[e],lastValue:null,resolvedValue:t,pendingLoadCount:0,resolvedLoadCount:0}}}}class lY extends lq{constructor({attributeManager:e,layer:t}){super(t),this.attributeManager=e,this.needsRedraw=!0,this.needsUpdate=!0,this.subLayers=null,this.usesPickingColorCache=!1,this.disabledPickingIndices=[]}get layer(){return this.component}_fetch(e,t){let i=this.layer,o=i?.props.fetch;return o?o(t,{propName:e,layer:i}):super._fetch(e,t)}_onResolve(e,t){let i=this.layer;if(i){let o=i.props.onDataLoad;"data"===e&&o&&o(t,{propName:e,layer:i})}}_onError(e,t){let i=this.layer;i&&i.raiseError(t,`loading ${e} of ${this.layer}`)}}let lK=Object.freeze([]),lJ=ig(({oldViewport:e,viewport:t})=>e.equals(t)),lX=new Uint8ClampedArray(0);function lQ(e){return e.rowIndexes||e.pickingColors||e.instancePickingColors}function l0(e){return e.rowIndexes}function l2(e){return e.pickingColors||e.instancePickingColors}let l3={data:{type:"data",value:lK,async:!0},dataComparator:{type:"function",value:null,optional:!0},_dataDiff:{type:"function",value:e=>e&&e.__diff,optional:!0},dataTransform:{type:"function",value:null,optional:!0},onDataLoad:{type:"function",value:null,optional:!0},onError:{type:"function",value:null,optional:!0},fetch:{type:"function",value:(e,{propName:t,layer:i,loaders:o,loadOptions:r,signal:n})=>{let{resourceManager:s}=i.context;r=r||i.getLoadOptions(),o=o||i.props.loaders,n&&(r={...r,core:{...r?.core,fetch:{...r?.core?.fetch,signal:n}}});let a=s.contains(e);return(a||r||(s.add({resourceId:e,data:rk(e,o),persistent:!1}),a=!0),a)?s.subscribe({resourceId:e,onChange:e=>i.internalState?.reloadAsyncProp(t,e),consumerId:i.id,requestId:t}):rk(e,o,r)}},updateTriggers:{},visible:!0,pickable:!1,opacity:{type:"number",min:0,max:1,value:1},operation:"draw",onHover:{type:"function",value:null,optional:!0},onClick:{type:"function",value:null,optional:!0},onDragStart:{type:"function",value:null,optional:!0},onDrag:{type:"function",value:null,optional:!0},onDragEnd:{type:"function",value:null,optional:!0},coordinateSystem:"default",coordinateOrigin:{type:"array",value:[0,0,0],compare:!0},modelMatrix:{type:"array",value:null,compare:!0,optional:!0},wrapLongitude:!1,positionFormat:"XYZ",colorFormat:"RGBA",parameters:{type:"object",value:{},optional:!0,compare:2},loadOptions:{type:"object",value:null,optional:!0,ignore:!0},transitions:null,extensions:[],loaders:{type:"array",value:[],optional:!0,ignore:!0},getPolygonOffset:{type:"function",value:({layerIndex:e})=>[0,-(100*e)]},highlightedObjectIndex:null,autoHighlight:!1,highlightColor:{type:"accessor",value:[0,0,128,128]}};class l1 extends lH{constructor(){super(...arguments),this.internalState=null,this.lifecycle="Awaiting state",this.parent=null}static get componentName(){return Object.prototype.hasOwnProperty.call(this,"layerName")?this.layerName:""}get root(){let e=this;for(;e.parent;)e=e.parent;return e}toString(){let e=this.constructor.layerName||this.constructor.name;return`${e}({id: '${this.props.id}'})`}project(e){(0,ny.f)(this.internalState);let t=this.internalState.viewport||this.context.viewport,i=lj(e,{viewport:t,modelMatrix:this.props.modelMatrix,coordinateOrigin:this.props.coordinateOrigin,coordinateSystem:this.props.coordinateSystem}),[o,r,n]=(0,iF.u)(i,t.pixelProjectionMatrix);return 2===e.length?[o,r]:[o,r,n]}unproject(e){return(0,ny.f)(this.internalState),(this.internalState.viewport||this.context.viewport).unproject(e)}projectPosition(e,t){return(0,ny.f)(this.internalState),function(e,t){let{viewport:i,coordinateSystem:o,coordinateOrigin:r,modelMatrix:n,fromCoordinateSystem:s,fromCoordinateOrigin:a}=function(e){let{viewport:t,modelMatrix:i,coordinateOrigin:o}=e,{coordinateSystem:r,fromCoordinateSystem:n,fromCoordinateOrigin:s}=e;return"default"===r&&(r=t.isGeospatial?"lnglat":"cartesian"),void 0===n?n=r:"default"===n&&(n=t.isGeospatial?"lnglat":"cartesian"),void 0===s&&(s=o),{viewport:t,coordinateSystem:r,coordinateOrigin:o,modelMatrix:i,fromCoordinateSystem:n,fromCoordinateOrigin:s}}(t),{autoOffset:l=!0}=t,{geospatialOrigin:c=lk,shaderCoordinateOrigin:u=lk,offsetMode:d=!1}=l?iC(i,o,r):{},f=lj(e,{viewport:i,modelMatrix:n,coordinateSystem:s,coordinateOrigin:a,offsetMode:d});if(d){let e=i.projectPosition(c||u);sr.sub(f,f,e)}return f}(e,{viewport:this.internalState.viewport||this.context.viewport,modelMatrix:this.props.modelMatrix,coordinateOrigin:this.props.coordinateOrigin,coordinateSystem:this.props.coordinateSystem,...t})}get isComposite(){return!1}get isDrawable(){return!0}setState(e){this.setChangeFlags({stateChanged:!0}),Object.assign(this.state,e),this.setNeedsRedraw()}setNeedsRedraw(){this.internalState&&(this.internalState.needsRedraw=!0)}setNeedsUpdate(){this.internalState&&(this.context.layerManager.setNeedsUpdate(String(this)),this.internalState.needsUpdate=!0)}get isLoaded(){return!!this.internalState&&!this.internalState.isAsyncPropLoading()}get wrapLongitude(){return this.props.wrapLongitude}isPickable(){return this.props.pickable&&this.props.visible}getModels(){let e=this.state;return e&&(e.models||e.model&&[e.model])||[]}setShaderModuleProps(...e){for(let t of this.getModels())t.shaderInputs.setProps(...e)}getAttributeManager(){return this.internalState&&this.internalState.attributeManager}getCurrentLayer(){return this.internalState&&this.internalState.layer}getLoadOptions(){return this.props.loadOptions}use64bitPositions(){let{coordinateSystem:e}=this.props;return"default"===e||"lnglat"===e||"cartesian"===e}onHover(e,t){return!!this.props.onHover&&(this.props.onHover(e,t)||!1)}onClick(e,t){return!!this.props.onClick&&(this.props.onClick(e,t)||!1)}nullPickingColor(){return[0,0,0]}encodePickingColor(e,t=[]){return t[0]=e+1&255,t[1]=e+1>>8&255,t[2]=e+1>>8>>8&255,t}decodePickingColor(e){(0,ny.f)(e instanceof Uint8Array);let[t,i,o]=e;return t+256*i+65536*o-1}getNumInstances(){if(Number.isFinite(this.props.numInstances))return this.props.numInstances;if(this.state&&void 0!==this.state.numInstances)return this.state.numInstances;var e,t,i=this.props.data;if(null===(e=i)||"object"!=typeof e)throw Error("count(): argument not an object");if("function"==typeof i.count)return i.count();if(Number.isFinite(i.size))return i.size;if(Number.isFinite(i.length))return i.length;if(null!==(t=i)&&"object"==typeof t&&t.constructor===Object)return Object.keys(i).length;throw Error("count(): argument not a container")}getStartIndices(){return this.props.startIndices?this.props.startIndices:this.state&&this.state.startIndices?this.state.startIndices:null}getBounds(){return this.getAttributeManager()?.getBounds(["positions","instancePositions"])}getShaders(e){for(let t of(e=lO(e,{disableWarnings:!0,modules:this.context.defaultShaderModules}),this.props.extensions))e=lO(e,t.getShaders.call(this,t));return e}shouldUpdateState(e){return e.changeFlags.propsOrDataChanged}updateState(e){let t=this.getAttributeManager(),{dataChanged:i}=e.changeFlags;if(i&&t)if(Array.isArray(i))for(let e of i)t.invalidateAll(e);else t.invalidateAll();if(t){let{props:i}=e,o=this.internalState.hasPickingBuffer,r=Number.isInteger(i.highlightedObjectIndex)||!!i.pickable||i.extensions.some(e=>e.getNeedsPickingBuffer.call(this,e));if(o!==r){this.internalState.hasPickingBuffer=r;let e=lQ(t.attributes);e&&(r&&e.constant&&(e.constant=!1,t.invalidate(e.id)),e.value||r||(e.constant=!0,e.value=l0(t.attributes)?[0xffffff]:[0,0,0]))}}}finalizeState(e){for(let e of this.getModels())e.destroy();let t=this.getAttributeManager();t&&t.finalize(),this.context&&this.context.resourceManager.unsubscribe({consumerId:this.id}),this.internalState&&(this.internalState.uniformTransitions.clear(),this.internalState.finalize())}draw(e){for(let t of this.getModels())t.draw(e.renderPass)}getPickingInfo({info:e,mode:t,sourceLayer:i}){let{index:o}=e;return o>=0&&Array.isArray(this.props.data)&&(e.object=this.props.data[o]),e}raiseError(e,t){t&&(e=Error(`${t}: ${e.message}`,{cause:e})),this.props.onError?.(e)||this.context?.onError?.(e,this)}getNeedsRedraw(e={clearRedrawFlags:!1}){return this._getNeedsRedraw(e)}needsUpdate(){return!!this.internalState&&(this.internalState.needsUpdate||this.hasUniformTransition()||this.shouldUpdateState(this._getUpdateParams()))}hasUniformTransition(){return this.internalState?.uniformTransitions.active||!1}activateViewport(e){if(!this.internalState)return;let t=this.internalState.viewport;this.internalState.viewport=e,t&&lJ({oldViewport:t,viewport:e})||(this.setChangeFlags({viewportChanged:!0}),this.isComposite?this.needsUpdate()&&this.setNeedsUpdate():this._update())}invalidateAttribute(e="all"){let t=this.getAttributeManager();t&&("all"===e?t.invalidateAll():t.invalidate(e))}updateAttributes(e){let t=!1;for(let i in e)e[i].layoutChanged()&&(t=!0);for(let i of this.getModels())this._setModelAttributes(i,e,t)}_updateAttributes(){let e=this.getAttributeManager();if(!e)return;let t=this.props,i=this.getNumInstances(),o=this.getStartIndices();e.update({data:t.data,numInstances:i,startIndices:o,props:t,transitions:t.transitions,buffers:t.data.attributes,context:this});let r=e.getChangedAttributes({clearChangedFlags:!0});this.updateAttributes(r)}_updateAttributeTransition(){let e=this.getAttributeManager();e&&e.updateTransition()}_updateUniformTransition(){let{uniformTransitions:e}=this.internalState;if(e.active){let t=e.update(),i=Object.create(this.props);for(let e in t)Object.defineProperty(i,e,{value:t[e]});return i}return this.props}calculateInstancePickingColors(e,{numInstances:t}){if(e.constant)return;let i=Math.floor(lX.length/4);this.internalState.usesPickingColorCache=!0;let o=t>0&&0===lX[0];if(i<t||o){t>0xffffff&&iJ.f.warn("Layer has too many data objects. Picking might not be able to distinguish all objects.")();let e=Math.floor((lX=nb.f.allocate(lX,t,{size:4,copy:!0,maxCount:Math.max(t,0xffffff)})).length/4),r=[0,0,0],n=o?0:i;for(let t=n;t<e;t++)this.encodePickingColor(t,r),lX[4*t+0]=r[0],lX[4*t+1]=r[1],lX[4*t+2]=r[2],lX[4*t+3]=0}e.value=lX.subarray(0,4*t)}_setModelAttributes(e,t,i=!1){if(!Object.keys(t).length)return;let o=this.getAttributeManager();if(o?.hasBufferGroups())return void this._setGroupedModelAttributes(e,o,t);if(i){let i=this.getAttributeManager();e.setBufferLayout(i.getBufferLayouts(e)),t=i.getAttributes()}let r=e.userData?.excludeAttributes||{},n={},s={};for(let i in t){if(r[i])continue;let o=t[i].getValue();for(let r in o){let a=o[r];a instanceof no.f?t[i].settings.isIndexed?e.setIndexBuffer(a):n[r]=a:a&&(s[r]=a)}}e.setAttributes(n),e.setConstantAttributes(s)}_setGroupedModelAttributes(e,t,i){let o=e.userData?.excludeAttributes||{},r=t.getBufferGroupBindings(i,e,o);e.setBufferLayout(r.bufferLayouts);let n={...r.buffers},s={},a=t.getAttributes();for(let t in a){if(o[t]||r.groupedAttributeIds.has(t))continue;let i=a[t],l=i.getValue();for(let t in l){let o=l[t];o instanceof no.f?i.settings.isIndexed?e.setIndexBuffer(o):n[t]=o:o&&(s[t]=o)}}e.setAttributes(n),e.setConstantAttributes(s)}disablePickingIndex(e){let t=this.props.data;if(!("attributes"in t))return void this._disablePickingIndex(e);let i=this.getAttributeManager().attributes,o=l0(i),r=l2(i),n=o&&t.attributes&&t.attributes[o.id];if(n&&n.value){let i=n.value;for(let r=0;r<t.length;r++)i[o.getVertexOffset(r)]===e&&this._disablePickingIndex(r);return}let s=r&&t.attributes&&t.attributes[r.id];if(s&&s.value){let i=s.value,o=this.encodePickingColor(e);for(let e=0;e<t.length;e++){let t=r.getVertexOffset(e);i[t]===o[0]&&i[t+1]===o[1]&&i[t+2]===o[2]&&this._disablePickingIndex(e)}}else this._disablePickingIndex(e)}_disablePickingIndex(e){let t=this.getAttributeManager().attributes,i=l0(t);if(i){let t=i.getVertexOffset(e),o=new Uint32Array(i.getVertexOffset(e+1)-t);o.fill(0xffffff),i.buffer.write(o,t*o.BYTES_PER_ELEMENT);return}let o=l2(t);if(!o){var r;this.internalState&&(r=this.internalState.disabledPickingIndices,10===r.length?iJ.f.warn("pickMultipleObjects can only exclude 10 previously picked objects for layers without picking buffers")():r.push(e));return}let n=o.getVertexOffset(e),s=o.getVertexOffset(e+1);o.buffer.write(new Uint8Array(s-n),n)}restorePickingColors(){let e=this.getAttributeManager().attributes,t=lQ(e);if(!t){this.internalState&&(this.internalState.disabledPickingIndices.length=0);return}let i=l2(e);this.internalState.usesPickingColorCache&&i&&i.value.buffer!==lX.buffer&&(i.value=lX.subarray(0,i.value.length)),t.updateSubBuffer({startOffset:0})}_initialize(){(0,ny.f)(!this.internalState),os("layer.initialize",this);let e=this._getAttributeManager();for(let t of(this.internalState=new lY({attributeManager:e,layer:this}),this._clearChangeFlags(),this.state={},Object.defineProperty(this.state,"attributeManager",{get:()=>(iJ.f.deprecated("layer.state.attributeManager","layer.getAttributeManager()")(),e)}),this.internalState.uniformTransitions=new lA(this.context.timeline),this.internalState.onAsyncPropUpdated=this._onAsyncPropUpdated.bind(this),this.internalState.setAsyncProps(this.props),this.initializeState(this.context),this.props.extensions))t.initializeState.call(this,this.context,t);this.setChangeFlags({dataChanged:"init",propsChanged:"init",viewportChanged:!0,extensionsChanged:!0}),this._update()}_transferState(e){os("layer.matched",this,this===e);let{state:t,internalState:i}=e;this!==e&&(this.internalState=i,this.state=t,this.internalState.setAsyncProps(this.props),this._diffProps(this.props,this.internalState.getOldProps()))}_update(){let e=this.needsUpdate();if(os("layer.update",this,e),!e)return;this.context.stats.get("Layer updates").incrementCount();let t=this.props,i=this.context,o=this.internalState,r=i.viewport,n=this._updateUniformTransition();o.propsInTransition=n,i.viewport=o.viewport||r,this.props=n;try{let e=this._getUpdateParams(),t=this.getModels();if(i.device)this.updateState(e);else try{this.updateState(e)}catch(e){}for(let t of this.props.extensions)t.updateState.call(this,e,t);this.setNeedsRedraw(),this._updateAttributes();let o=this.getModels()[0]!==t[0];this._postUpdate(e,o)}finally{i.viewport=r,this.props=t,this._clearChangeFlags(),o.needsUpdate=!1,o.resetOldProps()}}_finalize(){for(let e of(os("layer.finalize",this),this.finalizeState(this.context),this.props.extensions))e.finalizeState.call(this,this.context,e)}_drawLayer({renderPass:e,shaderModuleProps:t=null,uniforms:i={},parameters:o={}}){this._updateAttributeTransition();let r=this.props,n=this.context;this.props=this.internalState.propsInTransition||r;try{t&&this.setShaderModuleProps(t);let{getPolygonOffset:r}=this.props,s=r&&r(i)||[0,0];n.device instanceof aw.WebGLDevice&&n.device.setParametersWebGL({polygonOffset:s});let a=n.device instanceof aw.WebGLDevice?null:function(e){let{blendConstant:t,...i}=e;return t?{pipelineParameters:i,renderPassParameters:{blendConstant:t}}:{pipelineParameters:i}}(o);if(function(e,t,i,o){for(let r of e)"webgpu"===r.device.type?(function(e,t){let i=t.props.framebuffer||(t.framebuffer??null);if(!i)return;let o=i.colorAttachments.map(e=>e?.texture?.format??null),r=i.depthStencilAttachment?.texture?.format;(!function(e,t){if(e===t)return!0;if(!e||!t||e.length!==t.length)return!1;for(let i=0;i<e.length;i++)if(e[i]!==t[i])return!1;return!0}(e.props.colorAttachmentFormats,o)||e.props.depthStencilAttachmentFormat!==r)&&(e.props.colorAttachmentFormats=o,e.props.depthStencilAttachmentFormat=r,e._setPipelineNeedsUpdate("attachment formats"))}(r,t),r.setParameters({...r.parameters,...o?.pipelineParameters})):r.setParameters(i)}(this.getModels(),e,o,a),n.device instanceof aw.WebGLDevice)n.device.withParametersWebGL(o,()=>{let r={renderPass:e,shaderModuleProps:t,uniforms:i,parameters:o,context:n};for(let e of this.props.extensions)e.draw.call(this,r,e);this.draw(r)});else{a?.renderPassParameters&&e.setParameters(a.renderPassParameters);let r={renderPass:e,shaderModuleProps:t,uniforms:i,parameters:o,context:n};for(let e of this.props.extensions)e.draw.call(this,r,e);this.draw(r)}}finally{this.props=r}}getChangeFlags(){return this.internalState?.changeFlags}setChangeFlags(e){if(!this.internalState)return;let{changeFlags:t}=this.internalState;for(let i in e)if(e[i]){let o=!1;if("dataChanged"===i){let r=e[i],n=t[i];r&&Array.isArray(n)&&(t.dataChanged=Array.isArray(r)?n.concat(r):r,o=!0)}t[i]||(t[i]=e[i],o=!0),o&&os("layer.changeFlag",this,i,e)}let i=!!(t.dataChanged||t.updateTriggersChanged||t.propsChanged||t.extensionsChanged);t.propsOrDataChanged=i,t.somethingChanged=i||t.viewportChanged||t.stateChanged}_clearChangeFlags(){this.internalState.changeFlags={dataChanged:!1,propsChanged:!1,updateTriggersChanged:!1,viewportChanged:!1,stateChanged:!1,extensionsChanged:!1,propsOrDataChanged:!1,somethingChanged:!1}}_diffProps(e,t){let i,o,r,n=(i=lI({newProps:e,oldProps:t,propTypes:e[i9],ignoreProps:{data:null,updateTriggers:null,extensions:null,transitions:null}}),o=function(e,t){if(null===t)return"oldProps is null, initial diff";let i=!1,{dataComparator:o,_dataDiff:r}=e;return o?o(e.data,t.data)||(i="Data comparator detected a change"):e.data!==t.data&&(i="A new data container was supplied"),i&&r&&(i=r(e.data,t.data)||i),i}(e,t),r=!1,o||(r=function(e,t){if(null===t||"all"in e.updateTriggers&&lR(e,t,"all"))return{all:!0};let i={},o=!1;for(let r in e.updateTriggers)"all"!==r&&lR(e,t,r)&&(i[r]=!0,o=!0);return!!o&&i}(e,t)),{dataChanged:o,propsChanged:i,updateTriggersChanged:r,extensionsChanged:function(e,t){if(null===t)return!0;let i=t.extensions,{extensions:o}=e;if(o===i)return!1;if(!i||!o||o.length!==i.length)return!0;for(let e=0;e<o.length;e++)if(!o[e].equals(i[e]))return!0;return!1}(e,t),transitionsChanged:function(e,t){if(!e.transitions)return!1;let i={},o=e[i9],r=!1;for(let n in e.transitions){let s=o[n],a=s&&s.type;("number"===a||"color"===a||"array"===a)&&lT(e[n],t[n],s)&&(i[n]=!0,r=!0)}return!!r&&i}(e,t)});if(n.updateTriggersChanged)for(let e in n.updateTriggersChanged)n.updateTriggersChanged[e]&&this.invalidateAttribute(e);if(n.transitionsChanged)for(let i in n.transitionsChanged)this.internalState.uniformTransitions.add(i,t[i],e[i],e.transitions?.[i]);return this.setChangeFlags(n)}validateProps(){!function(e){let t=e[i9];for(let i in t){let o=t[i],{validate:r}=o;if(r&&!r(e[i],o))throw Error(`Invalid prop ${i}: ${e[i]}`)}}(this.props)}updateAutoHighlight(e){this.props.autoHighlight&&!Number.isInteger(this.props.highlightedObjectIndex)&&this._updateAutoHighlight(e)}_updateAutoHighlight(e){let t={highlightedObjectColor:e.picked?e.color:null},{highlightColor:i}=this.props;e.picked&&"function"==typeof i&&(t.highlightColor=i(e)),this.setShaderModuleProps({picking:t}),this.setNeedsRedraw()}_getAttributeManager(){let e=this.context;return new lb(e.device,{id:this.props.id,stats:e.stats,timeline:e.timeline})}_postUpdate(e,t){let{props:i,oldProps:o}=e,r=this.state.model;r?.isInstanced&&r.setInstanceCount(this.getNumInstances());let{autoHighlight:n,highlightedObjectIndex:s,highlightColor:a}=i;if(t||o.autoHighlight!==n||o.highlightedObjectIndex!==s||o.highlightColor!==a){let e={};Array.isArray(a)&&(e.highlightColor=a),(t||o.autoHighlight!==n||s!==o.highlightedObjectIndex)&&(e.highlightedObjectColor=Number.isFinite(s)&&s>=0?this.encodePickingColor(s):null),this.setShaderModuleProps({picking:e})}}_getUpdateParams(){return{props:this.props,oldProps:this.internalState.getOldProps(),context:this.context,changeFlags:this.internalState.changeFlags}}_getNeedsRedraw(e){if(!this.internalState)return!1;let t=!1;t=this.internalState.needsRedraw&&this.id;let i=this.getAttributeManager(),o=!!i&&i.getNeedsRedraw(e);if(t=t||o)for(let e of this.props.extensions)e.onNeedsRedraw.call(this,e);return this.internalState.needsRedraw=this.internalState.needsRedraw&&!e.clearRedrawFlags,t}_onAsyncPropUpdated(){this._diffProps(this.props,this.internalState.getOldProps()),this.setNeedsUpdate()}}l1.defaultProps=l3,l1.layerName="Layer";let l4=l1;class l6 extends l4{get isComposite(){return!0}get isDrawable(){return!1}get isLoaded(){return super.isLoaded&&this.getSubLayers().every(e=>e.isLoaded)}getSubLayers(){return this.internalState&&this.internalState.subLayers||[]}initializeState(e){}setState(e){super.setState(e),this.setNeedsUpdate()}getPickingInfo({info:e}){let{object:t}=e;return t&&t.__source&&t.__source.parent&&t.__source.parent.id===this.id&&(e.object=t.__source.object,e.index=t.__source.index),e}filterSubLayer(e){return!0}shouldRenderSubLayer(e,t){return t&&t.length}getSubLayerClass(e,t){let{_subLayerProps:i}=this.props;return i&&i[e]&&i[e].type||t}getSubLayerRow(e,t,i){return e.__source={parent:this,object:t,index:i},e}getSubLayerAccessor(e){if("function"==typeof e){let t={index:-1,data:this.props.data,target:[]};return(i,o)=>i&&i.__source?(t.index=i.__source.index,e(i.__source.object,t)):e(i,o)}return e}getSubLayerProps(e={}){let{opacity:t,pickable:i,visible:o,parameters:r,getPolygonOffset:n,highlightedObjectIndex:s,autoHighlight:a,highlightColor:l,coordinateSystem:c,coordinateOrigin:u,wrapLongitude:d,positionFormat:f,modelMatrix:p,extensions:h,fetch:g,operation:m,_subLayerProps:v}=this.props,_={id:"",updateTriggers:{},opacity:t,pickable:i,visible:o,parameters:r,getPolygonOffset:n,highlightedObjectIndex:s,autoHighlight:a,highlightColor:l,coordinateSystem:c,coordinateOrigin:u,wrapLongitude:d,positionFormat:f,modelMatrix:p,extensions:h,fetch:g,operation:m},y=v&&e.id&&v[e.id],x=y&&y.updateTriggers,b=e.id||"sublayer";if(y){let t=this.props[i9],i=e.type?e.type._propTypes:{};for(let e in y){let o=i[e]||t[e];o&&"accessor"===o.type&&(y[e]=this.getSubLayerAccessor(y[e]))}}for(let t of(Object.assign(_,e,y),_.id=`${this.props.id}-${b}`,_.updateTriggers={all:this.props.updateTriggers?.all,...e.updateTriggers,...x},h)){let e=t.getSubLayerProps.call(this,t);e&&Object.assign(_,e,{updateTriggers:Object.assign(_.updateTriggers,e.updateTriggers)})}return _}_updateAutoHighlight(e){for(let t of this.getSubLayers())t.updateAutoHighlight(e)}_getAttributeManager(){return null}_postUpdate(e,t){let i=this.internalState.subLayers,o=!i||this.needsUpdate();for(let e of(o&&(i=oa(this.renderLayers(),Boolean),this.internalState.subLayers=i),os("compositeLayer.renderLayers",this,o,i),i))e.parent=this}}l6.layerName="CompositeLayer";let l5=l6;var l8=e.i(216582);let l9=new Uint32Array([0,2,1,0,3,2]),l7=new Float32Array([0,1,0,0,1,0,1,1]),ce=`\
layout(std140) uniform bitmapUniforms {
  vec4 bounds;
  float coordinateConversion;
  float desaturate;
  vec3 tintColor;
  vec4 transparentColor;
} bitmap;
`,ct={name:"bitmap",source:`
struct BitmapUniforms {
  bounds: vec4<f32>,
  coordinateConversion: f32,
  desaturate: f32,
  tintColor: vec3<f32>,
  transparentColor: vec4<f32>,
};

@group(0) @binding(auto) var<uniform> bitmap: BitmapUniforms;
@group(0) @binding(auto) var bitmapTexture: texture_2d<f32>;
@group(0) @binding(auto) var bitmapTextureSampler: sampler;
`,vs:ce,fs:ce,uniformTypes:{bounds:"vec4<f32>",coordinateConversion:"f32",desaturate:"f32",tintColor:"vec3<f32>",transparentColor:"vec4<f32>"}},ci=`\
struct Attributes {
  @location(0) positions: vec3<f32>,
  @location(1) positions64Low: vec3<f32>,
  @location(2) texCoords: vec2<f32>,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vTexCoord: vec2<f32>,
  @location(1) vTexPos: vec2<f32>,
  @location(2) pickingColor: vec3<f32>,
  @location(3) pickingDepth: f32,
};

// from degrees to Web Mercator
fn lnglat_to_mercator(lnglat: vec2<f32>) -> vec2<f32> {
  let x = lnglat.x;
  let y = clamp(lnglat.y, -89.9, 89.9);
  return vec2<f32>(
    radians(x) + PI,
    PI + log(tan(PI * 0.25 + radians(y) * 0.5))
  ) * WORLD_SCALE;
}

// from Web Mercator to degrees
fn mercator_to_lnglat(xy: vec2<f32>) -> vec2<f32> {
  let position = xy / WORLD_SCALE;
  return degrees(vec2<f32>(
    position.x - PI,
    atan(exp(position.y - PI)) * 2.0 - PI * 0.5
  ));
}

fn color_desaturate(colorValue: vec3<f32>) -> vec3<f32> {
  let luminance = (colorValue.r + colorValue.g + colorValue.b) * 0.333333333;
  return mix(colorValue, vec3<f32>(luminance), bitmap.desaturate);
}

fn color_tint(colorValue: vec3<f32>) -> vec3<f32> {
  return colorValue * bitmap.tintColor;
}

fn apply_opacity(colorValue: vec3<f32>, alpha: f32) -> vec4<f32> {
  if (bitmap.transparentColor.a == 0.0) {
    return vec4<f32>(colorValue, alpha);
  }
  let blendedAlpha = alpha + bitmap.transparentColor.a * (1.0 - alpha);
  let highLightRatio = alpha / blendedAlpha;
  let blendedRGB = mix(bitmap.transparentColor.rgb, colorValue, highLightRatio);
  return vec4<f32>(blendedRGB, blendedAlpha);
}

fn getUV(position: vec2<f32>) -> vec2<f32> {
  return vec2<f32>(
    (position.x - bitmap.bounds[0]) / (bitmap.bounds[2] - bitmap.bounds[0]),
    (position.y - bitmap.bounds[3]) / (bitmap.bounds[1] - bitmap.bounds[3])
  );
}

// Pack the top 12 bits of two normalized floats into three 8-bit values.
fn packUVsIntoRGB(uv: vec2<f32>) -> vec3<f32> {
  let uv8bit = floor(uv * 256.0);
  let uvFraction = fract(uv * 256.0);
  let uvFraction4bit = floor(uvFraction * 16.0);
  let fractions = uvFraction4bit.x + uvFraction4bit.y * 16.0;
  return vec3<f32>(uv8bit, fractions) / 255.0;
}

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var output: Varyings;
  geometry.worldPosition = attributes.positions;
  geometry.uv = attributes.texCoords;
  geometry.pickingColor = picking_getPickingColorFromIndex(0u);

  let projectedPosition = project_position_to_clipspace_and_commonspace(
    attributes.positions,
    attributes.positions64Low,
    vec3<f32>(0.0)
  );
  geometry.position = projectedPosition.commonPosition;
  output.position = projectedPosition.clipPosition;
  output.vTexCoord = attributes.texCoords;
  output.vTexPos = vec2<f32>(0.0);
  output.pickingColor = geometry.pickingColor;
  output.pickingDepth = output.position.z / output.position.w;

  if (bitmap.coordinateConversion < -0.5) {
    output.vTexPos = geometry.position.xy + project.commonOrigin.xy;
  } else if (bitmap.coordinateConversion > 0.5) {
    output.vTexPos = geometry.worldPosition.xy;
  }

  return output;
}

@fragment
fn fragmentMain(input: Varyings) -> @location(0) vec4<f32> {
  var uv = input.vTexCoord;
  if (bitmap.coordinateConversion < -0.5) {
    uv = getUV(mercator_to_lnglat(input.vTexPos));
  } else if (bitmap.coordinateConversion > 0.5) {
    uv = getUV(lnglat_to_mercator(input.vTexPos));
  }

  let bitmapColor = textureSample(bitmapTexture, bitmapTextureSampler, uv);
  var fragColor = apply_opacity(
    color_tint(color_desaturate(bitmapColor.rgb)),
    bitmapColor.a * layer.opacity
  );

  geometry.uv = uv;

  if (picking.isActive > 0.5) {
    if (picking.isAttribute > 0.5) {
      return vec4<f32>(input.pickingDepth, 0.0, 0.0, 1.0);
    }
    return vec4<f32>(packUVsIntoRGB(uv), 1.0);
  }

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(input.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  return deckgl_premultiplied_alpha(fragColor);
}
`,co=`\
#version 300 es
#define SHADER_NAME bitmap-layer-vertex-shader

in vec2 texCoords;
in vec3 positions;
in vec3 positions64Low;

out vec2 vTexCoord;
out vec2 vTexPos;

const vec3 pickingColor = vec3(1.0, 0.0, 0.0);

void main(void) {
  geometry.worldPosition = positions;
  geometry.uv = texCoords;
  geometry.pickingColor = pickingColor;

  gl_Position = project_position_to_clipspace(positions, positions64Low, vec3(0.0), geometry.position);
  DECKGL_FILTER_GL_POSITION(gl_Position, geometry);

  vTexCoord = texCoords;

  if (bitmap.coordinateConversion < -0.5) {
    vTexPos = geometry.position.xy + project.commonOrigin.xy;
  } else if (bitmap.coordinateConversion > 0.5) {
    vTexPos = geometry.worldPosition.xy;
  }

  vec4 color = vec4(0.0);
  DECKGL_FILTER_COLOR(color, geometry);
}
`,cr=`
vec3 packUVsIntoRGB(vec2 uv) {
  // Extract the top 8 bits. We want values to be truncated down so we can add a fraction
  vec2 uv8bit = floor(uv * 256.);

  // Calculate the normalized remainders of u and v parts that do not fit into 8 bits
  // Scale and clamp to 0-1 range
  vec2 uvFraction = fract(uv * 256.);
  vec2 uvFraction4bit = floor(uvFraction * 16.);

  // Remainder can be encoded in blue channel, encode as 4 bits for pixel coordinates
  float fractions = uvFraction4bit.x + uvFraction4bit.y * 16.;

  return vec3(uv8bit, fractions) / 255.;
}
`,cn=`\
#version 300 es
#define SHADER_NAME bitmap-layer-fragment-shader

#ifdef GL_ES
precision highp float;
#endif

uniform sampler2D bitmapTexture;

in vec2 vTexCoord;
in vec2 vTexPos;

out vec4 fragColor;

/* projection utils */
const float TILE_SIZE = 512.0;
const float PI = 3.1415926536;
const float WORLD_SCALE = TILE_SIZE / PI / 2.0;

// from degrees to Web Mercator
vec2 lnglat_to_mercator(vec2 lnglat) {
  float x = lnglat.x;
  float y = clamp(lnglat.y, -89.9, 89.9);
  return vec2(
    radians(x) + PI,
    PI + log(tan(PI * 0.25 + radians(y) * 0.5))
  ) * WORLD_SCALE;
}

// from Web Mercator to degrees
vec2 mercator_to_lnglat(vec2 xy) {
  xy /= WORLD_SCALE;
  return degrees(vec2(
    xy.x - PI,
    atan(exp(xy.y - PI)) * 2.0 - PI * 0.5
  ));
}
/* End projection utils */

// apply desaturation
vec3 color_desaturate(vec3 color) {
  float luminance = (color.r + color.g + color.b) * 0.333333333;
  return mix(color, vec3(luminance), bitmap.desaturate);
}

// apply tint
vec3 color_tint(vec3 color) {
  return color * bitmap.tintColor;
}

// blend with background color
vec4 apply_opacity(vec3 color, float alpha) {
  if (bitmap.transparentColor.a == 0.0) {
    return vec4(color, alpha);
  }
  float blendedAlpha = alpha + bitmap.transparentColor.a * (1.0 - alpha);
  float highLightRatio = alpha / blendedAlpha;
  vec3 blendedRGB = mix(bitmap.transparentColor.rgb, color, highLightRatio);
  return vec4(blendedRGB, blendedAlpha);
}

vec2 getUV(vec2 pos) {
  return vec2(
    (pos.x - bitmap.bounds[0]) / (bitmap.bounds[2] - bitmap.bounds[0]),
    (pos.y - bitmap.bounds[3]) / (bitmap.bounds[1] - bitmap.bounds[3])
  );
}

${cr}

void main(void) {
  vec2 uv = vTexCoord;
  if (bitmap.coordinateConversion < -0.5) {
    vec2 lnglat = mercator_to_lnglat(vTexPos);
    uv = getUV(lnglat);
  } else if (bitmap.coordinateConversion > 0.5) {
    vec2 commonPos = lnglat_to_mercator(vTexPos);
    uv = getUV(commonPos);
  }
  vec4 bitmapColor = texture(bitmapTexture, uv);

  fragColor = apply_opacity(color_tint(color_desaturate(bitmapColor.rgb)), bitmapColor.a * layer.opacity);

  geometry.uv = uv;
  DECKGL_FILTER_COLOR(fragColor, geometry);

  if (bool(picking.isActive) && !bool(picking.isAttribute)) {
    // Since instance information is not used, we can use picking color for pixel index
    fragColor.rgb = packUVsIntoRGB(uv);
  }
}
`;class cs extends l4{getShaders(){return super.getShaders({vs:co,fs:cn,source:ci,modules:[ia,ij,i1,ct]})}initializeState(){this.getAttributeManager().add({indices:{size:1,isIndexed:!0,update:e=>e.value=this.state.mesh.indices,noAlloc:!0},positions:{size:3,type:"float64",fp64:this.use64bitPositions(),update:e=>e.value=this.state.mesh.positions,noAlloc:!0},texCoords:{size:2,update:e=>e.value=this.state.mesh.texCoords,noAlloc:!0}})}updateState({props:e,oldProps:t,changeFlags:i}){let o=this.getAttributeManager();if(i.extensionsChanged&&(this.state.model?.destroy(),this.state.model=this._getModel(),o.invalidateAll()),e.bounds!==t.bounds){let e=this.state.mesh,t=this._createMesh();for(let i in this.state.model.setVertexCount(t.vertexCount),t)e&&e[i]!==t[i]&&o.invalidate(i);this.setState({mesh:t,...this._getCoordinateUniforms()})}else e._imageCoordinateSystem!==t._imageCoordinateSystem&&this.setState(this._getCoordinateUniforms())}getPickingInfo(e){let{image:t}=this.props,i=e.info;if(!i.color||!t)return i.bitmap=null,i;let{width:o,height:r}=t;i.index=0;let n=function(e){let[t,i,o]=e;return[(t+(15&o)/16)/256,(i+(240&o)/256)/256]}(i.color);return i.bitmap={size:{width:o,height:r},uv:n,pixel:[Math.floor(n[0]*o),Math.floor(n[1]*r)]},i}disablePickingIndex(){this.setState({disablePicking:!0})}restorePickingColors(){this.setState({disablePicking:!1})}_updateAutoHighlight(e){super._updateAutoHighlight({...e,color:this.encodePickingColor(0)})}_createMesh(){let{bounds:e}=this.props,t=e;return cl(e)&&(t=[[e[0],e[1]],[e[0],e[3]],[e[2],e[3]],[e[2],e[1]]]),function(e,t){if(!t){var i,o,r,n=e;let t=new Float64Array(12);for(let e=0;e<n.length;e++)t[3*e+0]=n[e][0],t[3*e+1]=n[e][1],t[3*e+2]=n[e][2]||0;return{vertexCount:6,positions:t,indices:l9,texCoords:l7}}let s=Math.max(Math.abs(e[0][0]-e[3][0]),Math.abs(e[1][0]-e[2][0])),a=Math.max(Math.abs(e[1][1]-e[0][1]),Math.abs(e[2][1]-e[3][1])),l=Math.ceil(s/t)+1,c=Math.ceil(a/t)+1,u=(l-1)*(c-1)*6,d=new Uint32Array(u),f=new Float32Array(l*c*2),p=new Float64Array(l*c*3),h=0,g=0;for(let t=0;t<l;t++){let n=t/(l-1);for(let s=0;s<c;s++){let a=s/(c-1),l=(i=e,o=n,r=a,(0,sm.h)((0,sm.h)(i[0],i[1],r),(0,sm.h)(i[3],i[2],r),o));p[3*h+0]=l[0],p[3*h+1]=l[1],p[3*h+2]=l[2]||0,f[2*h+0]=n,f[2*h+1]=1-a,t>0&&s>0&&(d[g++]=h-c,d[g++]=h-c-1,d[g++]=h-1,d[g++]=h-c,d[g++]=h-1,d[g++]=h),h++}}return{vertexCount:u,positions:p,indices:d,texCoords:f}}(t,this.context.viewport.resolution)}_getModel(){let e="webgpu"===this.context.device.type?this.getAttributeManager().getBufferLayouts({isInstanced:!1}).filter(e=>"indices"!==e.name):this.getAttributeManager().getBufferLayouts();return new l8.f(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:e,topology:"triangle-list",isInstanced:!1})}draw(e){let{shaderModuleProps:t}=e,{model:i,coordinateConversion:o,bounds:r,disablePicking:n}=this.state,{image:s,desaturate:a,transparentColor:l,tintColor:c}=this.props;if((!t.picking.isActive||!n)&&s&&i){let e={bitmapTexture:s,bounds:r,coordinateConversion:o,desaturate:a,tintColor:c.slice(0,3).map(e=>e/255),transparentColor:l.map(e=>e/255)};i.shaderInputs.setProps({bitmap:e}),i.draw(this.context.renderPass)}}_getCoordinateUniforms(){let{_imageCoordinateSystem:e}=this.props;if("default"!==e){let{bounds:t}=this.props;if(!cl(t))throw Error("_imageCoordinateSystem only supports rectangular bounds");let i=this.context.viewport.resolution?"lnglat":"cartesian";if("lnglat"==(e="lnglat"===e?"lnglat":"cartesian")&&"cartesian"===i)return{coordinateConversion:-1,bounds:t};if("cartesian"===e&&"lnglat"===i){let e=(0,iF.t)([t[0],t[1]]),i=(0,iF.t)([t[2],t[3]]);return{coordinateConversion:1,bounds:[e[0],e[1],i[0],i[1]]}}}return{coordinateConversion:0,bounds:[0,0,0,0]}}}cs.layerName="BitmapLayer",cs.defaultProps={image:{type:"image",value:null,async:!0},bounds:{type:"array",value:[1,0,0,1],compare:!0},_imageCoordinateSystem:"default",desaturate:{type:"number",min:0,max:1,value:0},transparentColor:{type:"color",value:[0,0,0,0]},tintColor:{type:"color",value:[255,255,255]},textureParameters:{type:"object",ignore:!0,value:null}};let ca=cs;function cl(e){return Number.isFinite(e[0])}let cc=V.Z[eh.f.COUNTRY],cu=V.Z[eh.f.REGION],cd=[-180,-85.051129,180,85.051129],cf=[[-180,-90,5e4],[-180,90,5e4],[180,90,5e4],[180,-90,5e4]],cp=[{seed:6221057,repeats:2,baseCells:4,coverage:.42,opacity:.18,driftDegPerSec:.5,tint:[198,210,234]},{seed:6221058,repeats:3,baseCells:8,coverage:.58,opacity:.11,driftDegPerSec:.9,tint:[226,233,247]}],ch=e=>e*e*(3-2*e),cg=(e,t,i)=>e+(t-e)*i,cm=null;function cv(){if(cm)return cm;let e=new Uint8Array(524288);return cp.forEach((t,i)=>{let o=function(e,t){let i,o=(i=e>>>0,()=>{let e=Math.imul((i=i+0x6d2b79f5>>>0)^i>>>15,1|i);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/0x100000000}),r=new Float32Array(262144),n=1,s=t;for(let e=0;e<5&&s<=512;e++)!function(e,t,i,o){let r=new Float32Array(t*t);for(let e=0;e<r.length;e++)r[e]=o();let n=t/512;for(let o=0;o<512;o++){let s=o*n,a=Math.floor(s),l=ch(s-a),c=a%t*t,u=(a+1)%t*t,d=512*o;for(let o=0;o<512;o++){let s=o*n,a=Math.floor(s),f=ch(s-a),p=a%t,h=(a+1)%t,g=cg(r[c+p],r[c+h],f),m=cg(r[u+p],r[u+h],f);e[d+o]+=cg(g,m,l)*i}}}(r,s,n,o),n*=.5,s*=2;let a=1/0,l=-1/0;for(let e=0;e<r.length;e++)r[e]<a&&(a=r[e]),r[e]>l&&(l=r[e]);let c=l-a;if(c>0)for(let e=0;e<r.length;e++)r[e]=(r[e]-a)/c;return r}(t.seed,t.baseCells),r=1-t.coverage;for(let n=0;n<o.length;n++){let s=Math.max(0,(o[n]-t.coverage)/r);e[2*n+i]=Math.round(255*ch(Math.min(1,s)))}}),cm=e,e}function c_(){return null!==cm}let cy={name:"cloud",vs:`\
layout(std140) uniform cloudUniforms {
  vec4 tintLow;
  vec4 tintHigh;
  vec2 scale;
  vec2 offset;
  vec2 spin;
  vec2 planarScale;
  float globe;
} cloud;

out vec3 vCloudSphereLow;
out vec3 vCloudSphereHigh;
`,fs:`\
layout(std140) uniform cloudUniforms {
  vec4 tintLow;
  vec4 tintHigh;
  vec2 scale;
  vec2 offset;
  vec2 spin;
  vec2 planarScale;
  float globe;
} cloud;

in vec3 vCloudSphereLow;
in vec3 vCloudSphereHigh;
`,inject:{"vs:#main-end":`
  float cloudLat = radians(positions.y);
  vec2 cloudLng = radians(positions.x) - cloud.spin;
  vCloudSphereLow = vec3(cos(cloudLat) * cos(cloudLng.x), cos(cloudLat) * sin(cloudLng.x), sin(cloudLat));
  vCloudSphereHigh = vec3(cos(cloudLat) * cos(cloudLng.y), cos(cloudLat) * sin(cloudLng.y), sin(cloudLat));
`},uniformTypes:{tintLow:"vec4<f32>",tintHigh:"vec4<f32>",scale:"vec2<f32>",offset:"vec2<f32>",spin:"vec2<f32>",planarScale:"vec2<f32>",globe:"f32"}},cx=`\
#version 300 es
#define SHADER_NAME cloud-layer-fragment-shader

#ifdef GL_ES
precision highp float;
#endif

uniform sampler2D bitmapTexture;

in vec2 vTexCoord;

out vec4 fragColor;

vec4 cloud_triplanar(vec3 sphere, float planarScale) {
  vec3 n = normalize(sphere);
  vec3 w = pow(abs(n), vec3(4.0));
  w /= w.x + w.y + w.z;
  vec3 p = n * planarScale;
  return texture(bitmapTexture, p.yz) * w.x +
    texture(bitmapTexture, p.xz) * w.y +
    texture(bitmapTexture, p.xy) * w.z;
}

void main(void) {
  float low;
  float high;
  if (cloud.globe > 0.5) {
    low = cloud_triplanar(vCloudSphereLow, cloud.planarScale.x).r;
    high = cloud_triplanar(vCloudSphereHigh, cloud.planarScale.y).g;
  } else {
    low = texture(bitmapTexture, vTexCoord * cloud.scale.x - vec2(cloud.offset.x, 0.0)).r;
    high = texture(bitmapTexture, vTexCoord * cloud.scale.y - vec2(cloud.offset.y, 0.0)).g;
  }

  // High sheet over low sheet, unpremultiplied out like any deck layer.
  float lowAlpha = low * cloud.tintLow.a;
  float highAlpha = high * cloud.tintHigh.a;
  float alpha = highAlpha + lowAlpha * (1.0 - highAlpha);
  vec3 color = alpha > 0.0
    ? (cloud.tintHigh.rgb * highAlpha + cloud.tintLow.rgb * lowAlpha * (1.0 - highAlpha)) / alpha
    : cloud.tintLow.rgb;
  fragColor = vec4(color, alpha * layer.opacity);

  geometry.uv = vTexCoord;
  DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,cb=0,cw=null,[cP,cC]=cp,cS=e=>[e.tint[0]/255,e.tint[1]/255,e.tint[2]/255,e.opacity],cL={tintLow:cS(cP),tintHigh:cS(cC),scale:[cP.repeats,cC.repeats],planarScale:[cP.repeats/(2*Math.PI),cC.repeats/(2*Math.PI)]},cM=e=>cb*e.driftDegPerSec%360,cE=(e,t)=>t*e.repeats/360%1;class cA extends ca{static layerName="CloudSheetsLayer";static defaultProps={...ca.defaultProps,globe:!1};getShaders(){let e=super.getShaders();return{...e,fs:cx,modules:[...e.modules,cy]}}draw(e){let{globe:t}=this.props;if(t!==!!this.context.viewport.resolution)return;let i=cM(cP),o=cM(cC);this.state.model?.shaderInputs.setProps({cloud:{...cL,offset:[cE(cP,i),cE(cC,o)],spin:[i*Math.PI/180,o*Math.PI/180],globe:+!!t}}),super.draw(e)}}let cI={depthTest:!1},cT={depthTest:!0,depthMask:!1};class cR extends l5{static layerName="CloudLayer";initializeState(){var e,t;let i;this.setState({texture:(e=this.context.device,t=cv(),i=e.createTexture({data:t,width:512,height:512,format:"rg8unorm",mipLevels:e.getMipLevelCount(512,512),sampler:{minFilter:"linear",magFilter:"linear",mipmapFilter:"linear",addressModeU:"repeat",addressModeV:"repeat"}}),"webgl"===e.type?i.generateMipmapsWebGL():"webgpu"===e.type&&e.generateMipmapsWebGPU(i),i)}),cm=null,cw=this.context.layerManager}shouldUpdateState({changeFlags:e}){return e.propsOrDataChanged||e.viewportChanged}finalizeState(e){super.finalizeState(e),this.state.texture?.destroy(),cw===e.layerManager&&(cw=null)}renderLayers(){var e;let{viewport:t}=this.context,i=!!t.resolution,{latitude:o=0}=t,r=(e=i?(0,H.i)(t.zoom,o,!0):t.zoom)<=cc?1:e>=cu?0:1-(e-cc)/(cu-cc);return r<=0?[]:new cA(this.getSubLayerProps({id:i?"sheets-globe":"sheets-flat",image:this.state.texture,bounds:i?cf:cd,globe:i,opacity:r,pickable:!1,parameters:i?cT:cI}))}}let cO=`\
layout(std140) uniform arcUniforms {
  bool greatCircle;
  bool useShortestPath;
  float numSegments;
  float widthScale;
  float widthMinPixels;
  float widthMaxPixels;
  highp int widthUnits;
} arc;
`,ck={name:"arc",source:`\
struct ArcUniforms {
  greatCircle: f32,
  useShortestPath: f32,
  numSegments: f32,
  widthScale: f32,
  widthMinPixels: f32,
  widthMaxPixels: f32,
  widthUnits: i32,
};

@group(0) @binding(auto) var<uniform> arc: ArcUniforms;
`,vs:cO,fs:cO,uniformTypes:{greatCircle:"f32",useShortestPath:"f32",numSegments:"f32",widthScale:"f32",widthMinPixels:"f32",widthMaxPixels:"f32",widthUnits:"i32"}},cz=`\
const ZERO_OFFSET: vec3<f32> = vec3<f32>(0.0, 0.0, 0.0);

struct Attributes {
  @location(0) instanceSourcePositions: vec3<f32>,
  @location(1) instanceSourcePositions64Low: vec3<f32>,
  @location(2) instanceTargetPositions: vec3<f32>,
  @location(3) instanceTargetPositions64Low: vec3<f32>,
  @location(4) instanceSourceColors: vec4<f32>,
  @location(5) instanceTargetColors: vec4<f32>,
  @location(6) instanceWidths: f32,
  @location(7) instanceHeights: f32,
  @location(8) instanceTilts: f32,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) color: vec4<f32>,
  @location(1) uv: vec2<f32>,
  @location(2) pickingColor: vec3<f32>,
  @location(3) isValid: f32,
};

fn paraboloid(
  distance: f32,
  sourceZ: f32,
  targetZ: f32,
  ratio: f32,
  height: f32
) -> f32 {
  let deltaZ = targetZ - sourceZ;
  let dh = distance * height;
  if (dh == 0.0) {
    return sourceZ + deltaZ * ratio;
  }
  let unitZ = deltaZ / dh;
  let p2 = unitZ * unitZ + 1.0;
  let dir = select(0.0, 1.0, deltaZ <= 0.0);
  let z0 = mix(sourceZ, targetZ, dir);
  let r = mix(ratio, 1.0 - ratio, dir);
  return sqrt(max(r * (p2 - r), 0.0)) * dh + z0;
}

fn getExtrusionOffset(lineClipspace: vec2<f32>, side: f32, width: f32) -> vec2<f32> {
  var direction = normalize(lineClipspace * project.viewportSize);
  direction = vec2<f32>(-direction.y, direction.x);
  return direction * side * width / 2.0;
}

fn getSegmentRatio(index: f32) -> f32 {
  return smoothstep(0.0, 1.0, index / max(arc.numSegments - 1.0, 1.0));
}

fn interpolateFlat(
  source: vec3<f32>,
  targetPosition: vec3<f32>,
  ratio: f32,
  height: f32,
  tiltDegrees: f32
) -> vec3<f32> {
  let distance = length(source.xy - targetPosition.xy);
  let z = paraboloid(distance, source.z, targetPosition.z, ratio, height);
  let tiltAngle = radians(tiltDegrees);
  let tiltDirection = normalize(targetPosition.xy - source.xy);
  let tilt = vec2<f32>(-tiltDirection.y, tiltDirection.x) * z * sin(tiltAngle);
  return vec3<f32>(mix(source.xy, targetPosition.xy, ratio) + tilt, z * cos(tiltAngle));
}

// Great circle interpolation
// http://www.movable-type.co.uk/scripts/latlong.html
fn getAngularDistance(source: vec2<f32>, targetPosition: vec2<f32>) -> f32 {
  let sourceRadians = radians(source);
  let targetRadians = radians(targetPosition);
  let sinHalfDelta = sin((sourceRadians - targetRadians) / 2.0);
  let sinHalfDeltaSquared = sinHalfDelta * sinHalfDelta;
  let a = sinHalfDeltaSquared.y +
    cos(sourceRadians.y) * cos(targetRadians.y) * sinHalfDeltaSquared.x;
  return 2.0 * asin(sqrt(a));
}

fn interpolateGreatCircle(
  source: vec3<f32>,
  targetPosition: vec3<f32>,
  source3D: vec3<f32>,
  target3D: vec3<f32>,
  angularDistance: f32,
  ratio: f32,
  height: f32
) -> vec3<f32> {
  var longitudeLatitude: vec2<f32>;

  // If the angular distance is PI, use linear interpolation. Otherwise use spherical interpolation.
  if (abs(angularDistance - PI) < 0.001) {
    longitudeLatitude = (1.0 - ratio) * source.xy + ratio * targetPosition.xy;
  } else {
    let a = sin((1.0 - ratio) * angularDistance);
    let b = sin(ratio * angularDistance);
    let p = source3D.yxz * a + target3D.yxz * b;
    longitudeLatitude = degrees(vec2<f32>(
      atan2(p.y, -p.x),
      atan2(p.z, length(p.xy))
    ));
  }

  let z = paraboloid(
    angularDistance * EARTH_RADIUS,
    source.z,
    targetPosition.z,
    ratio,
    height
  );
  return vec3<f32>(longitudeLatitude, z);
}

@vertex
fn vertexMain(
  attributes: Attributes,
  @builtin(vertex_index) vertexIndex: u32,
  @builtin(instance_index) instanceIndex: u32
) -> Varyings {
  geometry.worldPosition = attributes.instanceSourcePositions;
  geometry.worldPositionAlt = attributes.instanceTargetPositions;

  let segmentIndex = f32(vertexIndex / 2u);
  let segmentSide = select(-1.0, 1.0, vertexIndex % 2u == 1u);
  var segmentRatio = getSegmentRatio(segmentIndex);
  let previousRatio = getSegmentRatio(max(0.0, segmentIndex - 1.0));
  var nextRatio = getSegmentRatio(min(arc.numSegments - 1.0, segmentIndex + 1.0));
  // If this is the first point, use next - current as direction.
  var indexDirection = select(-1.0, 1.0, segmentIndex <= 0.0);
  var isValid = 1.0;

  var currentClip: vec4<f32>;
  var nextClip: vec4<f32>;

  if (
    (arc.greatCircle != 0.0 || project.projectionMode == PROJECTION_MODE_GLOBE) &&
    project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT
  ) {
    let source = project_globe_(vec3<f32>(attributes.instanceSourcePositions.xy, 0.0));
    let targetPosition = project_globe_(vec3<f32>(attributes.instanceTargetPositions.xy, 0.0));
    let angularDistance = getAngularDistance(
      attributes.instanceSourcePositions.xy,
      attributes.instanceTargetPositions.xy
    );

    let previousPosition = interpolateGreatCircle(
      attributes.instanceSourcePositions,
      attributes.instanceTargetPositions,
      source,
      targetPosition,
      angularDistance,
      previousRatio,
      attributes.instanceHeights
    );
    var currentPosition = interpolateGreatCircle(
      attributes.instanceSourcePositions,
      attributes.instanceTargetPositions,
      source,
      targetPosition,
      angularDistance,
      segmentRatio,
      attributes.instanceHeights
    );
    var nextPosition = interpolateGreatCircle(
      attributes.instanceSourcePositions,
      attributes.instanceTargetPositions,
      source,
      targetPosition,
      angularDistance,
      nextRatio,
      attributes.instanceHeights
    );

    if (abs(currentPosition.x - previousPosition.x) > 180.0) {
      indexDirection = -1.0;
      isValid = 0.0;
    } else if (abs(currentPosition.x - nextPosition.x) > 180.0) {
      indexDirection = 1.0;
      isValid = 0.0;
    }
    nextPosition = select(nextPosition, previousPosition, indexDirection < 0.0);
    nextRatio = select(nextRatio, previousRatio, indexDirection < 0.0);

    if (isValid == 0.0) {
      // Split at the antimeridian.
      nextPosition.x += select(360.0, -360.0, nextPosition.x > 0.0);
      let ratio = (
        select(-180.0, 180.0, currentPosition.x > 0.0) - currentPosition.x
      ) / (nextPosition.x - currentPosition.x);
      currentPosition = mix(currentPosition, nextPosition, ratio);
      segmentRatio = mix(segmentRatio, nextRatio, ratio);
    }

    let currentPosition64Low = mix(
      attributes.instanceSourcePositions64Low,
      attributes.instanceTargetPositions64Low,
      segmentRatio
    );
    let nextPosition64Low = mix(
      attributes.instanceSourcePositions64Low,
      attributes.instanceTargetPositions64Low,
      nextRatio
    );
    let currentProjection = project_position_to_clipspace_and_commonspace(
      currentPosition,
      currentPosition64Low,
      ZERO_OFFSET
    );
    currentClip = currentProjection.clipPosition;
    nextClip = project_position_to_clipspace(nextPosition, nextPosition64Low, ZERO_OFFSET);
    geometry.position = currentProjection.commonPosition;
  } else {
    var sourceWorld = attributes.instanceSourcePositions;
    var targetWorld = attributes.instanceTargetPositions;
    if (arc.useShortestPath != 0.0) {
      sourceWorld.x = ((sourceWorld.x + 180.0) % 360.0) - 180.0;
      targetWorld.x = ((targetWorld.x + 180.0) % 360.0) - 180.0;
      let deltaLongitude = targetWorld.x - sourceWorld.x;
      if (deltaLongitude > 180.0) {
        targetWorld.x -= 360.0;
      }
      if (deltaLongitude < -180.0) {
        sourceWorld.x -= 360.0;
      }
    }

    let source = project_position_vec3_f64(
      sourceWorld,
      attributes.instanceSourcePositions64Low
    );
    let targetPosition = project_position_vec3_f64(
      targetWorld,
      attributes.instanceTargetPositions64Low
    );

    // Common x at longitude=-180.
    var antimeridianX = 0.0;
    if (arc.useShortestPath != 0.0) {
      if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET) {
        antimeridianX = -(project.coordinateOrigin.x + 180.0) / 360.0 * TILE_SIZE;
      }
      let thresholdRatio = (antimeridianX - source.x) / (targetPosition.x - source.x);
      if (previousRatio <= thresholdRatio && nextRatio > thresholdRatio) {
        isValid = 0.0;
        indexDirection = sign(segmentRatio - thresholdRatio);
        segmentRatio = thresholdRatio;
      }
    }

    nextRatio = select(nextRatio, previousRatio, indexDirection < 0.0);
    var currentPosition = interpolateFlat(
      source,
      targetPosition,
      segmentRatio,
      attributes.instanceHeights,
      attributes.instanceTilts
    );
    var nextPosition = interpolateFlat(
      source,
      targetPosition,
      nextRatio,
      attributes.instanceHeights,
      attributes.instanceTilts
    );

    if (arc.useShortestPath != 0.0 && nextPosition.x < antimeridianX) {
      currentPosition.x += TILE_SIZE;
      nextPosition.x += TILE_SIZE;
    }

    currentClip = project_common_position_to_clipspace(vec4<f32>(currentPosition, 1.0));
    nextClip = project_common_position_to_clipspace(vec4<f32>(nextPosition, 1.0));
    geometry.position = vec4<f32>(currentPosition, 1.0);
  }

  geometry.uv = vec2<f32>(segmentRatio, segmentSide);
  geometry.pickingColor = picking_getPickingColorFromIndex(instanceIndex);

  let widthPixels = clamp(
    project_unit_size_to_pixel(attributes.instanceWidths * arc.widthScale, arc.widthUnits),
    arc.widthMinPixels,
    arc.widthMaxPixels
  );
#ifdef ANTIALIASING
  var offset = getExtrusionOffset(
#else
  let offset = getExtrusionOffset(
#endif
    (nextClip.xy - currentClip.xy) * indexDirection,
    segmentSide,
    widthPixels
  );
#ifdef ANTIALIASING
  let halfWidthPixels = length(offset);
  if (halfWidthPixels > 0.0) {
    // Keep the declared edge at abs(uv.y) == 1 while rasterizing the outer half of the centered
    // one-device-pixel coverage ramp.
    let coverageScale = 1.0 + 0.5 / project.devicePixelRatio / halfWidthPixels;
    offset *= coverageScale;
    geometry.uv.y *= coverageScale;
  }
#endif

  var output: Varyings;
  output.position = currentClip + vec4<f32>(project_pixel_size_to_clipspace(offset), 0.0, 0.0);
  let color = mix(attributes.instanceSourceColors, attributes.instanceTargetColors, segmentRatio);
  output.color = vec4<f32>(color.rgb, color.a * layer.opacity);
  output.uv = geometry.uv;
  output.pickingColor = geometry.pickingColor;
  output.isValid = isValid;
  return output;
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
#ifdef ANTIALIASING
  let edgeCoord = abs(varyings.uv.y);
  let edgePixels = (1.0 - edgeCoord) / max(fwidth(edgeCoord), 1e-6);
#endif

  if (varyings.isValid == 0.0) {
    discard;
  }

#ifdef ANTIALIASING
  // Fragments outside the coverage ramp must not write depth or picking colors.
  if (edgePixels <= -SMOOTH_EDGE_RADIUS) {
    discard;
  }
#endif
  var color = varyings.color;
#ifdef ANTIALIASING
  // Feather one device pixel across the width. Arc segments meet lengthwise, so only soften the
  // two outer edges of the strip.
  color.a *= smoothedge(0.0, edgePixels);
#endif
  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(varyings.pickingColor)) {
      discard;
    }
    return vec4<f32>(varyings.pickingColor, 1.0);
  }
  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(varyings.pickingColor - highlightedObjectColor))) {
      let highlightAlpha = picking.highlightColor.a;
      let blendedAlpha = highlightAlpha + color.a * (1.0 - highlightAlpha);
      if (blendedAlpha > 0.0) {
        let highlightRatio = highlightAlpha / blendedAlpha;
        color = vec4<f32>(
          mix(color.rgb, picking.highlightColor.rgb, highlightRatio),
          blendedAlpha
        );
      }
    }
  }
  return deckgl_premultiplied_alpha(color);
}
`,cj=`\
#version 300 es
#define SHADER_NAME arc-layer-vertex-shader
in vec4 instanceSourceColors;
in vec4 instanceTargetColors;
in vec3 instanceSourcePositions;
in vec3 instanceSourcePositions64Low;
in vec3 instanceTargetPositions;
in vec3 instanceTargetPositions64Low;
in float instanceWidths;
in float instanceHeights;
in float instanceTilts;
out vec4 vColor;
out vec2 uv;
out float isValid;
float paraboloid(float distance, float sourceZ, float targetZ, float ratio) {
float deltaZ = targetZ - sourceZ;
float dh = distance * instanceHeights;
if (dh == 0.0) {
return sourceZ + deltaZ * ratio;
}
float unitZ = deltaZ / dh;
float p2 = unitZ * unitZ + 1.0;
float dir = step(deltaZ, 0.0);
float z0 = mix(sourceZ, targetZ, dir);
float r = mix(ratio, 1.0 - ratio, dir);
return sqrt(r * (p2 - r)) * dh + z0;
}
vec2 getExtrusionOffset(vec2 line_clipspace, float offset_direction, float width) {
vec2 dir_screenspace = normalize(line_clipspace * project.viewportSize);
dir_screenspace = vec2(-dir_screenspace.y, dir_screenspace.x);
return dir_screenspace * offset_direction * width / 2.0;
}
float getSegmentRatio(float index) {
return smoothstep(0.0, 1.0, index / (arc.numSegments - 1.0));
}
vec3 interpolateFlat(vec3 source, vec3 target, float segmentRatio) {
float distance = length(source.xy - target.xy);
float z = paraboloid(distance, source.z, target.z, segmentRatio);
float tiltAngle = radians(instanceTilts);
vec2 tiltDirection = normalize(target.xy - source.xy);
vec2 tilt = vec2(-tiltDirection.y, tiltDirection.x) * z * sin(tiltAngle);
return vec3(
mix(source.xy, target.xy, segmentRatio) + tilt,
z * cos(tiltAngle)
);
}
float getAngularDist (vec2 source, vec2 target) {
vec2 sourceRadians = radians(source);
vec2 targetRadians = radians(target);
vec2 sin_half_delta = sin((sourceRadians - targetRadians) / 2.0);
vec2 shd_sq = sin_half_delta * sin_half_delta;
float a = shd_sq.y + cos(sourceRadians.y) * cos(targetRadians.y) * shd_sq.x;
return 2.0 * asin(sqrt(a));
}
vec3 interpolateGreatCircle(vec3 source, vec3 target, vec3 source3D, vec3 target3D, float angularDist, float t) {
vec2 lngLat;
if(abs(angularDist - PI) < 0.001) {
lngLat = (1.0 - t) * source.xy + t * target.xy;
} else {
float a = sin((1.0 - t) * angularDist);
float b = sin(t * angularDist);
vec3 p = source3D.yxz * a + target3D.yxz * b;
lngLat = degrees(vec2(atan(p.y, -p.x), atan(p.z, length(p.xy))));
}
float z = paraboloid(angularDist * EARTH_RADIUS, source.z, target.z, t);
return vec3(lngLat, z);
}
void main(void) {
geometry.worldPosition = instanceSourcePositions;
geometry.worldPositionAlt = instanceTargetPositions;
float segmentIndex = float(gl_VertexID / 2);
float segmentSide = mod(float(gl_VertexID), 2.) == 0. ? -1. : 1.;
float segmentRatio = getSegmentRatio(segmentIndex);
float prevSegmentRatio = getSegmentRatio(max(0.0, segmentIndex - 1.0));
float nextSegmentRatio = getSegmentRatio(min(arc.numSegments - 1.0, segmentIndex + 1.0));
float indexDir = mix(-1.0, 1.0, step(segmentIndex, 0.0));
isValid = 1.0;
uv = vec2(segmentRatio, segmentSide);
geometry.uv = uv;
geometry.pickingColor = picking_getPickingColorFromInstanceID();
vec4 curr;
vec4 next;
vec3 source;
vec3 target;
if ((arc.greatCircle || project.projectionMode == PROJECTION_MODE_GLOBE) && project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
source = project_globe_(vec3(instanceSourcePositions.xy, 0.0));
target = project_globe_(vec3(instanceTargetPositions.xy, 0.0));
float angularDist = getAngularDist(instanceSourcePositions.xy, instanceTargetPositions.xy);
vec3 prevPos = interpolateGreatCircle(instanceSourcePositions, instanceTargetPositions, source, target, angularDist, prevSegmentRatio);
vec3 currPos = interpolateGreatCircle(instanceSourcePositions, instanceTargetPositions, source, target, angularDist, segmentRatio);
vec3 nextPos = interpolateGreatCircle(instanceSourcePositions, instanceTargetPositions, source, target, angularDist, nextSegmentRatio);
if (abs(currPos.x - prevPos.x) > 180.0) {
indexDir = -1.0;
isValid = 0.0;
} else if (abs(currPos.x - nextPos.x) > 180.0) {
indexDir = 1.0;
isValid = 0.0;
}
nextPos = indexDir < 0.0 ? prevPos : nextPos;
nextSegmentRatio = indexDir < 0.0 ? prevSegmentRatio : nextSegmentRatio;
if (isValid == 0.0) {
nextPos.x += nextPos.x > 0.0 ? -360.0 : 360.0;
float t = ((currPos.x > 0.0 ? 180.0 : -180.0) - currPos.x) / (nextPos.x - currPos.x);
currPos = mix(currPos, nextPos, t);
segmentRatio = mix(segmentRatio, nextSegmentRatio, t);
}
vec3 currPos64Low = mix(instanceSourcePositions64Low, instanceTargetPositions64Low, segmentRatio);
vec3 nextPos64Low = mix(instanceSourcePositions64Low, instanceTargetPositions64Low, nextSegmentRatio);
curr = project_position_to_clipspace(currPos, currPos64Low, vec3(0.0), geometry.position);
next = project_position_to_clipspace(nextPos, nextPos64Low, vec3(0.0));
} else {
vec3 source_world = instanceSourcePositions;
vec3 target_world = instanceTargetPositions;
if (arc.useShortestPath) {
source_world.x = mod(source_world.x + 180., 360.0) - 180.;
target_world.x = mod(target_world.x + 180., 360.0) - 180.;
float deltaLng = target_world.x - source_world.x;
if (deltaLng > 180.) target_world.x -= 360.;
if (deltaLng < -180.) source_world.x -= 360.;
}
source = project_position(source_world, instanceSourcePositions64Low);
target = project_position(target_world, instanceTargetPositions64Low);
float antiMeridianX = 0.0;
if (arc.useShortestPath) {
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET) {
antiMeridianX = -(project.coordinateOrigin.x + 180.) / 360. * TILE_SIZE;
}
float thresholdRatio = (antiMeridianX - source.x) / (target.x - source.x);
if (prevSegmentRatio <= thresholdRatio && nextSegmentRatio > thresholdRatio) {
isValid = 0.0;
indexDir = sign(segmentRatio - thresholdRatio);
segmentRatio = thresholdRatio;
}
}
nextSegmentRatio = indexDir < 0.0 ? prevSegmentRatio : nextSegmentRatio;
vec3 currPos = interpolateFlat(source, target, segmentRatio);
vec3 nextPos = interpolateFlat(source, target, nextSegmentRatio);
if (arc.useShortestPath) {
if (nextPos.x < antiMeridianX) {
currPos.x += TILE_SIZE;
nextPos.x += TILE_SIZE;
}
}
curr = project_common_position_to_clipspace(vec4(currPos, 1.0));
next = project_common_position_to_clipspace(vec4(nextPos, 1.0));
geometry.position = vec4(currPos, 1.0);
}
float widthPixels = clamp(
project_size_to_pixel(instanceWidths * arc.widthScale, arc.widthUnits),
arc.widthMinPixels, arc.widthMaxPixels
);
vec3 offset = vec3(
getExtrusionOffset((next.xy - curr.xy) * indexDir, segmentSide, widthPixels),
0.0);
DECKGL_FILTER_SIZE(offset, geometry);
#ifdef ANTIALIASING
float halfWidthPixels = length(offset.xy);
if (halfWidthPixels > 0.0) {
float coverageScale = 1.0 + 0.5 / project.devicePixelRatio / halfWidthPixels;
offset.xy *= coverageScale;
uv.y *= coverageScale;
}
geometry.uv = uv;
#endif
DECKGL_FILTER_GL_POSITION(curr, geometry);
gl_Position = curr + vec4(project_pixel_size_to_clipspace(offset.xy), 0.0, 0.0);
vec4 color = mix(instanceSourceColors, instanceTargetColors, segmentRatio);
vColor = vec4(color.rgb, color.a * layer.opacity);
DECKGL_FILTER_COLOR(vColor, geometry);
}
`,cB=`\
#version 300 es
#define SHADER_NAME arc-layer-fragment-shader
precision highp float;
in vec4 vColor;
in vec2 uv;
in float isValid;
out vec4 fragColor;
void main(void) {
#ifdef ANTIALIASING
float edgeCoord = abs(uv.y);
float edgePixels = (1.0 - edgeCoord) / max(fwidth(edgeCoord), 1e-6);
#endif
if (isValid == 0.0) {
discard;
}
#ifdef ANTIALIASING
if (edgePixels <= -SMOOTH_EDGE_RADIUS) {
discard;
}
#endif
fragColor = vColor;
geometry.uv = uv;
#ifdef ANTIALIASING
fragColor.a *= smoothedge(0.0, edgePixels);
#endif
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,cD=[0,0,0,255],cF={getSourcePosition:{type:"accessor",value:e=>e.sourcePosition},getTargetPosition:{type:"accessor",value:e=>e.targetPosition},getSourceColor:{type:"accessor",value:cD},getTargetColor:{type:"accessor",value:cD},getWidth:{type:"accessor",value:1},getHeight:{type:"accessor",value:1},getTilt:{type:"accessor",value:0},greatCircle:!1,numSegments:{type:"number",value:50,min:1},widthUnits:"pixels",widthScale:{type:"number",value:1,min:0},widthMinPixels:{type:"number",value:0,min:0},widthMaxPixels:{type:"number",value:Number.MAX_SAFE_INTEGER,min:0},antialiasing:!1};class cN extends l4{getBounds(){return this.getAttributeManager()?.getBounds(["instanceSourcePositions","instanceTargetPositions"])}getShaders(){let{antialiasing:e}=this.props;return super.getShaders({vs:cj,fs:cB,source:cz,defines:e?{ANTIALIASING:1}:{},modules:[ij,ia,i1,ck]})}get wrapLongitude(){return!1}initializeState(){this.getAttributeManager().addInstanced({instanceSourcePositions:{size:3,type:"float64",fp64:this.use64bitPositions(),transition:!0,accessor:"getSourcePosition"},instanceTargetPositions:{size:3,type:"float64",fp64:this.use64bitPositions(),transition:!0,accessor:"getTargetPosition"},instanceSourceColors:{size:this.props.colorFormat.length,type:"unorm8",transition:!0,accessor:"getSourceColor",defaultValue:cD},instanceTargetColors:{size:this.props.colorFormat.length,type:"unorm8",transition:!0,accessor:"getTargetColor",defaultValue:cD},instanceWidths:{size:1,transition:!0,accessor:"getWidth",defaultValue:1},instanceHeights:{size:1,transition:!0,accessor:"getHeight",defaultValue:1},instanceTilts:{size:1,transition:!0,accessor:"getTilt",defaultValue:0}})}updateState(e){super.updateState(e);let{props:t,oldProps:i,changeFlags:o}=e;(o.extensionsChanged||t.antialiasing!==i.antialiasing)&&(this.state.model?.destroy(),this.state.model=this._getModel(),this.getAttributeManager().invalidateAll())}draw({uniforms:e}){let{widthUnits:t,widthScale:i,widthMinPixels:o,widthMaxPixels:r,greatCircle:n,wrapLongitude:s,numSegments:a}=this.props,l={numSegments:a,widthUnits:ih.f[t],widthScale:i,widthMinPixels:o,widthMaxPixels:r,greatCircle:n,useShortestPath:s},c=this.state.model;c.shaderInputs.setProps({arc:l}),c.setVertexCount(2*a),c.draw(this.context.renderPass)}_getModel(){return new l8.f(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:this.getAttributeManager().getBufferLayouts(),topology:"triangle-strip",isInstanced:!0})}}cN.layerName="ArcLayer",cN.defaultProps=cF;var cU=iJ,cV=e.i(236374);let cG=`\
layout(std140) uniform iconUniforms {
  float sizeScale;
  vec2 iconsTextureDim;
  float sizeBasis;
  float sizeMinPixels;
  float sizeMaxPixels;
  bool billboard;
  highp int sizeUnits;
  float alphaCutoff;
} icon;
`,cW={name:"icon",vs:cG,fs:cG,uniformTypes:{sizeScale:"f32",iconsTextureDim:"vec2<f32>",sizeBasis:"f32",sizeMinPixels:"f32",sizeMaxPixels:"f32",billboard:"f32",sizeUnits:"i32",alphaCutoff:"f32"}},c$=`\
#version 300 es
#define SHADER_NAME icon-layer-vertex-shader
in vec2 positions;
in vec3 instancePositions;
in vec3 instancePositions64Low;
in float instanceSizes;
in float instanceAngles;
in vec4 instanceColors;
#ifdef USE_ROW_INDEXES
in float rowIndexes;
#endif
in vec4 instanceIconFrames;
in float instanceColorModes;
in vec2 instanceOffsets;
in vec2 instancePixelOffset;
out float vColorMode;
out vec4 vColor;
out vec2 vTextureCoords;
out vec2 uv;
vec2 rotate_by_angle(vec2 vertex, float angle) {
float angle_radian = angle * PI / 180.0;
float cos_angle = cos(angle_radian);
float sin_angle = sin(angle_radian);
mat2 rotationMatrix = mat2(cos_angle, -sin_angle, sin_angle, cos_angle);
return rotationMatrix * vertex;
}
void main(void) {
geometry.worldPosition = instancePositions;
geometry.uv = positions;
#ifdef USE_ROW_INDEXES
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
#else
geometry.pickingColor = picking_getPickingColorFromInstanceID();
#endif
uv = positions;
vec2 iconSize = instanceIconFrames.zw;
float sizePixels = clamp(
project_size_to_pixel(instanceSizes * icon.sizeScale, icon.sizeUnits),
icon.sizeMinPixels, icon.sizeMaxPixels
);
float iconConstraint = icon.sizeBasis == 0.0 ? iconSize.x : iconSize.y;
float instanceScale = iconConstraint == 0.0 ? 0.0 : sizePixels / iconConstraint;
vec2 pixelOffset = positions / 2.0 * iconSize + instanceOffsets;
pixelOffset = rotate_by_angle(pixelOffset, instanceAngles) * instanceScale;
pixelOffset += instancePixelOffset;
pixelOffset.y *= -1.0;
if (icon.billboard)  {
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0), geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
vec3 offset = vec3(pixelOffset, 0.0);
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position.xy += project_pixel_size_to_clipspace(offset.xy);
} else {
vec3 offset_common = vec3(project_pixel_size(pixelOffset), 0.0);
DECKGL_FILTER_SIZE(offset_common, geometry);
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, offset_common, geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
vTextureCoords = mix(
instanceIconFrames.xy,
instanceIconFrames.xy + iconSize,
(positions.xy + 1.0) / 2.0
) / icon.iconsTextureDim;
vColor = instanceColors;
DECKGL_FILTER_COLOR(vColor, geometry);
vColorMode = instanceColorModes;
}
`,cH=`\
#version 300 es
#define SHADER_NAME icon-layer-fragment-shader
precision highp float;
uniform sampler2D iconsTexture;
in float vColorMode;
in vec4 vColor;
in vec2 vTextureCoords;
in vec2 uv;
out vec4 fragColor;
void main(void) {
geometry.uv = uv;
vec4 texColor = texture(iconsTexture, vTextureCoords);
vec3 color = mix(texColor.rgb, vColor.rgb, vColorMode);
float a = texColor.a * layer.opacity * vColor.a;
if (a < icon.alphaCutoff) {
discard;
}
fragColor = vec4(color, a);
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,cZ=`\
struct IconUniforms {
  sizeScale: f32,
  iconsTextureDim: vec2<f32>,
  sizeBasis: f32,
  sizeMinPixels: f32,
  sizeMaxPixels: f32,
  billboard: i32,
  sizeUnits: i32,
  alphaCutoff: f32
};

@group(0) @binding(auto) var<uniform> icon: IconUniforms;
@group(0) @binding(auto) var iconsTexture : texture_2d<f32>;
@group(0) @binding(auto) var iconsTextureSampler : sampler;

fn rotate_by_angle(vertex: vec2<f32>, angle_deg: f32) -> vec2<f32> {
  let angle_radian = angle_deg * PI / 180.0;
  let c = cos(angle_radian);
  let s = sin(angle_radian);
  let rotation = mat2x2<f32>(vec2<f32>(c, s), vec2<f32>(-s, c));
  return rotation * vertex;
}

struct Attributes {
  @builtin(instance_index) instanceIndex : u32,
  @location(0) positions: vec2<f32>,

  @location(1) instancePositions: vec3<f32>,
  @location(2) instancePositions64Low: vec3<f32>,
  @location(3) instanceSizes: f32,
  @location(4) instanceAngles: f32,
  @location(5) instanceColors: vec4<f32>,
  @location(6) instanceIconFrames: vec4<f32>,
  @location(7) instanceColorModes: f32,
  @location(8) instanceOffsets: vec2<f32>,
  @location(9) instancePixelOffset: vec2<f32>,
  PICKING_COLOR_ATTRIBUTE
};

struct Varyings {
  @builtin(position) position: vec4<f32>,

  @location(0) vColorMode: f32,
  @location(1) vColor: vec4<f32>,
  @location(2) vTextureCoords: vec2<f32>,
  @location(3) uv: vec2<f32>,
  @location(4) pickingColor: vec3<f32>,
};

@vertex
fn vertexMain(inp: Attributes) -> Varyings {
  // write geometry fields used by filters + FS
  geometry.worldPosition = inp.instancePositions;
  geometry.uv = inp.positions;
  geometry.pickingColor = PICKING_COLOR_VALUE;

  var outp: Varyings;
  outp.uv = inp.positions;

  let iconSize = inp.instanceIconFrames.zw;

  // convert size in meters to pixels, then clamp
  let sizePixels = clamp(
    project_unit_size_to_pixel(inp.instanceSizes * icon.sizeScale, icon.sizeUnits),
    icon.sizeMinPixels, icon.sizeMaxPixels
  );

  // scale icon height to match instanceSize
  let iconConstraint = select(iconSize.y, iconSize.x, icon.sizeBasis == 0.0);
  let instanceScale = select(sizePixels / iconConstraint, 0.0, iconConstraint == 0.0);

  // scale and rotate vertex in "pixel" units; then add per-instance pixel offset
  var pixelOffset = inp.positions / 2.0 * iconSize + inp.instanceOffsets;
  pixelOffset = rotate_by_angle(pixelOffset, inp.instanceAngles) * instanceScale;
  pixelOffset = pixelOffset + inp.instancePixelOffset;
  pixelOffset.y = pixelOffset.y * -1.0;

  if (icon.billboard != 0) {
    var pos = project_position_to_clipspace(inp.instancePositions, inp.instancePositions64Low, vec3<f32>(0.0)); // TODO, &geometry.position);
    // DECKGL_FILTER_GL_POSITION(pos, geometry);

    var offset = vec3<f32>(pixelOffset, 0.0);
    // DECKGL_FILTER_SIZE(offset, geometry);
    let clipOffset = project_pixel_size_to_clipspace(offset.xy);
    pos = vec4<f32>(pos.x + clipOffset.x, pos.y + clipOffset.y, pos.z, pos.w);
    outp.position = pos;
  } else {
    var offset_common = vec3<f32>(project_pixel_size_vec2(pixelOffset), 0.0);
    // DECKGL_FILTER_SIZE(offset_common, geometry);
    var pos = project_position_to_clipspace(inp.instancePositions, inp.instancePositions64Low, offset_common); // TODO, &geometry.position);
    // DECKGL_FILTER_GL_POSITION(pos, geometry);
    outp.position = pos;
  }

  let uvMix = (inp.positions.xy + vec2<f32>(1.0, 1.0)) * 0.5;
  outp.vTextureCoords = mix(inp.instanceIconFrames.xy, inp.instanceIconFrames.xy + iconSize, uvMix) / icon.iconsTextureDim;

  outp.vColor = inp.instanceColors;
  // DECKGL_FILTER_COLOR(outp.vColor, geometry);

  outp.vColorMode = inp.instanceColorModes;
  outp.pickingColor = geometry.pickingColor;

  return outp;
}

@fragment
fn fragmentMain(inp: Varyings) -> @location(0) vec4<f32> {
  // expose to deck.gl filter hooks
  geometry.uv = inp.uv;

  let texColor = textureSample(iconsTexture, iconsTextureSampler, inp.vTextureCoords);

  // if colorMode == 0, use pixel color from the texture
  // if colorMode == 1 (or picking), use texture as transparency mask
  let rgb = mix(texColor.rgb, inp.vColor.rgb, inp.vColorMode);
  let a = texColor.a * layer.opacity * inp.vColor.a;

  if (a < icon.alphaCutoff) {
    discard;
  }

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(inp.pickingColor)) {
      discard;
    }
    return vec4<f32>(inp.pickingColor, 1.0);
  }

  var fragColor = deckgl_premultiplied_alpha(vec4<f32>(rgb, a));

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(inp.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  return fragColor;
}
`,cq=()=>{},cY={minFilter:"linear",mipmapFilter:"linear",magFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"},cK={x:0,y:0,width:0,height:0};function cJ(e){return e&&(e.id||e.url)}function cX(e){let{device:t}=e;"webgl"===t.type?e.generateMipmapsWebGL():"webgpu"===t.type&&t.generateMipmapsWebGPU(e)}function cQ(e,t,i){for(let o=0;o<t.length;o++){let{icon:r,xOffset:n}=t[o];e[cJ(r)]={...r,x:n,y:i}}}class c0{constructor(e,{onUpdate:t=cq,onError:i=cq}){this._loadOptions=null,this._texture=null,this._externalTexture=null,this._mapping={},this._samplerParameters=null,this._pendingCount=0,this._autoPacking=!1,this._xOffset=0,this._yOffset=0,this._rowHeight=0,this._buffer=4,this._canvasWidth=1024,this._canvasHeight=0,this._canvas=null,this.device=e,this.onUpdate=t,this.onError=i}finalize(){this._texture?.delete()}getTexture(){return this._texture||this._externalTexture}getIconMapping(e){let t=this._autoPacking?cJ(e):e;return this._mapping[t]||cK}setProps({loadOptions:e,autoPacking:t,iconAtlas:i,iconMapping:o,textureParameters:r}){e&&(this._loadOptions=e),void 0!==t&&(this._autoPacking=t),o&&(this._mapping=o),i&&(this._texture?.delete(),this._texture=null,this._externalTexture=i),r&&(this._samplerParameters=r)}get isLoaded(){return 0===this._pendingCount}packIcons(e,t){if(!this._autoPacking||"u"<typeof document)return;let i=Object.values(function(e,t,i){if(!e||!t)return null;i=i||{};let o={},{iterable:r,objectInfo:n}=aR(e);for(let e of r){n.index++;let r=t(e,n),s=cJ(r);if(!r)throw Error("Icon is missing.");if(!r.url)throw Error("Icon url is missing.");o[s]||i[s]&&r.url===i[s].url||(o[s]={...r,source:e,sourceIndex:n.index})}return o}(e,t,this._mapping)||{});if(i.length>0){let{mapping:e,xOffset:t,yOffset:o,rowHeight:r,canvasHeight:n}=function({icons:e,buffer:t,mapping:i={},xOffset:o=0,yOffset:r=0,rowHeight:n=0,canvasWidth:s}){let a=[];for(let l=0;l<e.length;l++){let c=e[l];if(!i[cJ(c)]){let{height:e,width:l}=c;o+l+t>s&&(cQ(i,a,r),o=0,r=n+r+t,n=0,a=[]),a.push({icon:c,xOffset:o}),o=o+l+t,n=Math.max(n,e)}}return a.length>0&&cQ(i,a,r),{mapping:i,rowHeight:n,xOffset:o,yOffset:r,canvasWidth:s,canvasHeight:Math.pow(2,Math.ceil(Math.log2(n+r+t)))}}({icons:i,buffer:this._buffer,canvasWidth:this._canvasWidth,mapping:this._mapping,rowHeight:this._rowHeight,xOffset:this._xOffset,yOffset:this._yOffset});this._rowHeight=r,this._mapping=e,this._xOffset=t,this._yOffset=o,this._canvasHeight=n,this._texture||(this._texture=this.device.createTexture({format:"rgba8unorm",data:null,width:this._canvasWidth,height:this._canvasHeight,sampler:this._samplerParameters||cY,mipLevels:this.device.getMipLevelCount(this._canvasWidth,this._canvasHeight)})),this._texture.height!==this._canvasHeight&&(this._texture=function(e,t,i,o){let{width:r,height:n,device:s}=e,a=s.createTexture({format:"rgba8unorm",width:t,height:i,sampler:o,mipLevels:s.getMipLevelCount(t,i)}),l=s.createCommandEncoder();l.copyTextureToTexture({sourceTexture:e,destinationTexture:a,width:r,height:n});let c=l.finish();return s.submit(c),cX(a),e.destroy(),a}(this._texture,this._canvasWidth,this._canvasHeight,this._samplerParameters||cY)),this.onUpdate(!0),this._canvas=this._canvas||document.createElement("canvas"),this._loadIcons(i)}}_loadIcons(e){let t=this._canvas.getContext("2d",{willReadFrequently:!0});for(let i of e)this._pendingCount++,rk(i.url,this._loadOptions).then(e=>{let o=cJ(i),r=this._mapping[o],{x:n,y:s,width:a,height:l}=r,{image:c,width:u,height:d}=function(e,t,i,o){let r=Math.min(i/t.width,o/t.height),n=Math.floor(t.width*r),s=Math.floor(t.height*r);return 1===r?{image:t,width:n,height:s}:(e.canvas.height=s,e.canvas.width=n,e.clearRect(0,0,n,s),e.drawImage(t,0,0,t.width,t.height,0,0,n,s),{image:e.canvas,width:n,height:s})}(t,e,a,l),f=n+(a-u)/2,p=s+(l-d)/2;this._texture?.copyExternalImage({image:c,x:f,y:p,width:u,height:d}),r.x=f,r.y=p,r.width=u,r.height=d,this._texture&&cX(this._texture),this.onUpdate(u!==a||d!==l)}).catch(e=>{this.onError({url:i.url,source:i.source,sourceIndex:i.sourceIndex,loadOptions:this._loadOptions,error:e})}).finally(()=>{this._pendingCount--})}}let c2=[0,0,0,255],c3={iconAtlas:{type:"image",value:null,async:!0},iconMapping:{type:"object",value:{},async:!0},sizeScale:{type:"number",value:1,min:0},billboard:!0,sizeUnits:"pixels",sizeBasis:"height",sizeMinPixels:{type:"number",min:0,value:0},sizeMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},alphaCutoff:{type:"number",value:.05,min:0,max:1},getPosition:{type:"accessor",value:e=>e.position},getIcon:{type:"accessor",value:e=>e.icon},getColor:{type:"accessor",value:c2},getSize:{type:"accessor",value:1},getAngle:{type:"accessor",value:0},getPixelOffset:{type:"accessor",value:[0,0]},onIconError:{type:"function",value:null,optional:!0},textureParameters:{type:"object",ignore:!0,value:null}};class c1 extends l4{getShaders(){let e=!!this.props.data?.attributes?.rowIndexes;return super.getShaders({vs:c$,fs:cH,source:cZ.replace("PICKING_COLOR_ATTRIBUTE",e?"@location(10) rowIndexes: u32,":"").replace("PICKING_COLOR_VALUE",e?"picking_getPickingColorFromIndex(inp.rowIndexes)":"picking_getPickingColorFromIndex(inp.instanceIndex)"),defines:e?{USE_ROW_INDEXES:!0}:{},modules:[ij,ia,i1,cW]})}initializeState(){this.state={iconManager:new c0(this.context.device,{onUpdate:this._onUpdate.bind(this),onError:this._onError.bind(this)})},this.getAttributeManager().addInstanced({instancePositions:{size:3,type:"float64",fp64:this.use64bitPositions(),transition:!0,accessor:"getPosition"},instanceSizes:{size:1,transition:!0,bufferGroup:"icon-instance-data",accessor:"getSize",defaultValue:1},instanceIconDefs:{size:7,bufferGroup:"icon-instance-data",accessor:"getIcon",transform:this.getInstanceIconDef,shaderAttributes:{instanceOffsets:{size:2,elementOffset:0},instanceIconFrames:{size:4,elementOffset:2},instanceColorModes:{size:1,elementOffset:6}}},instanceColors:{size:this.props.colorFormat.length,type:"unorm8",transition:!0,bufferGroup:"icon-instance-data",accessor:"getColor",defaultValue:c2},instanceAngles:{size:1,transition:!0,bufferGroup:"icon-instance-data",accessor:"getAngle"},instancePixelOffset:{size:2,transition:!0,bufferGroup:"icon-instance-data",accessor:"getPixelOffset"},...this.props.data?.attributes?.rowIndexes?{rowIndexes:{size:1,type:"uint32",noAlloc:!0}}:{}})}updateState(e){super.updateState(e);let{props:t,oldProps:i,changeFlags:o}=e,r=this.getAttributeManager(),{iconAtlas:n,iconMapping:s,data:a,getIcon:l,textureParameters:c}=t,{iconManager:u}=this.state;if("string"==typeof n)return;let d=n||this.internalState.isAsyncPropLoading("iconAtlas");u.setProps({loadOptions:t.loadOptions,autoPacking:!d,iconAtlas:n,iconMapping:d?s:null,textureParameters:c}),d?i.iconMapping!==t.iconMapping&&r.invalidate("getIcon"):(o.dataChanged||o.updateTriggersChanged&&(o.updateTriggersChanged.all||o.updateTriggersChanged.getIcon))&&u.packIcons(a,l),o.extensionsChanged&&(this.state.model?.destroy(),this.state.model=this._getModel(),r.invalidateAll())}get isLoaded(){return super.isLoaded&&this.state.iconManager.isLoaded}finalizeState(e){super.finalizeState(e),this.state.iconManager.finalize()}draw({uniforms:e}){this._drawModel(this.state.model)}_drawModel(e){let{sizeScale:t,sizeBasis:i,sizeMinPixels:o,sizeMaxPixels:r,sizeUnits:n,billboard:s,alphaCutoff:a}=this.props,{iconManager:l}=this.state,c=l.getTexture();if(c){let l={iconsTexture:c,iconsTextureDim:[c.width,c.height],sizeUnits:ih.f[n],sizeScale:t,sizeBasis:+("height"===i),sizeMinPixels:o,sizeMaxPixels:r,billboard:s,alphaCutoff:a};e.shaderInputs.setProps({icon:l}),e.draw(this.context.renderPass)}}_getModel(e=this.props.id){return new l8.f(this.context.device,{...this.getShaders(),id:e,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new cV.n({topology:"triangle-strip",attributes:{positions:{size:2,value:new Float32Array([-1,-1,1,-1,-1,1,1,1])}}}),isInstanced:!0})}_onUpdate(e){e?(this.getAttributeManager()?.invalidate("getIcon"),this.setNeedsUpdate()):this.setNeedsRedraw()}_onError(e){let t=this.getCurrentLayer()?.props.onIconError;t?t(e):cU.f.error(e.error.message)()}getInstanceIconDef(e){let{x:t,y:i,width:o,height:r,mask:n,anchorX:s=o/2,anchorY:a=r/2}=this.state.iconManager.getIconMapping(e);return[o/2-s,r/2-a,t,i,o,r,+!!n]}}c1.defaultProps=c3,c1.layerName="IconLayer";let c4=c1,c6=`\
layout(std140) uniform scatterplotUniforms {
  float radiusScale;
  float radiusMinPixels;
  float radiusMaxPixels;
  float lineWidthScale;
  float lineWidthMinPixels;
  float lineWidthMaxPixels;
  float stroked;
  float filled;
  bool antialiasing;
  bool billboard;
  highp int radiusUnits;
  highp int lineWidthUnits;
} scatterplot;
`,c5={name:"scatterplot",vs:c6,fs:c6,source:"",uniformTypes:{radiusScale:"f32",radiusMinPixels:"f32",radiusMaxPixels:"f32",lineWidthScale:"f32",lineWidthMinPixels:"f32",lineWidthMaxPixels:"f32",stroked:"f32",filled:"f32",antialiasing:"f32",billboard:"f32",radiusUnits:"i32",lineWidthUnits:"i32"}},c8=`\
#version 300 es
#define SHADER_NAME scatterplot-layer-vertex-shader
in vec3 positions;
in vec3 instancePositions;
in vec3 instancePositions64Low;
in float instanceRadius;
in float instanceLineWidths;
in vec4 instanceFillColors;
in vec4 instanceLineColors;
#ifdef USE_ROW_INDEXES
in float rowIndexes;
#endif
in vec2 instancePixelOffset;
out vec4 vFillColor;
out vec4 vLineColor;
out vec2 unitPosition;
out float innerUnitRadius;
out float outerRadiusPixels;
void main(void) {
geometry.worldPosition = instancePositions;
outerRadiusPixels = clamp(
project_size_to_pixel(scatterplot.radiusScale * instanceRadius, scatterplot.radiusUnits),
scatterplot.radiusMinPixels, scatterplot.radiusMaxPixels
);
float lineWidthPixels = clamp(
project_size_to_pixel(scatterplot.lineWidthScale * instanceLineWidths, scatterplot.lineWidthUnits),
scatterplot.lineWidthMinPixels, scatterplot.lineWidthMaxPixels
);
outerRadiusPixels += scatterplot.stroked * lineWidthPixels / 2.0;
float edgePadding = scatterplot.antialiasing ? (outerRadiusPixels + SMOOTH_EDGE_RADIUS) / outerRadiusPixels : 1.0;
unitPosition = edgePadding * positions.xy;
geometry.uv = unitPosition;
#ifdef USE_ROW_INDEXES
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
#else
geometry.pickingColor = picking_getPickingColorFromInstanceID();
#endif
innerUnitRadius = 1.0 - scatterplot.stroked * lineWidthPixels / outerRadiusPixels;
if (scatterplot.billboard) {
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0), geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
vec3 offset = edgePadding * positions * outerRadiusPixels;
offset.xy += instancePixelOffset;
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position.xy += project_pixel_size_to_clipspace(offset.xy);
} else {
vec3 offset = edgePadding * positions * project_pixel_size(outerRadiusPixels);
offset.xy += project_pixel_size(instancePixelOffset);
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, offset, geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
vFillColor = vec4(instanceFillColors.rgb, instanceFillColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vFillColor, geometry);
vLineColor = vec4(instanceLineColors.rgb, instanceLineColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vLineColor, geometry);
}
`,c9=`\
#version 300 es
#define SHADER_NAME scatterplot-layer-fragment-shader
precision highp float;
in vec4 vFillColor;
in vec4 vLineColor;
in vec2 unitPosition;
in float innerUnitRadius;
in float outerRadiusPixels;
out vec4 fragColor;
void main(void) {
geometry.uv = unitPosition;
float distToCenter = length(unitPosition) * outerRadiusPixels;
float inCircle = scatterplot.antialiasing ?
smoothedge(distToCenter, outerRadiusPixels) :
step(distToCenter, outerRadiusPixels);
if (inCircle == 0.0) {
discard;
}
if (scatterplot.stroked > 0.5) {
float isLine = scatterplot.antialiasing ?
smoothedge(innerUnitRadius * outerRadiusPixels, distToCenter) :
step(innerUnitRadius * outerRadiusPixels, distToCenter);
if (scatterplot.filled > 0.5) {
fragColor = mix(vFillColor, vLineColor, isLine);
} else {
if (isLine == 0.0) {
discard;
}
fragColor = vec4(vLineColor.rgb, vLineColor.a * isLine);
}
} else if (scatterplot.filled < 0.5) {
discard;
} else {
fragColor = vFillColor;
}
fragColor.a *= inCircle;
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,c7=`\
// Main shaders

struct ScatterplotUniforms {
  radiusScale: f32,
  radiusMinPixels: f32,
  radiusMaxPixels: f32,
  lineWidthScale: f32,
  lineWidthMinPixels: f32,
  lineWidthMaxPixels: f32,
  stroked: f32,
  filled: i32,
  antialiasing: i32,
  billboard: i32,
  radiusUnits: i32,
  lineWidthUnits: i32,
};

@group(0) @binding(0) var<uniform> scatterplot: ScatterplotUniforms;

struct Attributes {
  @builtin(instance_index) instanceIndex : u32,
  @builtin(vertex_index) vertexIndex : u32,
  @location(0) positions: vec3<f32>,
  @location(1) instancePositions: vec3<f32>,
  @location(2) instancePositions64Low: vec3<f32>,
  @location(3) instanceRadius: f32,
  @location(4) instanceLineWidths: f32,
  @location(5) instanceFillColors: vec4<f32>,
  @location(6) instanceLineColors: vec4<f32>,
  @location(7) instancePixelOffset: vec2<f32>,
  PICKING_COLOR_ATTRIBUTE
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vFillColor: vec4<f32>,
  @location(1) vLineColor: vec4<f32>,
  @location(2) unitPosition: vec2<f32>,
  @location(3) innerUnitRadius: f32,
  @location(4) outerRadiusPixels: f32,
  @location(5) pickingColor: vec3<f32>,
  @location(6) clipCoordinates: vec2<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var varyings: Varyings;

  // Draw an inline geometry constant array clip space triangle to verify that rendering works.
  // var positions = array<vec2<f32>, 3>(vec2(0.0, 0.5), vec2(-0.5, -0.5), vec2(0.5, -0.5));
  // if (attributes.instanceIndex == 0) {
  //   varyings.position = vec4<f32>(positions[attributes.vertexIndex], 0.0, 1.0);
  //   return varyings;
  // }

  geometry.worldPosition = attributes.instancePositions;

  // Multiply out radius and clamp to limits
  varyings.outerRadiusPixels = clamp(
    project_unit_size_to_pixel(scatterplot.radiusScale * attributes.instanceRadius, scatterplot.radiusUnits),
    scatterplot.radiusMinPixels, scatterplot.radiusMaxPixels
  );

  // Multiply out line width and clamp to limits
  let lineWidthPixels = clamp(
    project_unit_size_to_pixel(scatterplot.lineWidthScale * attributes.instanceLineWidths, scatterplot.lineWidthUnits),
    scatterplot.lineWidthMinPixels, scatterplot.lineWidthMaxPixels
  );

  // outer radius needs to offset by half stroke width
  varyings.outerRadiusPixels += scatterplot.stroked * lineWidthPixels / 2.0;
  // Expand geometry to accommodate edge smoothing
  // WGSL selects the second value when the condition is true, so keep the antialiased path second.
  let edgePadding = select(
    1.0,
    (varyings.outerRadiusPixels + SMOOTH_EDGE_RADIUS) / varyings.outerRadiusPixels,
    scatterplot.antialiasing != 0
  );

  // position on the containing square in [-1, 1] space
  varyings.unitPosition = edgePadding * attributes.positions.xy;
  geometry.uv = varyings.unitPosition;
  geometry.pickingColor = PICKING_COLOR_VALUE;

  varyings.innerUnitRadius = 1.0 - scatterplot.stroked * lineWidthPixels / varyings.outerRadiusPixels;

  if (scatterplot.billboard != 0) {
    let projectedPosition = project_position_to_clipspace_and_commonspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      vec3<f32>(0.0)
    );
    geometry.position = projectedPosition.commonPosition;
    varyings.position = projectedPosition.clipPosition;
    // DECKGL_FILTER_GL_POSITION(varyings.position, geometry);
    var offset = edgePadding * attributes.positions * varyings.outerRadiusPixels;
    offset = vec3<f32>(offset.xy + attributes.instancePixelOffset, offset.z);
    // DECKGL_FILTER_SIZE(offset, geometry);
    let clipPixels = project_pixel_size_to_clipspace(offset.xy);
    varyings.position = vec4<f32>(varyings.position.x + clipPixels.x, varyings.position.y + clipPixels.y, varyings.position.z, varyings.position.w);
    geometry.position = vec4<f32>(
      geometry.position.xy + project_pixel_size_vec2(offset.xy),
      geometry.position.zw
    );
  } else {
    var offset = edgePadding * attributes.positions * project_pixel_size_float(varyings.outerRadiusPixels);
    offset = vec3<f32>(offset.xy + project_pixel_size_vec2(attributes.instancePixelOffset), offset.z);
    // DECKGL_FILTER_SIZE(offset, geometry);
    let projectedPosition = project_position_to_clipspace_and_commonspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      offset
    );
    geometry.position = projectedPosition.commonPosition;
    varyings.position = projectedPosition.clipPosition;
    // DECKGL_FILTER_GL_POSITION(varyings.position, geometry);
  }

  varyings.clipCoordinates = geometry.position.xy;
  clip_filterPosition(&varyings.position, geometry.worldPosition.xy);

  // Apply opacity to instance color, or return instance picking color
  varyings.vFillColor = vec4<f32>(attributes.instanceFillColors.rgb, attributes.instanceFillColors.a * layer.opacity);
  // DECKGL_FILTER_COLOR(varyings.vFillColor, geometry);
  varyings.vLineColor = vec4<f32>(attributes.instanceLineColors.rgb, attributes.instanceLineColors.a * layer.opacity);
  // DECKGL_FILTER_COLOR(varyings.vLineColor, geometry);
  varyings.pickingColor = geometry.pickingColor;

  return varyings;
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  // var geometry: Geometry;
  // geometry.uv = unitPosition;

  let distToCenter = length(varyings.unitPosition) * varyings.outerRadiusPixels;
  let inCircle = select(
    step(distToCenter, varyings.outerRadiusPixels),
    smoothedge(distToCenter, varyings.outerRadiusPixels),
    scatterplot.antialiasing != 0
  );

  if (inCircle == 0.0) {
    discard;
  }

  var fragColor: vec4<f32>;

  if (scatterplot.stroked != 0) {
    let isLine = select(
      step(varyings.innerUnitRadius * varyings.outerRadiusPixels, distToCenter),
      smoothedge(varyings.innerUnitRadius * varyings.outerRadiusPixels, distToCenter),
      scatterplot.antialiasing != 0
    );

    if (scatterplot.filled != 0) {
      fragColor = mix(varyings.vFillColor, varyings.vLineColor, isLine);
    } else {
      if (isLine == 0.0) {
        discard;
      }
      fragColor = vec4<f32>(varyings.vLineColor.rgb, varyings.vLineColor.a * isLine);
    }
  } else if (scatterplot.filled == 0) {
    discard;
  } else {
    fragColor = varyings.vFillColor;
  }

  fragColor.a *= inCircle;

  clip_filterColor(varyings.clipCoordinates);

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(varyings.pickingColor)) {
      discard;
    }
    return vec4<f32>(varyings.pickingColor, 1.0);
  }

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(varyings.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  // Apply premultiplied alpha as required by transparent canvas
  fragColor = deckgl_premultiplied_alpha(fragColor);

  return fragColor;
  // return vec4<f32>(0, 0, 1, 1);
}
`,ue={name:"clip",source:`\
struct ClipUniforms {
  enabled: i32,
  mode: i32,
  bounds: vec4<f32>,
};

@group(2) @binding(auto) var<uniform> clipUniforms: ClipUniforms;

fn clip_isInBounds(coordinates: vec2<f32>) -> bool {
  return coordinates.x >= clipUniforms.bounds.x &&
    coordinates.y >= clipUniforms.bounds.y &&
    coordinates.x < clipUniforms.bounds.z &&
    coordinates.y < clipUniforms.bounds.w;
}

fn clip_filterPosition(position: ptr<function, vec4<f32>>, instanceCoordinates: vec2<f32>) {
  if (
    clipUniforms.enabled != 0 &&
    clipUniforms.mode == 1 &&
    !clip_isInBounds(instanceCoordinates)
  ) {
    *position = vec4<f32>(2.0, 2.0, 2.0, 1.0);
  }
}

fn clip_filterColor(geometryCoordinates: vec2<f32>) {
  if (
    clipUniforms.enabled != 0 &&
    clipUniforms.mode == 0 &&
    !clip_isInBounds(geometryCoordinates)
  ) {
    discard;
  }
}
`,props:{},uniforms:{},bindingLayout:[{name:"clip",group:2}],uniformTypes:{enabled:"i32",mode:"i32",bounds:"vec4<f32>"},defaultUniforms:{enabled:0,mode:0,bounds:[0,0,1,1]},getUniforms(e={}){let t={};return void 0!==e.enabled&&(t.enabled=+!!e.enabled),void 0!==e.mode&&(t.mode=+("instance"===e.mode)),void 0!==e.bounds&&(t.bounds=e.bounds),t}},ut=[0,0,0,255],ui={radiusUnits:"meters",radiusScale:{type:"number",min:0,value:1},radiusMinPixels:{type:"number",min:0,value:0},radiusMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},lineWidthUnits:"meters",lineWidthScale:{type:"number",min:0,value:1},lineWidthMinPixels:{type:"number",min:0,value:0},lineWidthMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},stroked:!1,filled:!0,billboard:!1,antialiasing:!0,getPosition:{type:"accessor",value:e=>e.position},getRadius:{type:"accessor",value:1},getFillColor:{type:"accessor",value:ut},getLineColor:{type:"accessor",value:ut},getLineWidth:{type:"accessor",value:1},getPixelOffset:{type:"accessor",value:[0,0]},strokeWidth:{deprecatedFor:"getLineWidth"},outline:{deprecatedFor:"stroked"},getColor:{deprecatedFor:["getFillColor","getLineColor"]}};class uo extends l4{getShaders(){let e=!!this.props.data?.attributes?.rowIndexes;return super.getShaders({vs:c8,fs:c9,source:c7.replace("PICKING_COLOR_ATTRIBUTE",e?"@location(8) rowIndexes: u32,":"").replace("PICKING_COLOR_VALUE",e?"picking_getPickingColorFromIndex(attributes.rowIndexes)":"picking_getPickingColorFromIndex(attributes.instanceIndex)"),defines:e?{USE_ROW_INDEXES:!0}:{},modules:[ij,ia,i1,c5,..."webgpu"===this.context.device.type?[ue]:[]]})}initializeState(){let e=this.props.data?.attributes?.rowIndexes?{rowIndexes:{size:1,type:"uint32",noAlloc:!0}}:{};this.getAttributeManager().addInstanced({instancePositions:{size:3,type:"float64",fp64:this.use64bitPositions(),transition:!0,accessor:"getPosition"},instanceRadius:{size:1,transition:!0,accessor:"getRadius",defaultValue:1,bufferGroup:"scatterplot-instance-data"},instanceFillColors:{size:this.props.colorFormat.length,transition:!0,type:"unorm8",accessor:"getFillColor",defaultValue:[0,0,0,255],bufferGroup:"scatterplot-instance-data"},instanceLineColors:{size:this.props.colorFormat.length,transition:!0,type:"unorm8",accessor:"getLineColor",defaultValue:[0,0,0,255],bufferGroup:"scatterplot-instance-data"},instanceLineWidths:{size:1,transition:!0,accessor:"getLineWidth",defaultValue:1,bufferGroup:"scatterplot-instance-data"},instancePixelOffset:{size:2,transition:!0,accessor:"getPixelOffset",bufferGroup:"scatterplot-instance-data"},...e})}updateState(e){super.updateState(e),e.changeFlags.extensionsChanged&&(this.state.model?.destroy(),this.state.model=this._getModel(),this.getAttributeManager().invalidateAll())}draw({uniforms:e}){let{radiusUnits:t,radiusScale:i,radiusMinPixels:o,radiusMaxPixels:r,stroked:n,filled:s,billboard:a,antialiasing:l,lineWidthUnits:c,lineWidthScale:u,lineWidthMinPixels:d,lineWidthMaxPixels:f}=this.props,p={stroked:n,filled:s,billboard:a,antialiasing:l,radiusUnits:ih.f[t],radiusScale:i,radiusMinPixels:o,radiusMaxPixels:r,lineWidthUnits:ih.f[c],lineWidthScale:u,lineWidthMinPixels:d,lineWidthMaxPixels:f},h=this.state.model;h.shaderInputs.setProps({scatterplot:p}),h.draw(this.context.renderPass)}_getModel(){return new l8.f(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new cV.n({topology:"triangle-strip",attributes:{positions:{size:3,value:new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0])}}}),isInstanced:!0})}}uo.defaultProps=ui,uo.layerName="ScatterplotLayer";var cU=iJ;let ur=`\
layout(std140) uniform sdfUniforms {
  float gamma;
  bool enabled;
  float buffer;
  float outlineBuffer;
  vec4 outlineColor;
} sdf;
`,un={name:"sdf",vs:ur,fs:ur,uniformTypes:{gamma:"f32",enabled:"f32",buffer:"f32",outlineBuffer:"f32",outlineColor:"vec4<f32>"}},us={none:0,start:1,center:2,end:3},ua={name:"text",vs:`\
layout(std140) uniform textUniforms {
  highp vec2 cutoffPixels;
  highp ivec2 align;
  highp float fontSize;
  bool flipY;
} text;

#define ALIGN_MODE_START ${us.start}
#define ALIGN_MODE_CENTER ${us.center}
#define ALIGN_MODE_END ${us.end}
`,getUniforms:({contentCutoffPixels:e=[0,0],contentAlignHorizontal:t="none",contentAlignVertical:i="none",fontSize:o,viewport:r})=>({cutoffPixels:e,align:[us[t],us[i]],fontSize:o,flipY:r?.flipY??!1}),uniformTypes:{cutoffPixels:"vec2<f32>",align:"vec2<i32>",fontSize:"f32",flipY:"f32"}},ul=`\
#version 300 es
#define SHADER_NAME multi-icon-layer-vertex-shader
in vec2 positions;
in vec3 instancePositions;
in vec3 instancePositions64Low;
in float instanceSizes;
in float instanceAngles;
in vec4 instanceColors;
in float rowIndexes;
in vec4 instanceIconFrames;
in float instanceColorModes;
in vec2 instanceOffsets;
in vec2 instancePixelOffset;
in vec4 instanceClipRect;
out float vColorMode;
out vec4 vColor;
out vec2 vTextureCoords;
out vec2 uv;
vec2 rotate_by_angle(vec2 vertex, float angle) {
float angle_radian = angle * PI / 180.0;
float cos_angle = cos(angle_radian);
float sin_angle = sin(angle_radian);
mat2 rotationMatrix = mat2(cos_angle, -sin_angle, sin_angle, cos_angle);
return rotationMatrix * vertex;
}
float getPixelOffsetFromAlignment(float anchor, float extent, float clipStart, float clipEnd, int mode) {
if (clipEnd < clipStart) return 0.0;
if (mode == ALIGN_MODE_START) {
return max(- (anchor + clipStart), 0.0);
}
if (mode == ALIGN_MODE_CENTER) {
float _min = max(0., anchor + clipStart);
float _max = min(extent, anchor + clipEnd);
return _min < _max ? (_min + _max) / 2.0 - anchor : 0.0;
}
if (mode == ALIGN_MODE_END) {
return min(extent - (anchor + clipEnd), 0.);
}
return 0.0;
}
void main(void) {
geometry.worldPosition = instancePositions;
geometry.uv = positions;
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
uv = positions;
vec2 iconSize = instanceIconFrames.zw;
float sizePixels = clamp(
project_size_to_pixel(instanceSizes * icon.sizeScale, icon.sizeUnits),
icon.sizeMinPixels, icon.sizeMaxPixels
);
float instanceScale = sizePixels / text.fontSize;
vec2 pixelOffset = positions / 2.0 * iconSize + instanceOffsets;
pixelOffset = rotate_by_angle(pixelOffset, instanceAngles) * instanceScale;
pixelOffset += instancePixelOffset;
pixelOffset.y *= -1.0;
vec2 anchorPosScreen;
if (icon.billboard)  {
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0), geometry.position);
anchorPosScreen = gl_Position.xy / gl_Position.w;
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
vec3 offset = vec3(pixelOffset, 0.0);
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position.xy += project_pixel_size_to_clipspace(offset.xy);
} else {
vec3 offset_common = vec3(project_pixel_size(pixelOffset), 0.0);
if (text.flipY) {
offset_common.y *= -1.;
}
DECKGL_FILTER_SIZE(offset_common, geometry);
vec4 anchorPos = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0));
anchorPosScreen = anchorPos.xy / anchorPos.w;
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, offset_common, geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
anchorPosScreen = vec2(anchorPosScreen.x + 1.0, 1.0 - anchorPosScreen.y) / 2.0 * project.viewportSize / project.devicePixelRatio;
vec2 xy = project_size_to_pixel(instanceClipRect.xy);
vec2 wh = project_size_to_pixel(instanceClipRect.zw);
if (text.flipY) {
xy.y = -xy.y - wh.y;
}
if (text.align.x > 0 || text.align.y > 0) {
vec2 viewportPixels = project.viewportSize / project.devicePixelRatio;
vec2 scrollPixels = vec2(
getPixelOffsetFromAlignment(anchorPosScreen.x, viewportPixels.x, xy.x, xy.x + wh.x, text.align.x),
-getPixelOffsetFromAlignment(anchorPosScreen.y, viewportPixels.y, -xy.y - wh.y, -xy.y, text.align.y)
);
pixelOffset += scrollPixels;
gl_Position.xy += project_pixel_size_to_clipspace(scrollPixels);
}
if (instanceClipRect.z >= 0.) {
if (pixelOffset.x < xy.x || pixelOffset.x > xy.x + wh.x) {
gl_Position = vec4(0.0);
}
else if (text.cutoffPixels.x > 0.) {
float vpWidth = project.viewportSize.x / project.devicePixelRatio;
float l = max(anchorPosScreen.x + xy.x, 0.0);
float r = min(anchorPosScreen.x + xy.x + wh.x, vpWidth);
if (r - l < text.cutoffPixels.x) {
gl_Position = vec4(0.0);
}
}
}
if (instanceClipRect.w >= 0.) {
if (pixelOffset.y < xy.y || pixelOffset.y > xy.y + wh.y) {
gl_Position = vec4(0.0);
}
else if (text.cutoffPixels.y > 0.) {
float vpHeight = project.viewportSize.y / project.devicePixelRatio;
float t = max(anchorPosScreen.y - xy.y - wh.y, 0.0);
float b = min(anchorPosScreen.y - xy.y, vpHeight);
if (b - t < text.cutoffPixels.y) {
gl_Position = vec4(0.0);
}
}
}
vTextureCoords = mix(
instanceIconFrames.xy,
instanceIconFrames.xy + iconSize,
(positions.xy + 1.0) / 2.0
) / icon.iconsTextureDim;
vColor = instanceColors;
DECKGL_FILTER_COLOR(vColor, geometry);
vColorMode = instanceColorModes;
}
`,uc=`\
#version 300 es
#define SHADER_NAME multi-icon-layer-fragment-shader
precision highp float;
uniform sampler2D iconsTexture;
in vec4 vColor;
in vec2 vTextureCoords;
in vec2 uv;
out vec4 fragColor;
void main(void) {
geometry.uv = uv;
if (!bool(picking.isActive)) {
float alpha = texture(iconsTexture, vTextureCoords).a;
vec4 color = vColor;
if (sdf.enabled) {
float distance = alpha;
alpha = smoothstep(sdf.buffer - sdf.gamma, sdf.buffer + sdf.gamma, distance);
if (sdf.outlineBuffer > 0.0) {
float inFill = alpha;
float inBorder = smoothstep(sdf.outlineBuffer - sdf.gamma, sdf.outlineBuffer + sdf.gamma, distance);
color = mix(sdf.outlineColor, vColor, inFill);
alpha = inBorder;
}
}
float a = alpha * color.a;
if (a < icon.alphaCutoff) {
discard;
}
fragColor = vec4(color.rgb, a * layer.opacity);
}
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,uu=function({collision:e=!1}={}){return`\
struct IconUniforms {
  sizeScale: f32,
  iconsTextureDim: vec2<f32>,
  sizeBasis: f32,
  sizeMinPixels: f32,
  sizeMaxPixels: f32,
  billboard: i32,
  sizeUnits: i32,
  alphaCutoff: f32
};

struct TextUniforms {
  cutoffPixels: vec2<f32>,
  align: vec2<i32>,
  fontSize: f32,
  flipY: f32
};

struct SdfUniforms {
  gamma: f32,
  enabled: f32,
  buffer: f32,
  outlineBuffer: f32,
  outlineColor: vec4<f32>
};

${e?`\
struct CollisionUniforms {
  sort: i32,
  enabled: i32
};
`:""}

const ALIGN_MODE_START: i32 = 1;
const ALIGN_MODE_CENTER: i32 = 2;
const ALIGN_MODE_END: i32 = 3;

@group(0) @binding(auto) var<uniform> icon: IconUniforms;
@group(0) @binding(auto) var<uniform> text: TextUniforms;
@group(0) @binding(auto) var<uniform> sdf: SdfUniforms;
${e?"@group(0) @binding(auto) var<uniform> collision: CollisionUniforms;":""}
@group(0) @binding(auto) var iconsTexture : texture_2d<f32>;
@group(0) @binding(auto) var iconsTextureSampler : sampler;
${e?`\
@group(0) @binding(auto) var collision_texture : texture_2d<f32>;
`:""}

fn rotate_by_angle(vertex: vec2<f32>, angle_deg: f32) -> vec2<f32> {
  let angle_radian = angle_deg * PI / 180.0;
  let c = cos(angle_radian);
  let s = sin(angle_radian);
  let rotation = mat2x2<f32>(vec2<f32>(c, -s), vec2<f32>(s, c));
  return rotation * vertex;
}

fn get_pixel_offset_from_alignment(
  anchor: f32,
  extent: f32,
  clipStart: f32,
  clipEnd: f32,
  mode: i32
) -> f32 {
  if (clipEnd < clipStart) {
    return 0.0;
  }
  if (mode == ALIGN_MODE_START) {
    return max(-(anchor + clipStart), 0.0);
  }
  if (mode == ALIGN_MODE_CENTER) {
    let minValue = max(0.0, anchor + clipStart);
    let maxValue = min(extent, anchor + clipEnd);
    if (minValue < maxValue) {
      return (minValue + maxValue) / 2.0 - anchor;
    }
    return 0.0;
  }
  if (mode == ALIGN_MODE_END) {
    return min(extent - (anchor + clipEnd), 0.0);
  }
  return 0.0;
}

${e?`\
fn collision_match(texCoords: vec2<f32>, pickingColor: vec3<f32>) -> f32 {
  let textureSize = vec2<i32>(textureDimensions(collision_texture));
  let pixelCoords = clamp(
    vec2<i32>(texCoords * vec2<f32>(textureSize)),
    vec2<i32>(0),
    textureSize - vec2<i32>(1)
  );
  let collisionPickingColor = textureLoad(collision_texture, pixelCoords, 0);
  let delta = dot(abs(collisionPickingColor.rgb - pickingColor), vec3<f32>(1.0));
  return step(delta, 0.001);
}

fn collision_is_visible(texCoords: vec2<f32>, pickingColor: vec3<f32>) -> f32 {
  if (collision.enabled == 0) {
    return 1.0;
  }

  var accumulator = 0.0;
  let stepSize = vec2<f32>(1.0) / project.viewportSize;

  for (var i: i32 = -2; i <= 2; i = i + 1) {
    for (var j: i32 = -2; j <= 2; j = j + 1) {
      let delta = vec2<f32>(f32(j), f32(i)) * stepSize;
      accumulator = accumulator + collision_match(texCoords + delta, pickingColor);
    }
  }

  return pow(accumulator / 25.0, 2.2);
}
`:""}

struct Attributes {
  @location(0) positions: vec2<f32>,

  @location(1) instancePositions: vec3<f32>,
  @location(2) instancePositions64Low: vec3<f32>,
  @location(3) instanceSizes: f32,
  @location(4) instanceAngles: f32,
  @location(5) instanceColors: vec4<f32>,
  @location(6) instanceIconFrames: vec4<f32>,
  @location(7) instanceColorModes: f32,
  @location(8) instanceOffsets: vec2<f32>,
  @location(9) instancePixelOffset: vec2<f32>,
  @location(10) rowIndexes: u32,
  @location(11) instanceClipRect: vec4<f32>,
  ${e?"@location(12) collisionPriorities: f32,":""}
};

struct Varyings {
  @builtin(position) position: vec4<f32>,

  @location(0) vColorMode: f32,
  @location(1) vColor: vec4<f32>,
  @location(2) vTextureCoords: vec2<f32>,
  @location(3) uv: vec2<f32>,
  @location(4) pickingColor: vec3<f32>,
};

@vertex
fn vertexMain(inp: Attributes) -> Varyings {
  geometry.worldPosition = inp.instancePositions;
  geometry.uv = inp.positions;
  geometry.pickingColor = picking_getPickingColorFromIndex(inp.rowIndexes);

  var outp: Varyings;
  outp.uv = inp.positions;

  let iconSize = inp.instanceIconFrames.zw;

  let sizePixels = clamp(
    project_unit_size_to_pixel(inp.instanceSizes * icon.sizeScale, icon.sizeUnits),
    icon.sizeMinPixels, icon.sizeMaxPixels
  );
  let instanceScale = sizePixels / text.fontSize;

  var pixelOffset = inp.positions / 2.0 * iconSize + inp.instanceOffsets;
  pixelOffset = rotate_by_angle(pixelOffset, inp.instanceAngles) * instanceScale;
  pixelOffset = pixelOffset + inp.instancePixelOffset;
  pixelOffset.y = pixelOffset.y * -1.0;

  var pos: vec4<f32>;
  var anchorPosScreen: vec2<f32>;
  if (icon.billboard != 0) {
    pos = project_position_to_clipspace(inp.instancePositions, inp.instancePositions64Low, vec3<f32>(0.0));
    anchorPosScreen = pos.xy / pos.w;

    let clipOffset = project_pixel_size_to_clipspace(pixelOffset);
    pos = vec4<f32>(pos.x + clipOffset.x, pos.y + clipOffset.y, pos.z, pos.w);
  } else {
    var offsetCommon = vec3<f32>(project_pixel_size_vec2(pixelOffset), 0.0);
    if (text.flipY > 0.5) {
      offsetCommon.y = offsetCommon.y * -1.0;
    }
    let anchorPos = project_position_to_clipspace(inp.instancePositions, inp.instancePositions64Low, vec3<f32>(0.0));
    anchorPosScreen = anchorPos.xy / anchorPos.w;
    pos = project_position_to_clipspace(inp.instancePositions, inp.instancePositions64Low, offsetCommon);
  }

  anchorPosScreen = vec2<f32>(anchorPosScreen.x + 1.0, 1.0 - anchorPosScreen.y) / 2.0 *
    project.viewportSize / project.devicePixelRatio;
  var xy = project_size_vec2(inp.instanceClipRect.xy) * project.scale;
  var wh = project_size_vec2(inp.instanceClipRect.zw) * project.scale;

  if (text.flipY > 0.5) {
    xy.y = -xy.y - wh.y;
  }
  if (text.align.x > 0 || text.align.y > 0) {
    let viewportPixels = project.viewportSize / project.devicePixelRatio;
    let scrollPixels = vec2<f32>(
      get_pixel_offset_from_alignment(anchorPosScreen.x, viewportPixels.x, xy.x, xy.x + wh.x, text.align.x),
      -get_pixel_offset_from_alignment(anchorPosScreen.y, viewportPixels.y, -xy.y - wh.y, -xy.y, text.align.y)
    );
    pixelOffset = pixelOffset + scrollPixels;
    let scrollClipOffset = project_pixel_size_to_clipspace(scrollPixels);
    pos.x = pos.x + scrollClipOffset.x;
    pos.y = pos.y + scrollClipOffset.y;
  }

  if (inp.instanceClipRect.z >= 0.0) {
    if (pixelOffset.x < xy.x || pixelOffset.x > xy.x + wh.x) {
      pos = vec4<f32>(0.0);
    } else if (text.cutoffPixels.x > 0.0) {
      let viewportWidth = project.viewportSize.x / project.devicePixelRatio;
      let left = max(anchorPosScreen.x + xy.x, 0.0);
      let right = min(anchorPosScreen.x + xy.x + wh.x, viewportWidth);
      if (right - left < text.cutoffPixels.x) {
        pos = vec4<f32>(0.0);
      }
    }
  }
  if (inp.instanceClipRect.w >= 0.0) {
    if (pixelOffset.y < xy.y || pixelOffset.y > xy.y + wh.y) {
      pos = vec4<f32>(0.0);
    } else if (text.cutoffPixels.y > 0.0) {
      let viewportHeight = project.viewportSize.y / project.devicePixelRatio;
      let top = max(anchorPosScreen.y - xy.y - wh.y, 0.0);
      let bottom = min(anchorPosScreen.y - xy.y, viewportHeight);
      if (bottom - top < text.cutoffPixels.y) {
        pos = vec4<f32>(0.0);
      }
    }
  }

  ${e?`\
  if (collision.sort != 0) {
    pos.z = -0.001 * inp.collisionPriorities * pos.w;
  }
  `:""}

  let uvMix = (inp.positions.xy + vec2<f32>(1.0, 1.0)) * 0.5;
  outp.vTextureCoords = mix(inp.instanceIconFrames.xy, inp.instanceIconFrames.xy + iconSize, uvMix) / icon.iconsTextureDim;

  outp.position = pos;
  outp.vColor = inp.instanceColors;
  outp.vColorMode = inp.instanceColorModes;
  outp.pickingColor = picking_getPickingColorFromIndex(inp.rowIndexes);

  return outp;
}

@fragment
fn fragmentMain(inp: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = inp.uv;

  let texColor = textureSample(iconsTexture, iconsTextureSampler, inp.vTextureCoords);
  var alpha = texColor.a;
  var color = inp.vColor;

  if (sdf.enabled > 0.5) {
    let distance = alpha;
    alpha = smoothstep(sdf.buffer - sdf.gamma, sdf.buffer + sdf.gamma, distance);

    if (sdf.outlineBuffer > 0.0) {
      let inFill = alpha;
      let inBorder = smoothstep(sdf.outlineBuffer - sdf.gamma, sdf.outlineBuffer + sdf.gamma, distance);
      color = mix(sdf.outlineColor, inp.vColor, inFill);
      alpha = inBorder;
    }
  } else if (inp.vColorMode == 0.0) {
    color = texColor;
  }

  var a = alpha * color.a * layer.opacity;
  if (a < icon.alphaCutoff) {
    discard;
  }

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(inp.pickingColor)) {
      discard;
    }
    return vec4<f32>(inp.pickingColor, 1.0);
  }

  ${e?`\
  let collisionFade = collision_is_visible(inp.position.xy / project.viewportSize, inp.pickingColor);
  a = a * collisionFade;
  if (a <= 0.0001) {
    discard;
  }
  `:""}

  var fragColor = deckgl_premultiplied_alpha(vec4<f32>(color.rgb, a));

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(inp.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  return fragColor;
}
`}();class ud extends c4{getShaders(){let e=super.getShaders();return{...e,modules:[...e.modules,ua,un],vs:ul,fs:uc,source:uu}}initializeState(){super.initializeState();let e=this.getAttributeManager();e.attributes.instanceIconDefs.settings.update=this.calculateInstanceIconDefs,e.addInstanced({rowIndexes:{type:"uint32",size:1,bufferGroup:"icon-instance-data",accessor:(e,{index:t})=>t},instanceClipRect:{size:4,bufferGroup:"icon-instance-data",accessor:"getContentBox",defaultValue:[0,0,-1,-1]}})}updateState(e){super.updateState(e);let{props:t,oldProps:i,changeFlags:o}=e,{outlineColor:r}=t;if(o.extensionsChanged){this.state.fillModel?.destroy();let e="webgpu"===this.context.device.type?this._getModel(`${this.props.id}-fill`):void 0;this.setState({fillModel:e,models:e?[this.state.model,e]:[this.state.model]})}if(o.updateTriggersChanged&&(o.updateTriggersChanged.getIcon||o.updateTriggersChanged.getIconOffsets)&&this.getAttributeManager().invalidate("instanceIconDefs"),r!==i.outlineColor){let e=[r[0]/255,r[1]/255,r[2]/255,(r[3]??255)/255];this.setState({outlineColor:e})}!t.sdf&&t.outlineWidth&&cU.f.warn(`${this.id}: fontSettings.sdf is required to render outline`)()}draw(e){let{sdf:t,smoothing:i,fontSize:o,outlineWidth:r,contentCutoffPixels:n,contentAlignHorizontal:s,contentAlignVertical:a}=this.props,{outlineColor:l}=this.state,c=r?Math.max(i,.75*(1-r)):-1,u=this.state.model,d={buffer:.75,outlineBuffer:c,gamma:i,enabled:!!t,outlineColor:l},f={contentCutoffPixels:n,contentAlignHorizontal:s,contentAlignVertical:a,fontSize:o,viewport:this.context.viewport};if(u.shaderInputs.setProps({sdf:d,text:f}),super.draw(e),t&&r){let{iconManager:e}=this.state;if(e.getTexture()){let e=this.state.fillModel||u;e.shaderInputs.setProps({sdf:{...d,outlineBuffer:.75},text:f}),this._drawModel(e)}}}calculateInstanceIconDefs(e,{startRow:t,endRow:i}){let{data:o,getIcon:r,getIconOffsets:n}=this.props,s=e.getVertexOffset(t),a=e.value,{iterable:l,objectInfo:c}=aR(o,t,i);for(let t of l){c.index++;let i=r(t,c),o=n(t,c);if(i){let t=0;for(let r of Array.from(i)){let i=super.getInstanceIconDef(r);i[0]=o[2*t],i[1]+=o[2*t+1],i[6]=1,a.set(i,s),s+=e.size,t++}}}}}ud.defaultProps={getIconOffsets:{type:"accessor",value:e=>e.offsets},getContentBox:{type:"accessor",value:[0,0,-1,-1]},fontSize:1,alphaCutoff:.001,smoothing:.1,outlineWidth:0,outlineColor:{type:"color",value:[0,0,0,255]},contentCutoffPixels:{type:"array",value:[0,0]},contentAlignHorizontal:"none",contentAlignVertical:"none"},ud.layerName="MultiIconLayer";class uf{constructor({fontSize:e=24,buffer:t=3,radius:i=8,cutoff:o=.25,fontFamily:r="sans-serif",fontWeight:n="normal",fontStyle:s="normal",lang:a=null}={}){this.buffer=t,this.cutoff=o,this.radius=i,this.lang=a;let l=this.size=e+4*t,c=this._createCanvas(l),u=this.ctx=c.getContext("2d",{willReadFrequently:!0});u.font=`${s} ${n} ${e}px ${r}`,u.textBaseline="alphabetic",u.textAlign="left",u.fillStyle="black",this.gridOuter=new Float64Array(l*l),this.gridInner=new Float64Array(l*l),this.f=new Float64Array(l),this.z=new Float64Array(l+1),this.v=new Uint16Array(l)}_createCanvas(e){let t=document.createElement("canvas");return t.width=t.height=e,t}draw(e){let{width:t,actualBoundingBoxAscent:i,actualBoundingBoxDescent:o,actualBoundingBoxLeft:r,actualBoundingBoxRight:n}=this.ctx.measureText(e),s=Math.ceil(i),a=Math.max(0,Math.min(this.size-this.buffer,Math.ceil(n-r))),l=Math.min(this.size-this.buffer,s+Math.ceil(o)),c=a+2*this.buffer,u=l+2*this.buffer,d=Math.max(c*u,0),f=new Uint8ClampedArray(d),p={data:f,width:c,height:u,glyphWidth:a,glyphHeight:l,glyphTop:s,glyphLeft:0,glyphAdvance:t};if(0===a||0===l)return p;let{ctx:h,buffer:g,gridInner:m,gridOuter:v}=this;this.lang&&(h.lang=this.lang),h.clearRect(g,g,a,l),h.fillText(e,g,g+s);let _=h.getImageData(g,g,a,l);v.fill(1e20,0,d),m.fill(0,0,d);for(let e=0;e<l;e++)for(let t=0;t<a;t++){let i=_.data[4*(e*a+t)+3]/255;if(0===i)continue;let o=(e+g)*c+t+g;if(1===i)v[o]=0,m[o]=1e20;else{let e=.5-i;v[o]=e>0?e*e:0,m[o]=e<0?e*e:0}}up(v,0,0,c,u,c,this.f,this.v,this.z),up(m,g,g,a,l,c,this.f,this.v,this.z);for(let e=0;e<d;e++){let t=Math.sqrt(v[e])-Math.sqrt(m[e]);f[e]=Math.round(255-255*(t/this.radius+this.cutoff))}return p}}function up(e,t,i,o,r,n,s,a,l){for(let c=t;c<t+o;c++)uh(e,i*n+c,n,r,s,a,l);for(let c=i;c<i+r;c++)uh(e,c*n+t,1,o,s,a,l)}function uh(e,t,i,o,r,n,s){n[0]=0,s[0]=-1e20,s[1]=1e20,r[0]=e[t];for(let a=1,l=0,c=0;a<o;a++){r[a]=e[t+a*i];let o=a*a;do{let e=n[l];c=(r[a]-r[e]+o-e*e)/(a-e)/2}while(c<=s[l]&&--l>-1)n[++l]=a,s[l]=c,s[l+1]=1e20}for(let a=0,l=0;a<o;a++){for(;s[l+1]<a;)l++;let o=n[l],c=a-o;e[t+a*i]=r[o]+c*c}}var cU=iJ;let ug=[];function um(e,t,i,o){let r=0;for(let n=t;n<i;n++){let t=e[n];r+=o[t]?.advance||0}return r}function uv(e,t,i,o,r,n){let s=t,a=0;for(let l=t;l<i;l++){let t=um(e,l,l+1,r);a+t>o&&(s<l&&n.push(l),s=l,a=0),a+=t}return a}class u_{constructor(e=5){this._cache={},this._order=[],this.limit=e}get(e){let t=this._cache[e];return t&&(this._deleteOrder(e),this._appendOrder(e)),t}set(e,t){this._cache[e]?this.delete(e):Object.keys(this._cache).length===this.limit&&this.delete(this._order[0]),this._cache[e]=t,this._appendOrder(e)}delete(e){this._cache[e]&&(delete this._cache[e],this._deleteOrder(e))}_deleteOrder(e){let t=this._order.indexOf(e);t>=0&&this._order.splice(t,1)}_appendOrder(e){this._order.push(e)}}let uy={fontFamily:"Monaco, monospace",fontWeight:"normal",characterSet:function(){let e=[];for(let t=32;t<128;t++)e.push(String.fromCharCode(t));return e}(),fontSize:64,buffer:4,sdf:!1,cutoff:.25,radius:12,smoothing:.1},ux=new u_(3);function ub(e,t,i,o){e.font=`${o} ${i}px ${t}`,e.fillStyle="#000",e.textBaseline="alphabetic",e.textAlign="left"}class uw{constructor(){this.props={...uy}}get atlas(){return this._atlas}get mapping(){return this._atlas&&this._atlas.mapping}setProps(e={}){Object.assign(this.props,e),e._getFontRenderer&&(this._getFontRenderer=e._getFontRenderer),this._key=this._getKey();let t=function(e,t){let i;i=new Set("string"==typeof t?Array.from(t):t);let o=ux.get(e);if(!o)return i;for(let e in o.mapping)i.has(e)&&i.delete(e);return i}(this._key,this.props.characterSet),i=ux.get(this._key);if(i&&0===t.size){this._atlas!==i&&(this._atlas=i);return}let o=this._generateFontAtlas(t,i);this._atlas=o,ux.set(this._key,o)}_generateFontAtlas(e,t){let i,{fontFamily:o,fontWeight:r,fontSize:n,buffer:s,sdf:a,radius:l,cutoff:c}=this.props,u=t&&t.data;u||((u=document.createElement("canvas")).width=1024);let d=u.getContext("2d",{willReadFrequently:!0});ub(d,o,n,r);let f=e=>(function(e,t,i){if(void 0===i){let i=e.measureText("A");return i.fontBoundingBoxAscent?{advance:0,width:0,ascent:Math.ceil(i.fontBoundingBoxAscent),descent:Math.ceil(i.fontBoundingBoxDescent)}:{advance:0,width:0,ascent:.9*t,descent:.3*t}}let o=e.measureText(i);return o.actualBoundingBoxAscent?{advance:o.width,width:Math.ceil(o.actualBoundingBoxRight-o.actualBoundingBoxLeft),ascent:Math.ceil(o.actualBoundingBoxAscent),descent:Math.ceil(o.actualBoundingBoxDescent)}:{advance:o.width,width:o.width,ascent:.9*t,descent:.3*t}})(d,n,e);this._getFontRenderer?i=this._getFontRenderer(this.props):a&&(i={measure:f,draw:function({fontSize:e,buffer:t,radius:i,cutoff:o,fontFamily:r,fontWeight:n}){let s=new uf({fontSize:e,buffer:t,radius:i,cutoff:o,fontFamily:r,fontWeight:`${n}`});return e=>{let{data:i,width:o,height:r}=s.draw(e),n=new ImageData(o,r);for(let e=0;e<i.length;e++)n.data[4*e+3]=i[e];return{data:n,left:t,top:t}}}(this.props)});let{mapping:p,canvasHeight:h,xOffset:g,yOffsetMin:m,yOffsetMax:v}=function({characterSet:e,measureText:t,buffer:i,maxCanvasWidth:o,mapping:r={},xOffset:n=0,yOffsetMin:s=0,yOffsetMax:a=0}){let l=n,c=s,u=a;for(let n of e)if(!r[n]){let{advance:e,width:s,ascent:a,descent:d}=t(n),f=a+d;l+s+2*i>o&&(l=0,c=u),r[n]={x:l+i,y:c+i,width:s,height:f,advance:e,anchorX:s/2,anchorY:a},l+=s+2*i,u=Math.max(u,c+f+2*i)}return{mapping:r,xOffset:l,yOffsetMin:c,yOffsetMax:u,canvasHeight:Math.pow(2,Math.ceil(Math.log2(u)))}}({measureText:e=>i?i.measure(e):f(e),buffer:s,characterSet:e,maxCanvasWidth:1024,...t&&{mapping:t.mapping,xOffset:t.xOffset,yOffsetMin:t.yOffsetMin,yOffsetMax:t.yOffsetMax}});if(u.height!==h){let e=u.height>0?d.getImageData(0,0,u.width,u.height):null;u.height=h,e&&d.putImageData(e,0,0)}if(ub(d,o,n,r),i)for(let t of e){let e=p[t],o=e.width,{data:r,left:n=0,top:s=0}=i.draw(t),a=e.x-n,l=e.y-s,c=Math.max(0,Math.round(a)),f=Math.max(0,Math.round(l)),h=Math.min(r.width,u.width-c),g=Math.min(r.height,u.height-f);d.putImageData(r,c,f,0,0,h,g),e.x=c,e.y=f,e.width=h,e.height=g,e.anchorX+=h/2-n-o/2,e.anchorY+=s}else for(let t of e){let e=p[t];d.fillText(t,e.x,e.y+e.anchorY)}let _=i?i.measure():f();return{baselineOffset:(_.ascent-_.descent)/2,xOffset:g,yOffsetMin:m,yOffsetMax:v,mapping:p,data:u,width:u.width,height:u.height}}_getKey(){let{fontFamily:e,fontWeight:t,fontSize:i,buffer:o,sdf:r,radius:n,cutoff:s}=this.props;return r?`${e} ${t} ${i} ${o} ${n} ${s}`:`${e} ${t} ${i} ${o}`}}let uP=`\
layout(std140) uniform textBackgroundUniforms {
  bool billboard;
  float sizeScale;
  float sizeMinPixels;
  float sizeMaxPixels;
  vec4 borderRadius;
  vec4 padding;
  highp int sizeUnits;
  bool stroked;
} textBackground;
`,uC={name:"textBackground",source:`\
struct TextBackgroundUniforms {
  billboard: f32,
  sizeScale: f32,
  sizeMinPixels: f32,
  sizeMaxPixels: f32,
  borderRadius: vec4<f32>,
  padding: vec4<f32>,
  sizeUnits: i32,
  stroked: f32,
};

@group(0) @binding(auto) var<uniform> textBackground: TextBackgroundUniforms;
`,vs:uP,fs:uP,uniformTypes:{billboard:"f32",sizeScale:"f32",sizeMinPixels:"f32",sizeMaxPixels:"f32",borderRadius:"vec4<f32>",padding:"vec4<f32>",sizeUnits:"i32",stroked:"f32"}},uS=`\
#version 300 es
#define SHADER_NAME text-background-layer-vertex-shader
in vec2 positions;
in vec3 instancePositions;
in vec3 instancePositions64Low;
in vec4 instanceRects;
in vec4 instanceClipRect;
in float instanceSizes;
in float instanceAngles;
in vec2 instancePixelOffsets;
in float instanceLineWidths;
in vec4 instanceFillColors;
in vec4 instanceLineColors;
out vec4 vFillColor;
out vec4 vLineColor;
out float vLineWidth;
out vec2 uv;
out vec2 dimensions;
vec2 rotate_by_angle(vec2 vertex, float angle) {
float angle_radian = radians(angle);
float cos_angle = cos(angle_radian);
float sin_angle = sin(angle_radian);
mat2 rotationMatrix = mat2(cos_angle, -sin_angle, sin_angle, cos_angle);
return rotationMatrix * vertex;
}
void main(void) {
geometry.worldPosition = instancePositions;
geometry.uv = positions;
geometry.pickingColor = picking_getPickingColorFromInstanceID();
uv = positions;
vLineWidth = instanceLineWidths;
float sizePixels = clamp(
project_size_to_pixel(instanceSizes * textBackground.sizeScale, textBackground.sizeUnits),
textBackground.sizeMinPixels, textBackground.sizeMaxPixels
);
float instanceScale = sizePixels / text.fontSize;
dimensions = instanceRects.zw * instanceScale + textBackground.padding.xy + textBackground.padding.zw;
vec2 pixelOffset = (positions * instanceRects.zw + instanceRects.xy) * instanceScale + mix(-textBackground.padding.xy, textBackground.padding.zw, positions);
pixelOffset = rotate_by_angle(pixelOffset, instanceAngles);
pixelOffset += instancePixelOffsets;
pixelOffset.y *= -1.0;
vec2 xy = project_size_to_pixel(instanceClipRect.xy);
vec2 wh = project_size_to_pixel(instanceClipRect.zw);
if (text.flipY) {
xy.y = -xy.y - wh.y;
}
if (instanceClipRect.z >= 0.0) {
dimensions.x = wh.x;
pixelOffset.x = xy.x + uv.x * wh.x + mix(-textBackground.padding.x, textBackground.padding.z, uv.x);
}
if (instanceClipRect.w >= 0.0) {
dimensions.y = wh.y;
pixelOffset.y = xy.y + uv.y * wh.y + mix(-textBackground.padding.y, textBackground.padding.w, uv.y);
}
if (textBackground.billboard)  {
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0), geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
vec3 offset = vec3(pixelOffset, 0.0);
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position.xy += project_pixel_size_to_clipspace(offset.xy);
} else {
vec3 offset_common = vec3(project_pixel_size(pixelOffset), 0.0);
if (text.flipY) {
offset_common.y *= -1.;
}
DECKGL_FILTER_SIZE(offset_common, geometry);
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, offset_common, geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
vFillColor = vec4(instanceFillColors.rgb, instanceFillColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vFillColor, geometry);
vLineColor = vec4(instanceLineColors.rgb, instanceLineColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vLineColor, geometry);
}
`,uL=`\
#version 300 es
#define SHADER_NAME text-background-layer-fragment-shader
precision highp float;
in vec4 vFillColor;
in vec4 vLineColor;
in float vLineWidth;
in vec2 uv;
in vec2 dimensions;
out vec4 fragColor;
float round_rect(vec2 p, vec2 size, vec4 radii) {
vec2 pixelPositionCB = (p - 0.5) * size;
vec2 sizeCB = size * 0.5;
float maxBorderRadius = min(size.x, size.y) * 0.5;
vec4 borderRadius = vec4(min(radii, maxBorderRadius));
borderRadius.xy =
(pixelPositionCB.x > 0.0) ? borderRadius.xy : borderRadius.zw;
borderRadius.x = (pixelPositionCB.y > 0.0) ? borderRadius.x : borderRadius.y;
vec2 q = abs(pixelPositionCB) - sizeCB + borderRadius.x;
return -(min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - borderRadius.x);
}
float rect(vec2 p, vec2 size) {
vec2 pixelPosition = p * size;
return min(min(pixelPosition.x, size.x - pixelPosition.x),
min(pixelPosition.y, size.y - pixelPosition.y));
}
vec4 get_stroked_fragColor(float dist) {
float isBorder = smoothedge(dist, vLineWidth);
return mix(vFillColor, vLineColor, isBorder);
}
void main(void) {
geometry.uv = uv;
if (textBackground.borderRadius != vec4(0.0)) {
float distToEdge = round_rect(uv, dimensions, textBackground.borderRadius);
float shapeAlpha = smoothedge(-distToEdge, 0.0);
if (shapeAlpha == 0.0) {
discard;
}
if (textBackground.stroked) {
fragColor = get_stroked_fragColor(distToEdge);
} else {
fragColor = vFillColor;
}
fragColor.a *= shapeAlpha;
} else {
if (textBackground.stroked) {
float distToEdge = rect(uv, dimensions);
fragColor = get_stroked_fragColor(distToEdge);
} else {
fragColor = vFillColor;
}
}
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,uM=`\
struct TextUniforms {
  cutoffPixels: vec2<f32>,
  align: vec2<i32>,
  fontSize: f32,
  flipY: f32,
};

@group(0) @binding(auto) var<uniform> text: TextUniforms;

fn rotate_by_angle(vertex: vec2<f32>, angle: f32) -> vec2<f32> {
  let angleRadian = radians(angle);
  let cosine = cos(angleRadian);
  let sine = sin(angleRadian);
  let rotationMatrix = mat2x2<f32>(
    vec2<f32>(cosine, -sine),
    vec2<f32>(sine, cosine)
  );
  return rotationMatrix * vertex;
}

struct Attributes {
  @builtin(instance_index) instanceIndex: u32,
  @location(0) positions: vec2<f32>,
  @location(1) instancePositions: vec3<f32>,
  @location(2) instancePositions64Low: vec3<f32>,
  @location(3) instanceSizes: f32,
  @location(4) instanceAngles: f32,
  @location(5) instanceRects: vec4<f32>,
  @location(6) instanceClipRect: vec4<f32>,
  @location(7) instancePixelOffsets: vec2<f32>,
  @location(8) instanceFillColors: vec4<f32>,
  @location(9) instanceLineColors: vec4<f32>,
  @location(10) instanceLineWidths: f32,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vFillColor: vec4<f32>,
  @location(1) vLineColor: vec4<f32>,
  @location(2) vLineWidth: f32,
  @location(3) uv: vec2<f32>,
  @location(4) dimensions: vec2<f32>,
  @location(5) pickingColor: vec3<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  geometry.worldPosition = attributes.instancePositions;
  geometry.uv = attributes.positions;
  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.instanceIndex);

  var varyings: Varyings;
  varyings.uv = attributes.positions;
  varyings.vLineWidth = attributes.instanceLineWidths;

  let sizePixels = clamp(
    project_unit_size_to_pixel(
      attributes.instanceSizes * textBackground.sizeScale,
      textBackground.sizeUnits
    ),
    textBackground.sizeMinPixels,
    textBackground.sizeMaxPixels
  );
  let instanceScale = sizePixels / text.fontSize;

  varyings.dimensions = attributes.instanceRects.zw * instanceScale +
    textBackground.padding.xy + textBackground.padding.zw;

  var pixelOffset =
    (attributes.positions * attributes.instanceRects.zw + attributes.instanceRects.xy) *
      instanceScale +
    mix(-textBackground.padding.xy, textBackground.padding.zw, attributes.positions);
  pixelOffset = rotate_by_angle(pixelOffset, attributes.instanceAngles);
  pixelOffset = pixelOffset + attributes.instancePixelOffsets;
  pixelOffset.y = pixelOffset.y * -1.0;

  var xy = project_size_vec2(attributes.instanceClipRect.xy) * project.scale;
  let wh = project_size_vec2(attributes.instanceClipRect.zw) * project.scale;
  if (text.flipY > 0.5) {
    xy.y = -xy.y - wh.y;
  }
  if (attributes.instanceClipRect.z >= 0.0) {
    varyings.dimensions.x = wh.x;
    pixelOffset.x = xy.x + varyings.uv.x * wh.x + mix(
      -textBackground.padding.x,
      textBackground.padding.z,
      varyings.uv.x
    );
  }
  if (attributes.instanceClipRect.w >= 0.0) {
    varyings.dimensions.y = wh.y;
    pixelOffset.y = xy.y + varyings.uv.y * wh.y + mix(
      -textBackground.padding.y,
      textBackground.padding.w,
      varyings.uv.y
    );
  }

  if (textBackground.billboard > 0.5) {
    var position = project_position_to_clipspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      vec3<f32>(0.0)
    );
    let clipOffset = project_pixel_size_to_clipspace(pixelOffset);
    position = vec4<f32>(
      position.x + clipOffset.x,
      position.y + clipOffset.y,
      position.z,
      position.w
    );
    varyings.position = position;
  } else {
    var offsetCommon = vec3<f32>(project_pixel_size_vec2(pixelOffset), 0.0);
    if (text.flipY > 0.5) {
      offsetCommon.y = offsetCommon.y * -1.0;
    }
    varyings.position = project_position_to_clipspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      offsetCommon
    );
  }

  varyings.vFillColor = vec4<f32>(
    attributes.instanceFillColors.rgb,
    attributes.instanceFillColors.a * layer.opacity
  );
  varyings.vLineColor = vec4<f32>(
    attributes.instanceLineColors.rgb,
    attributes.instanceLineColors.a * layer.opacity
  );
  varyings.pickingColor = geometry.pickingColor;
  return varyings;
}

fn round_rect(point: vec2<f32>, size: vec2<f32>, radii: vec4<f32>) -> f32 {
  let pixelPosition = (point - 0.5) * size;
  let halfSize = size * 0.5;
  let maxBorderRadius = min(size.x, size.y) * 0.5;
  var borderRadius = min(radii, vec4<f32>(maxBorderRadius));

  borderRadius = select(borderRadius.zwxy, borderRadius, pixelPosition.x > 0.0);
  let radius = select(borderRadius.y, borderRadius.x, pixelPosition.y > 0.0);
  let q = abs(pixelPosition) - halfSize + radius;
  return -(min(max(q.x, q.y), 0.0) + length(max(q, vec2<f32>(0.0))) - radius);
}

fn rect(point: vec2<f32>, size: vec2<f32>) -> f32 {
  let pixelPosition = point * size;
  return min(
    min(pixelPosition.x, size.x - pixelPosition.x),
    min(pixelPosition.y, size.y - pixelPosition.y)
  );
}

fn get_stroked_frag_color(
  distanceToEdge: f32,
  lineWidth: f32,
  fillColor: vec4<f32>,
  lineColor: vec4<f32>
) -> vec4<f32> {
  let isBorder = smoothedge(distanceToEdge, lineWidth);
  return mix(fillColor, lineColor, isBorder);
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = varyings.uv;
  var fragColor: vec4<f32>;

  if (any(textBackground.borderRadius != vec4<f32>(0.0))) {
    let distanceToEdge = round_rect(
      varyings.uv,
      varyings.dimensions,
      textBackground.borderRadius
    );
    let shapeAlpha = smoothedge(-distanceToEdge, 0.0);
    if (shapeAlpha == 0.0) {
      discard;
    }
    if (textBackground.stroked > 0.5) {
      fragColor = get_stroked_frag_color(
        distanceToEdge,
        varyings.vLineWidth,
        varyings.vFillColor,
        varyings.vLineColor
      );
    } else {
      fragColor = varyings.vFillColor;
    }
    fragColor.a = fragColor.a * shapeAlpha;
  } else if (textBackground.stroked > 0.5) {
    let distanceToEdge = rect(varyings.uv, varyings.dimensions);
    fragColor = get_stroked_frag_color(
      distanceToEdge,
      varyings.vLineWidth,
      varyings.vFillColor,
      varyings.vLineColor
    );
  } else {
    fragColor = varyings.vFillColor;
  }

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(varyings.pickingColor)) {
      discard;
    }
    return vec4<f32>(varyings.pickingColor, 1.0);
  }

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(varyings.pickingColor - highlightedObjectColor))) {
      let highlightAlpha = picking.highlightColor.a;
      let blendedAlpha = highlightAlpha + fragColor.a * (1.0 - highlightAlpha);
      if (blendedAlpha > 0.0) {
        let highlightRatio = highlightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highlightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  return deckgl_premultiplied_alpha(fragColor);
}
`,uE={billboard:!0,sizeScale:1,sizeUnits:"pixels",sizeMinPixels:0,sizeMaxPixels:Number.MAX_SAFE_INTEGER,fontSize:1,borderRadius:{type:"object",value:0},padding:{type:"array",value:[0,0,0,0]},getPosition:{type:"accessor",value:e=>e.position},getSize:{type:"accessor",value:1},getAngle:{type:"accessor",value:0},getPixelOffset:{type:"accessor",value:[0,0]},getBoundingRect:{type:"accessor",value:[0,0,0,0]},getClipRect:{type:"accessor",value:[0,0,-1,-1]},getFillColor:{type:"accessor",value:[0,0,0,255]},getLineColor:{type:"accessor",value:[0,0,0,255]},getLineWidth:{type:"accessor",value:1}};class uA extends l4{getShaders(){return super.getShaders({vs:uS,fs:uL,source:uM,modules:[ij,ia,i1,uC,ua]})}initializeState(){this.getAttributeManager().addInstanced({instancePositions:{size:3,type:"float64",fp64:this.use64bitPositions(),transition:!0,accessor:"getPosition"},instanceSizes:{size:1,transition:!0,bufferGroup:"text-background-instance-data",accessor:"getSize",defaultValue:1},instanceAngles:{size:1,transition:!0,bufferGroup:"text-background-instance-data",accessor:"getAngle"},instanceRects:{size:4,bufferGroup:"text-background-instance-data",accessor:"getBoundingRect"},instanceClipRect:{size:4,bufferGroup:"text-background-instance-data",accessor:"getClipRect",defaultValue:[0,0,-1,-1]},instancePixelOffsets:{size:2,transition:!0,bufferGroup:"text-background-instance-data",accessor:"getPixelOffset"},instanceFillColors:{size:4,transition:!0,type:"unorm8",accessor:"getFillColor",defaultValue:[0,0,0,255]},instanceLineColors:{size:4,transition:!0,type:"unorm8",accessor:"getLineColor",defaultValue:[0,0,0,255]},instanceLineWidths:{size:1,transition:!0,bufferGroup:"text-background-instance-data",accessor:"getLineWidth",defaultValue:1}})}updateState(e){super.updateState(e);let{changeFlags:t}=e;t.extensionsChanged&&(this.state.model?.destroy(),this.state.model=this._getModel(),this.getAttributeManager().invalidateAll())}draw({uniforms:e}){let{billboard:t,sizeScale:i,sizeUnits:o,sizeMinPixels:r,sizeMaxPixels:n,getLineWidth:s,fontSize:a}=this.props,{padding:l,borderRadius:c}=this.props;l.length<4&&(l=[l[0],l[1],l[0],l[1]]),Array.isArray(c)||(c=[c,c,c,c]);let u=this.state.model,d={billboard:t,stroked:!!s,borderRadius:c,padding:l,sizeUnits:ih.f[o],sizeScale:i,sizeMinPixels:r,sizeMaxPixels:n},f={fontSize:a,viewport:this.context.viewport};u.shaderInputs.setProps({textBackground:d,text:f}),u.draw(this.context.renderPass)}_getModel(){return new l8.f(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new cV.n({topology:"triangle-strip",vertexCount:4,attributes:{positions:{size:2,value:new Float32Array([0,0,1,0,0,1,1,1])}}}),isInstanced:!0})}}uA.defaultProps=uE,uA.layerName="TextBackgroundLayer";let uI={start:1,middle:0,end:-1},uT={top:1,center:0,bottom:-1},uR=[0,0,0,255],uO={billboard:!0,sizeScale:1,sizeUnits:"pixels",sizeMinPixels:0,sizeMaxPixels:Number.MAX_SAFE_INTEGER,background:!1,getBackgroundColor:{type:"accessor",value:[255,255,255,255]},getBorderColor:{type:"accessor",value:uR},getBorderWidth:{type:"accessor",value:0},backgroundBorderRadius:{type:"object",value:0},backgroundPadding:{type:"array",value:[0,0,0,0]},characterSet:{type:"object",value:uy.characterSet},fontFamily:uy.fontFamily,fontWeight:uy.fontWeight,lineHeight:1,outlineWidth:{type:"number",value:0,min:0},outlineColor:{type:"color",value:uR},fontSettings:{type:"object",value:{},compare:1},wordBreak:"break-word",maxWidth:{type:"number",value:-1},contentCutoffPixels:{type:"array",value:[0,0]},contentAlignHorizontal:"none",contentAlignVertical:"none",getText:{type:"accessor",value:e=>e.text},getPosition:{type:"accessor",value:e=>e.position},getColor:{type:"accessor",value:uR},getSize:{type:"accessor",value:32},getAngle:{type:"accessor",value:0},getTextAnchor:{type:"accessor",value:"middle"},getAlignmentBaseline:{type:"accessor",value:"center"},getPixelOffset:{type:"accessor",value:[0,0]},getContentBox:{type:"accessor",value:[0,0,-1,-1]},backgroundColor:{deprecatedFor:["background","getBackgroundColor"]}};class uk extends l5{constructor(){super(...arguments),this.getBoundingRect=(e,t)=>{let{size:[i,o]}=this.transformParagraph(e,t),{getTextAnchor:r,getAlignmentBaseline:n}=this.props;return[(uI["function"==typeof r?r(e,t):r]-1)*i/2,(uT["function"==typeof n?n(e,t):n]-1)*o/2,i,o]},this.getIconOffsets=(e,t)=>{let{getTextAnchor:i,getAlignmentBaseline:o}=this.props,{x:r,y:n,rowWidth:s,size:[,a]}=this.transformParagraph(e,t),l=uI["function"==typeof i?i(e,t):i],c=uT["function"==typeof o?o(e,t):o],u=r.length,d=Array(2*u),f=0;for(let e=0;e<u;e++)d[f++]=(l-1)*s[e]/2+r[e],d[f++]=(c-1)*a/2+n[e];return d}}initializeState(){this.state={styleVersion:0,fontAtlasManager:new uw},this.props.maxWidth>0&&cU.f.once(1,"v8.9 breaking change: TextLayer maxWidth is now relative to text size")()}updateState(e){let{props:t,oldProps:i,changeFlags:o}=e;(o.dataChanged||o.updateTriggersChanged&&(o.updateTriggersChanged.all||o.updateTriggersChanged.getText))&&this._updateText(),(this._updateFontAtlas()||t.lineHeight!==i.lineHeight||t.wordBreak!==i.wordBreak||t.maxWidth!==i.maxWidth)&&this.setState({styleVersion:this.state.styleVersion+1})}getPickingInfo({info:e}){return e.object=e.index>=0?this.props.data[e.index]:null,e}_updateFontAtlas(){let{fontSettings:e,fontFamily:t,fontWeight:i,_getFontRenderer:o}=this.props,{fontAtlasManager:r,characterSet:n}=this.state,s={...e,characterSet:n,fontFamily:t,fontWeight:i,_getFontRenderer:o};if(!r.mapping)return r.setProps(s),!0;for(let e in s)if(s[e]!==r.props[e])return r.setProps(s),!0;return!1}_updateText(){let e,{data:t,characterSet:i}=this.props,o=t.attributes?.getText,{getText:r}=this.props,n=t.startIndices,s="auto"===i&&new Set;if(o&&n){let{texts:i,characterCount:a}=function({value:e,length:t,stride:i,offset:o,startIndices:r,characterSet:n}){let s=e.BYTES_PER_ELEMENT,a=i?i/s:1,l=o?o/s:0,c=r[t]||Math.ceil((e.length-l)/a),u=n&&new Set,d=Array(t),f=e;if(a>1||l>0){f=new e.constructor(c);for(let t=0;t<c;t++)f[t]=e[t*a+l]}for(let e=0;e<t;e++){let t=r[e],i=r[e+1]||c,o=f.subarray(t,i);d[e]=String.fromCodePoint.apply(null,o),u&&o.forEach(u.add,u)}if(u)for(let e of u)n.add(String.fromCodePoint(e));return{texts:d,characterCount:c}}({...ArrayBuffer.isView(o)?{value:o}:o,length:t.length,startIndices:n,characterSet:s});e=a,r=(e,{index:t})=>i[t]}else{let{iterable:i,objectInfo:o}=aR(t);for(let t of(n=[0],e=0,i)){o.index++;let i=Array.from(r(t,o)||"");s&&i.forEach(s.add,s),e+=i.length,n.push(e)}}this.setState({getText:r,startIndices:n,numInstances:e,characterSet:s||i})}transformParagraph(e,t){let{fontAtlasManager:i}=this.state,o=i.mapping,{baselineOffset:r}=i.atlas,{fontSize:n}=i.props,s=this.state.getText,{wordBreak:a,lineHeight:l,maxWidth:c}=this.props;return function(e,t,i,o,r,n){let s=Array.from(e),a=s.length,l=Array(a),c=Array(a),u=Array(a),d=("break-word"===o||"break-all"===o)&&isFinite(r)&&r>0,f=[0,0],p=[0,0],h=0,g=t+i/2,m=0,v=0;for(let e=0;e<=a;e++){let t=s[e];if(("\n"===t||e===a)&&(v=e),v>m){let e=d?function(e,t,i,o,r=0,n){void 0===n&&(n=e.length);let s=[];return"break-all"===t?uv(e,r,n,i,o,s):!function(e,t,i,o,r,n){let s=t,a=t,l=t,c=0;for(let u=t;u<i;u++)if(" "===e[u]?l=u+1:(" "===e[u+1]||u+1===i)&&(l=u+1),l>a){let t=um(e,a,l,r);c+t>o&&(s<a&&(n.push(a),s=a,c=0),t>o&&(t=uv(e,a,l,o,r,n),s=n[n.length-1])),a=l,c+=t}}(e,r,n,i,o,s),s}(s,o,r,n,m,v):ug;for(let t=0;t<=e.length;t++){let o=0===t?m:e[t-1],r=t<e.length?e[t]:v;!function(e,t,i,o,r,n){let s=0,a=0;for(let r=t;r<i;r++){let t=o[e[r]];t&&(a=Math.max(a,t.height))}for(let n=t;n<i;n++){let t=e[n],i=o[t];i?(r[n]=s+i.anchorX,s+=i.advance):(cU.f.warn(`Missing character: ${t} (${t.codePointAt(0)})`)(),r[n]=s,s+=32)}n[0]=s,n[1]=a}(s,o,r,n,l,p);for(let e=o;e<r;e++)c[e]=g,u[e]=p[0];h++,g+=i,f[0]=Math.max(f[0],p[0])}m=v}"\n"===t&&(l[m]=0,c[m]=0,u[m]=0,m++)}return f[1]=h*i,{x:l,y:c,rowWidth:u,size:f}}(s(e,t)||"",r,l*n,a,c*n,o)}renderLayers(){let{startIndices:e,numInstances:t,getText:i,fontAtlasManager:{atlas:o,mapping:r},styleVersion:n}=this.state,{data:s,_dataDiff:a,getPosition:l,getColor:c,getSize:u,getAngle:d,getPixelOffset:f,getBackgroundColor:p,getBorderColor:h,getBorderWidth:g,getContentBox:m,backgroundBorderRadius:v,backgroundPadding:_,background:y,billboard:x,fontSettings:b,outlineWidth:w,outlineColor:P,sizeScale:C,sizeUnits:S,sizeMinPixels:L,sizeMaxPixels:M,contentCutoffPixels:E,contentAlignHorizontal:A,contentAlignVertical:I,transitions:T,updateTriggers:R}=this.props,O=this.getSubLayerClass("characters",ud),k=this.getSubLayerClass("background",uA),{fontSize:z}=this.state.fontAtlasManager.props;return[y&&new k({getFillColor:p,getLineColor:h,getLineWidth:g,borderRadius:v,padding:_,getPosition:l,getSize:u,getAngle:d,getPixelOffset:f,getClipRect:m,billboard:x,sizeScale:C,sizeUnits:S,sizeMinPixels:L,sizeMaxPixels:M,fontSize:z,transitions:T&&{getPosition:T.getPosition,getAngle:T.getAngle,getSize:T.getSize,getFillColor:T.getBackgroundColor,getLineColor:T.getBorderColor,getLineWidth:T.getBorderWidth,getPixelOffset:T.getPixelOffset}},this.getSubLayerProps({id:"background",updateTriggers:{getPosition:R.getPosition,getAngle:R.getAngle,getSize:R.getSize,getFillColor:R.getBackgroundColor,getLineColor:R.getBorderColor,getLineWidth:R.getBorderWidth,getPixelOffset:R.getPixelOffset,getBoundingRect:{getText:R.getText,getTextAnchor:R.getTextAnchor,getAlignmentBaseline:R.getAlignmentBaseline,styleVersion:n}}}),{data:s.attributes&&s.attributes.background?{length:s.length,attributes:s.attributes.background}:s,_dataDiff:a,autoHighlight:!1,getBoundingRect:this.getBoundingRect}),new O({sdf:b.sdf,smoothing:Number.isFinite(b.smoothing)?b.smoothing:uy.smoothing,outlineWidth:w/(b.radius||uy.radius),outlineColor:P,iconAtlas:o,iconMapping:r,getPosition:l,getColor:c,getSize:u,getAngle:d,getPixelOffset:f,getContentBox:m,billboard:x,sizeScale:C,sizeUnits:S,sizeMinPixels:L,sizeMaxPixels:M,fontSize:z,contentCutoffPixels:E,contentAlignHorizontal:A,contentAlignVertical:I,transitions:T&&{getPosition:T.getPosition,getAngle:T.getAngle,getColor:T.getColor,getSize:T.getSize,getPixelOffset:T.getPixelOffset,getContentBox:T.getContentBox}},this.getSubLayerProps({id:"characters",updateTriggers:{all:R.getText,getPosition:R.getPosition,getAngle:R.getAngle,getColor:R.getColor,getSize:R.getSize,getPixelOffset:R.getPixelOffset,getContentBox:R.getContentBox,getIconOffsets:{getTextAnchor:R.getTextAnchor,getAlignmentBaseline:R.getAlignmentBaseline,styleVersion:n}}}),{data:s,_dataDiff:a,startIndices:e,numInstances:t,getIconOffsets:this.getIconOffsets,getIcon:i})]}static set fontAtlasCacheLimit(e){cU.f.assert(Number.isFinite(e)&&e>=3,"Invalid cache limit"),ux=new u_(e)}}uk.defaultProps=uO,uk.layerName="TextLayer";class uz{constructor(e){this.indexStarts=[0],this.vertexStarts=[0],this.vertexCount=0,this.instanceCount=0;let{attributes:t={}}=e;this.typedArrayManager=nb.f,this.attributes={},this._attributeDefs=t,this.opts=e,this.updateGeometry(e)}updateGeometry(e){Object.assign(this.opts,e);let{data:t,buffers:i={},getGeometry:o,geometryBuffer:r,positionFormat:n,dataChanged:s,normalize:a=!0}=this.opts;if(this.data=t,this.getGeometry=o,this.positionSize=r&&r.size||("XY"===n?2:3),this.buffers=i,this.normalize=a,r&&((0,ny.f)(t.startIndices),this.getGeometry=this.getGeometryFromBuffer(r),a||(i.vertexPositions=r)),this.geometryBuffer=i.vertexPositions,Array.isArray(s))for(let e of s)this._rebuildGeometry(e);else this._rebuildGeometry()}updatePartialGeometry({startRow:e,endRow:t}){this._rebuildGeometry({startRow:e,endRow:t})}getGeometryFromBuffer(e){let t=e.value||e;return ArrayBuffer.isView(t)?ak(t,{size:this.positionSize,offset:e.offset,stride:e.stride,startIndices:this.data.startIndices}):null}_allocate(e,t){let{attributes:i,buffers:o,_attributeDefs:r,typedArrayManager:n}=this;for(let s in r)if(s in o)n.release(i[s]),i[s]=null;else{let o=r[s];o.copy=t,i[s]=n.allocate(i[s],e,o)}}_forEachGeometry(e,t,i){let{data:o,getGeometry:r}=this,{iterable:n,objectInfo:s}=aR(o,t,i);for(let t of n)s.index++,e(r?r(t,s):null,s.index)}_rebuildGeometry(e){if(!this.data)return;let{indexStarts:t,vertexStarts:i,instanceCount:o}=this,{data:r,geometryBuffer:n}=this,{startRow:s=0,endRow:a=1/0}=e||{},l={};if(e||(t=[0],i=[0]),this.normalize||!n)this._forEachGeometry((e,t)=>{let o=e&&this.normalizeGeometry(e);l[t]=o,i[t+1]=i[t]+(o?this.getGeometrySize(o):0)},s,a),o=i[i.length-1];else if(o=(i=r.startIndices)[r.length]||0,ArrayBuffer.isView(n))o=o||n.length/this.positionSize;else if(n instanceof no.f){let e=4*this.positionSize;o=o||n.byteLength/e}else if(n.buffer){let e=n.stride||4*this.positionSize;o=o||n.buffer.byteLength/e}else if(n.value){let e=n.value,t=n.stride/e.BYTES_PER_ELEMENT||this.positionSize;o=o||e.length/t}this._allocate(o,!!e),this.indexStarts=t,this.vertexStarts=i,this.instanceCount=o;let c={};this._forEachGeometry((e,r)=>{let n=l[r]||e;c.vertexStart=i[r],c.indexStart=t[r],c.geometrySize=(r<i.length-1?i[r+1]:o)-i[r],c.geometryIndex=r,this.updateGeometryAttributes(n,c)},s,a),this.vertexCount=t[t.length-1]}}function uj(e,t,i,o,r=[]){let n,s;if(8&i)n=(o[3]-e[1])/(t[1]-e[1]),s=3;else if(4&i)n=(o[1]-e[1])/(t[1]-e[1]),s=1;else if(2&i)n=(o[2]-e[0])/(t[0]-e[0]),s=2;else{if(!(1&i))return null;n=(o[0]-e[0])/(t[0]-e[0]),s=0}for(let i=0;i<e.length;i++)r[i]=(1&s)===i?o[s]:n*(t[i]-e[i])+e[i];return r}function uB(e,t){let i=0;return e[0]<t[0]?i|=1:e[0]>t[2]&&(i|=2),e[1]<t[1]?i|=4:e[1]>t[3]&&(i|=8),i}function uD(e,t){let i=t.length,o=e.length;if(o>0){let r=!0;for(let n=0;n<i;n++)if(e[o-i+n]!==t[n]){r=!1;break}if(r)return!1}for(let r=0;r<i;r++)e[o+r]=t[r];return!0}function uF(e,t){let i=t.length;for(let o=0;o<i;o++)e[o]=t[o]}function uN(e,t,i,o,r=[]){let n=o+t*i;for(let t=0;t<i;t++)r[t]=e[n+t];return r}function uU(e,t){let i,o,{size:r=2,broken:n=!1,gridResolution:s=10,gridOffset:a=[0,0],startIndex:l=0,endIndex:c=e.length}=t||{},u=(c-l)/r,d=[],f=[d],p=uN(e,0,r,l),h=uW(p,s,a,[]),g=[];uD(d,p);for(let t=1;t<u;t++){for(o=uB(i=uN(e,t,r,l,i),h);o;){var m,v,_;uj(p,i,o,h,g);let e=uB(g,h);e&&(uj(p,g,e,h,g),o=e),uD(d,g),uF(p,g),m=h,v=s,8&(_=o)?(m[1]+=v,m[3]+=v):4&_?(m[1]-=v,m[3]-=v):2&_?(m[0]+=v,m[2]+=v):1&_&&(m[0]-=v,m[2]-=v),n&&d.length>r&&(d=[],f.push(d),uD(d,p)),o=uB(i,h)}uD(d,i),uF(p,i)}return n?f:f[0]}function uV(e,t=null,i){if(!e.length)return[];let{size:o=2,gridResolution:r=10,gridOffset:n=[0,0],edgeTypes:s=!1}=i||{},a=[],l=[{pos:e,types:s?Array(e.length/o).fill(1):null,holes:t||[]}],c=[[],[]],u=[];for(;l.length;){let{pos:e,types:t,holes:i}=l.shift();(function(e,t,i,o){let r=1/0,n=-1/0,s=1/0,a=-1/0;for(let o=0;o<i;o+=t){let t=e[o],i=e[o+1];r=t<r?t:r,n=t>n?t:n,s=i<s?i:s,a=i>a?i:a}o[0][0]=r,o[0][1]=s,o[1][0]=n,o[1][1]=a})(e,o,i[0]||e.length,c),u=uW(c[0],r,n,u);let d=uB(c[1],u);if(d){let r=uG(e,t,o,0,i[0]||e.length,u,d),n={pos:r[0].pos,types:r[0].types,holes:[]},a={pos:r[1].pos,types:r[1].types,holes:[]};l.push(n,a);for(let l=0;l<i.length;l++)(r=uG(e,t,o,i[l],i[l+1]||e.length,u,d))[0]&&(n.holes.push(n.pos.length),n.pos=u$(n.pos,r[0].pos),s&&(n.types=u$(n.types,r[0].types))),r[1]&&(a.holes.push(a.pos.length),a.pos=u$(a.pos,r[1].pos),s&&(a.types=u$(a.types,r[1].types)))}else{let o={positions:e};s&&(o.edgeTypes=t),i.length&&(o.holeIndices=i),a.push(o)}}return a}function uG(e,t,i,o,r,n,s){let a,l,c,u=(r-o)/i,d=[],f=[],p=[],h=[],g=[],m=uN(e,u-1,i,o),v=Math.sign(8&s?m[1]-n[3]:m[0]-n[2]),_=t&&t[u-1],y=0,x=0;for(let r=0;r<u;r++)a=uN(e,r,i,o,a),l=Math.sign(8&s?a[1]-n[3]:a[0]-n[2]),c=t&&t[o/i+r],l&&v&&v!==l&&(uj(m,a,s,n,g),uD(d,g)&&p.push(_),uD(f,g)&&h.push(_)),l<=0?(uD(d,a)&&p.push(c),y-=l):p.length&&(p[p.length-1]=0),l>=0?(uD(f,a)&&h.push(c),x+=l):h.length&&(h[h.length-1]=0),uF(m,a),v=l,_=c;return[y?{pos:d,types:t&&p}:null,x?{pos:f,types:t&&h}:null]}function uW(e,t,i,o){let r=Math.floor((e[0]-i[0])/t)*t+i[0],n=Math.floor((e[1]-i[1])/t)*t+i[1];return o[0]=r,o[1]=n,o[2]=r+t,o[3]=n+t,o}function u$(e,t){for(let i=0;i<t.length;i++)e.push(t[i]);return e}function uH(e,t,i,o){let r,n=e[0];for(let s=i;s<o;s+=t){let t=(r=e[s])-n;(t>180||t<-180)&&(r-=360*Math.round(t/360)),e[s]=n=r}}function uZ(e,t){let i,o=e.length/t;for(let r=0;r<o&&((i=e[r*t])+180)%360==0;r++);let r=-(360*Math.round(i/360));if(0!==r)for(let i=0;i<o;i++)e[i*t]+=r}class uq extends uz{constructor(e){super({...e,attributes:{positions:{size:3,padding:18,initialize:!0,type:e.fp64?Float64Array:Float32Array},segmentTypes:{size:1,type:e.isWebGPU?Float32Array:Uint8ClampedArray}}})}get(e){return this.attributes[e]}getPathSegmentIndices(e){let t=this.attributes.segmentTypes,i=this.vertexStarts[e],o=Math.min(this.vertexStarts[e+1]??this.instanceCount,this.instanceCount),r=[];for(let e=i;e<o-1;e++)(4&t[e])==0&&r.push(e);return r.length&&(4&t[i])!=0&&r.unshift(r.pop()),r}getGeometryFromBuffer(e){return this.normalize||this.opts.isWebGPU?super.getGeometryFromBuffer(e):null}normalizeGeometry(e){return this.normalize?function(e,t,i,o){let r;if(Array.isArray(e[0])){r=Array(e.length*t);for(let i=0;i<e.length;i++)for(let o=0;o<t;o++)r[i*t+o]=e[i][o]||0}else r=e;return i?uU(r,{size:t,gridResolution:i}):o?function(e,t){let{size:i=2,startIndex:o=0,endIndex:r=e.length,normalize:n=!0}=t||{},s=e.slice(o,r);uH(s,i,0,r-o);let a=uU(s,{size:i,broken:!0,gridResolution:360,gridOffset:[-180,-180]});if(n)for(let e of a)uZ(e,i);return a}(r,{size:t}):r}(e,this.positionSize,this.opts.resolution,this.opts.wrapLongitude):e}getGeometrySize(e){if(uY(e)){let t=0;for(let i of e)t+=this.getGeometrySize(i);return t}let t=this.getPathLength(e);return t<2?0:this.isClosed(e)?t<3?0:t+2:t}updateGeometryAttributes(e,t){if(0!==t.geometrySize)if(e&&uY(e))for(let i of e){let e=this.getGeometrySize(i);t.geometrySize=e,this.updateGeometryAttributes(i,t),t.vertexStart+=e}else this._updateSegmentTypes(e,t),this._updatePositions(e,t)}_updateSegmentTypes(e,t){let i=this.attributes.segmentTypes,o=!!e&&this.isClosed(e),{vertexStart:r,geometrySize:n}=t;i.fill(0,r,r+n),o?(i[r]=4,i[r+n-2]=4):(i[r]+=1,i[r+n-2]+=2),i[r+n-1]=4}_updatePositions(e,t){let{positions:i}=this.attributes;if(!i||!e)return;let{vertexStart:o,geometrySize:r}=t,n=[,,,];for(let t=o,s=0;s<r;t++,s++)this.getPointOnPath(e,s,n),i[3*t]=n[0],i[3*t+1]=n[1],i[3*t+2]=n[2]}getPathLength(e){return e.length/this.positionSize}getPointOnPath(e,t,i=[]){let{positionSize:o}=this;t*o>=e.length&&(t+=1-e.length/o);let r=t*o;return i[0]=e[r],i[1]=e[r+1],i[2]=3===o&&e[r+2]||0,i}isClosed(e){if(!this.normalize)return!!this.opts.loop;let{positionSize:t}=this,i=e.length-t;return e[0]===e[i]&&e[1]===e[i+1]&&(2===t||e[2]===e[i+2])}}function uY(e){return Array.isArray(e[0])}let uK=`\
layout(std140) uniform pathUniforms {
  float widthScale;
  float widthMinPixels;
  float widthMaxPixels;
  float jointType;
  float capType;
  float miterLimit;
  bool billboard;
  highp int widthUnits;
} path;
`,uJ={name:"path",source:`\
struct PathUniforms {
  widthScale: f32,
  widthMinPixels: f32,
  widthMaxPixels: f32,
  jointType: f32,
  capType: f32,
  miterLimit: f32,
  billboard: f32,
  widthUnits: i32,
};

@group(0) @binding(auto)
var<uniform> path: PathUniforms;
`,vs:uK,fs:uK,uniformTypes:{widthScale:"f32",widthMinPixels:"f32",widthMaxPixels:"f32",jointType:"f32",capType:"f32",miterLimit:"f32",billboard:"f32",widthUnits:"i32"}},uX=`\
const EPSILON: f32 = 0.001;
const ZERO_OFFSET: vec3<f32> = vec3<f32>(0.0, 0.0, 0.0);

struct JoinResult {
  offset: vec3<f32>,
  cornerOffset: vec2<f32>,
  miterLength: f32,
  pathPosition: vec2<f32>,
  pathLength: f32,
  jointType: f32,
};

struct Attributes {
  @location(0) positions: vec2<f32>,
  @location(1) instanceTypes: f32,
  @location(2) instanceLeftPositions: vec3<f32>,
  @location(3) instanceStartPositions: vec3<f32>,
  @location(4) instanceEndPositions: vec3<f32>,
  @location(5) instanceRightPositions: vec3<f32>,
  @location(6) instanceLeftPositions64Low: vec3<f32>,
  @location(7) instanceStartPositions64Low: vec3<f32>,
  @location(8) instanceEndPositions64Low: vec3<f32>,
  @location(9) instanceRightPositions64Low: vec3<f32>,
  @location(10) instanceStrokeWidths: f32,
  @location(11) instanceColors: vec4<f32>,
  @location(12) rowIndexes: u32,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vColor: vec4<f32>,
  @location(1) vCornerOffset: vec2<f32>,
  @location(2) vMiterLength: f32,
  @location(3) vPathPosition: vec2<f32>,
  @location(4) vPathLength: f32,
  @location(5) vJointType: f32,
  // Location 6 is reserved for TripsLayer's injected vTime varying.
  @location(7) clipCoordinates: vec2<f32>,
#ifdef DASH_ENABLED
  @location(8) vPathBounds: vec2<f32>,
#endif
};

fn flipIfTrue(flag: bool) -> f32 {
  return select(1.0, -1.0, flag);
}

fn clipLine(position: vec4<f32>, refPosition: vec4<f32>) -> vec4<f32> {
  if (position.w < EPSILON) {
    let r = (EPSILON - refPosition.w) / (position.w - refPosition.w);
    return refPosition + (position - refPosition) * r;
  }
  return position;
}

#ifdef DASH_ENABLED
// Return the visible interval of the original segment before clipLine moves either endpoint.
fn getClippedPathRange(startW: f32, endW: f32) -> vec2<f32> {
  let startClipped = startW < EPSILON;
  let endClipped = endW < EPSILON;
  if (startClipped && endClipped) {
    return vec2<f32>(0.0, 0.0);
  }
  if (startClipped || endClipped) {
    let intersection = clamp((EPSILON - startW) / (endW - startW), 0.0, 1.0);
    if (startClipped) {
      return vec2<f32>(intersection, 1.0);
    }
    return vec2<f32>(0.0, intersection);
  }
  return vec2<f32>(0.0, 1.0);
}
#endif

fn getLineJoinOffset(
  prevPoint: vec3<f32>,
  currPoint: vec3<f32>,
  nextPoint: vec3<f32>,
  width: vec2<f32>,
#ifdef DASH_ENABLED
  sourcePathLength: f32,
  sourcePathRange: vec2<f32>,
#endif
#ifdef ANTIALIASING
  coverageScale: f32,
#endif
  positions: vec2<f32>,
  instanceTypes: f32
) -> JoinResult {
  let isEnd = positions.x > 0.0;
  let sideOfPath = positions.y;
  let isJoint = select(0.0, 1.0, sideOfPath == 0.0);

  var deltaA3 = currPoint - prevPoint;
  var deltaB3 = nextPoint - currPoint;

  let rotationResult = project_needs_rotation(currPoint);
  if (path.billboard == 0.0 && rotationResult.needsRotation) {
    deltaA3 = rotationResult.transform * deltaA3;
    deltaB3 = rotationResult.transform * deltaB3;
  }

  let deltaA = deltaA3.xy / width;
  let deltaB = deltaB3.xy / width;

  let lenA = length(deltaA);
  let lenB = length(deltaB);

  let dirA = select(vec2<f32>(0.0, 0.0), normalize(deltaA), lenA > 0.0);
  let dirB = select(vec2<f32>(0.0, 0.0), normalize(deltaB), lenB > 0.0);

  let perpA = vec2<f32>(-dirA.y, dirA.x);
  let perpB = vec2<f32>(-dirB.y, dirB.x);

  var tangent = dirA + dirB;
  tangent = select(perpA, normalize(tangent), length(tangent) > 0.0);
  let miterVec = vec2<f32>(-tangent.y, tangent.x);
  let dir = select(dirB, dirA, isEnd);
  let perp = select(perpB, perpA, isEnd);
#ifdef DASH_ENABLED
  let segmentLength2D = select(lenB, lenA, isEnd);

  // Extrusion happens in the XY plane, so segmentLength2D is a 2D length and pathPosition.y
  // below measures 2D distance along the segment. For a path that also moves in Z the true
  // arc length is longer by this ratio. Scaling pathLength and pathPosition.y by it makes
  // the coordinate measure real 3D distance while leaving the joint tests unchanged, since
  // they compare the two against each other and both are scaled alike. Billboard mode
  // extrudes in clip space, where the perspective divide has already reduced the segment to
  // its screen projection, so its complete common-space length is supplied by the caller.
  // Mirrors path-layer-vertex.glsl.ts.
  let currDelta3 = select(deltaB3, deltaA3, isEnd);
  let currLength2D = length(currDelta3.xy);
  // Do not clamp a valid denominator to EPSILON: high-zoom Web Mercator deltas are often
  // smaller than that in common space, and changing their scale corrupts even flat paths.
  let safeLength2D = select(1.0, currLength2D, currLength2D > 0.0);
  var arcLengthRatio = 1.0;
  var pathPositionOffset = 0.0;
  var pathLength = segmentLength2D;
  if (path.billboard != 0.0) {
    // clipLine may shorten the visible screen-space segment. Preserve the corresponding interval
    // of the complete common-space arclength instead of compressing the full dash period into the
    // visible span. Keep pathLength complete so justification is stable as the camera clips it.
    let visiblePathLength = sourcePathLength * (sourcePathRange.y - sourcePathRange.x);
    arcLengthRatio = 0.0;
    if (segmentLength2D > 0.0) {
      arcLengthRatio = visiblePathLength / segmentLength2D;
    }
    pathPositionOffset = sourcePathLength * sourcePathRange.x;
    pathLength = sourcePathLength;
  } else if (currLength2D > 0.0) {
    arcLengthRatio = length(currDelta3) / safeLength2D;
    pathLength = segmentLength2D * arcLengthRatio;
  }
#else
  let pathLength = select(lenB, lenA, isEnd);
#endif

  let sinHalfA = abs(dot(miterVec, perp));
  let cosHalfA = abs(dot(dirA, miterVec));
  let turnDirection = flipIfTrue(dirA.x * dirB.y >= dirA.y * dirB.x);
  let cornerPosition = sideOfPath * turnDirection;

  var miterSize = 1.0 / max(sinHalfA, EPSILON);
  miterSize = mix(
    min(miterSize, max(lenA, lenB) / max(cosHalfA, EPSILON)),
    miterSize,
    step(0.0, cornerPosition)
  );

  var offsetVec =
    mix(miterVec * miterSize, perp, step(0.5, cornerPosition)) *
    (sideOfPath + isJoint * turnDirection);

  let isStartCap = lenA == 0.0 || (!isEnd && (instanceTypes == 1.0 || instanceTypes == 3.0));
  let isEndCap = lenB == 0.0 || (isEnd && (instanceTypes == 2.0 || instanceTypes == 3.0));
  let isCap = isStartCap || isEndCap;

  var jointType = path.jointType;
  if (isCap) {
    offsetVec = mix(
      perp * sideOfPath,
      dir * path.capType * 4.0 * flipIfTrue(isStartCap),
      isJoint
    );
    jointType = path.capType;
  }

#ifdef ANTIALIASING
  let coverageOffsetVec = offsetVec * coverageScale;
  var miterLength = dot(coverageOffsetVec, miterVec * turnDirection);
#else
  var miterLength = dot(offsetVec, miterVec * turnDirection);
#endif
  miterLength = select(miterLength, isJoint, isCap);

#ifdef ANTIALIASING
  let offsetFromStartOfPath = coverageOffsetVec + deltaA * select(0.0, 1.0, isEnd);
#else
  let offsetFromStartOfPath = offsetVec + deltaA * select(0.0, 1.0, isEnd);
#endif
  let pathPosition = vec2<f32>(
    dot(offsetFromStartOfPath, perp),
#ifdef DASH_ENABLED
    pathPositionOffset + dot(offsetFromStartOfPath, dir) * arcLengthRatio
#else
    dot(offsetFromStartOfPath, dir)
#endif
  );
  let isValid = step(f32(instanceTypes), 3.5);
#ifdef ANTIALIASING
  var offset = vec3<f32>(coverageOffsetVec * width * isValid, 0.0);
#else
  var offset = vec3<f32>(offsetVec * width * isValid, 0.0);
#endif

  if (path.billboard == 0.0 && rotationResult.needsRotation) {
    offset = rotationResult.transform * offset;
  }

#ifdef ANTIALIASING
  return JoinResult(
    offset, coverageOffsetVec, miterLength, pathPosition, pathLength, jointType
  );
#else
  return JoinResult(offset, offsetVec, miterLength, pathPosition, pathLength, jointType);
#endif
}

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var varyings: Varyings;

  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);

  let isEnd = attributes.positions.x;

  let prevPosition = mix(attributes.instanceLeftPositions, attributes.instanceStartPositions, isEnd);
  let prevPosition64Low = mix(
    attributes.instanceLeftPositions64Low,
    attributes.instanceStartPositions64Low,
    isEnd
  );
  let currPosition = mix(attributes.instanceStartPositions, attributes.instanceEndPositions, isEnd);
  let currPosition64Low = mix(
    attributes.instanceStartPositions64Low,
    attributes.instanceEndPositions64Low,
    isEnd
  );
  let nextPosition = mix(attributes.instanceEndPositions, attributes.instanceRightPositions, isEnd);
  let nextPosition64Low = mix(
    attributes.instanceEndPositions64Low,
    attributes.instanceRightPositions64Low,
    isEnd
  );

  geometry.worldPosition = currPosition;

  let widthPixels =
    clamp(
      project_unit_size_to_pixel(attributes.instanceStrokeWidths * path.widthScale, path.widthUnits),
      path.widthMinPixels,
      path.widthMaxPixels
    ) / 2.0;

  if (path.billboard != 0.0) {
#ifdef DASH_ENABLED
    let prevProjection = project_position_to_clipspace_and_commonspace(
      prevPosition, prevPosition64Low, ZERO_OFFSET
    );
    let nextProjection = project_position_to_clipspace_and_commonspace(
      nextPosition, nextPosition64Low, ZERO_OFFSET
    );
    let prevPositionCommon = prevProjection.commonPosition.xyz;
    let nextPositionCommon = nextProjection.commonPosition.xyz;
    var prevPositionScreen = prevProjection.clipPosition;
    var nextPositionScreen = nextProjection.clipPosition;
#else
    var prevPositionScreen = project_position_to_clipspace(
      prevPosition, prevPosition64Low, ZERO_OFFSET
    );
    var nextPositionScreen = project_position_to_clipspace(
      nextPosition, nextPosition64Low, ZERO_OFFSET
    );
#endif
    let currProjection = project_position_to_clipspace_and_commonspace(
      currPosition, currPosition64Low, ZERO_OFFSET
    );
    geometry.position = currProjection.commonPosition;
    var currPositionScreen = currProjection.clipPosition;
#ifdef DASH_ENABLED
    let currPositionCommon = currProjection.commonPosition.xyz;
    let sourcePathStartScreen = mix(currPositionScreen, prevPositionScreen, isEnd);
    let sourcePathEndScreen = mix(nextPositionScreen, currPositionScreen, isEnd);
    let billboardPathRange = getClippedPathRange(
      sourcePathStartScreen.w, sourcePathEndScreen.w
    );
#endif

    prevPositionScreen = clipLine(prevPositionScreen, currPositionScreen);
    nextPositionScreen = clipLine(nextPositionScreen, currPositionScreen);
    currPositionScreen = clipLine(currPositionScreen, mix(nextPositionScreen, prevPositionScreen, isEnd));

#ifdef ANTIALIASING
    let coverageScale = select(
      1.0,
      (widthPixels + 0.5 / project.devicePixelRatio) / max(widthPixels, 1e-6),
      widthPixels > 0.0
    );
#endif
#ifdef DASH_ENABLED
    let currentDeltaCommon = select(
      nextPositionCommon - currPositionCommon,
      currPositionCommon - prevPositionCommon,
      isEnd > 0.0
    );
    let billboardPathLength = select(
      0.0,
      length(currentDeltaCommon) * project.scale / (widthPixels * project.focalDistance),
      widthPixels > 0.0
    );
#endif
    let join = getLineJoinOffset(
      prevPositionScreen.xyz / prevPositionScreen.w,
      currPositionScreen.xyz / currPositionScreen.w,
      nextPositionScreen.xyz / nextPositionScreen.w,
      project_pixel_size_to_clipspace(vec2<f32>(widthPixels, widthPixels)),
#ifdef DASH_ENABLED
      billboardPathLength,
      billboardPathRange,
#endif
#ifdef ANTIALIASING
      coverageScale,
#endif
      attributes.positions,
      attributes.instanceTypes
    );
#ifdef DASH_ENABLED
    // Phase and justification use the complete source segment, while cap and joint coverage
    // must still recognize the endpoints moved by clipLine.
    varyings.vPathBounds = billboardPathLength * billboardPathRange;
#endif

    geometry.uv = join.pathPosition;
    varyings.position = vec4<f32>(
      currPositionScreen.xyz + join.offset * currPositionScreen.w,
      currPositionScreen.w
    );
    varyings.vCornerOffset = join.cornerOffset;
    varyings.vMiterLength = join.miterLength;
    varyings.vPathPosition = join.pathPosition;
    varyings.vPathLength = join.pathLength;
    varyings.vJointType = join.jointType;
  } else {
    let prevPositionCommon = project_position_vec3_f64(prevPosition, prevPosition64Low);
    let currPositionCommon = project_position_vec3_f64(currPosition, currPosition64Low);
    let nextPositionCommon = project_position_vec3_f64(nextPosition, nextPosition64Low);

    let width = vec2<f32>(
      project_pixel_size_float(widthPixels),
      project_pixel_size_float(widthPixels)
    );
#ifdef ANTIALIASING
    let coverageScale = select(
      1.0,
      (widthPixels + 0.5 / project.devicePixelRatio) / max(widthPixels, 1e-6),
      widthPixels > 0.0
    );
#endif
    let join = getLineJoinOffset(
      prevPositionCommon,
      currPositionCommon,
      nextPositionCommon,
      width,
#ifdef DASH_ENABLED
      1.0,
      vec2<f32>(0.0, 1.0),
#endif
#ifdef ANTIALIASING
      coverageScale,
#endif
      attributes.positions,
      attributes.instanceTypes
    );
#ifdef DASH_ENABLED
    varyings.vPathBounds = vec2<f32>(0.0, join.pathLength);
#endif

    geometry.position = vec4<f32>(currPositionCommon + join.offset, 1.0);
    geometry.uv = join.pathPosition;
    varyings.position = project_common_position_to_clipspace(geometry.position);
    varyings.vCornerOffset = join.cornerOffset;
    varyings.vMiterLength = join.miterLength;
    varyings.vPathPosition = join.pathPosition;
    varyings.vPathLength = join.pathLength;
    varyings.vJointType = join.jointType;
  }

  varyings.clipCoordinates = geometry.position.xy;
  clip_filterPosition(&varyings.position, geometry.worldPosition.xy);

  varyings.vColor = vec4<f32>(
    attributes.instanceColors.rgb,
    attributes.instanceColors.a * layer.opacity
  );
  return varyings;
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = varyings.vPathPosition;

#ifdef ANTIALIASING
  // Coordinates of the outer silhouette, in units of half-width: rounded joints and caps are
  // bounded by the corner offset, everywhere else by the edge of the stroke. Dividing by the
  // screen-space derivative converts the distance to the boundary into device pixels, which stays
  // correct under perspective foreshortening and under extensions that rescale the stroke.
#ifdef DASH_ENABLED
  let isCorner =
    varyings.vPathPosition.y < varyings.vPathBounds.x ||
    varyings.vPathPosition.y > varyings.vPathBounds.y;
#else
  let isCorner = varyings.vPathPosition.y < 0.0 || varyings.vPathPosition.y > varyings.vPathLength;
#endif
  let isRound = varyings.vJointType > 0.5;

  // Distance to the silhouette in device pixels, from the derivative of the coordinate that
  // bounds it. Computed before the discards below: derivatives need uniform control flow and are
  // undefined after a discard in the quad. See dev-docs/RFCs/v9.4/analytic-antialiasing-rfc.md
  let bodyCoord = abs(varyings.vPathPosition.x);
  let cornerCoord = length(varyings.vCornerOffset);
  // Both evaluated so each derivative stays on one field across the corner/body boundary
  let bodyPixels = (1.0 - bodyCoord) / max(fwidth(bodyCoord), 1e-6);
  let cornerPixels = (1.0 - cornerCoord) / max(fwidth(cornerCoord), 1e-6);
#ifdef PATH_STYLE_OFFSET
  // Rounded corners still intersect the stroke-width envelope. Extensions may remap
  // vPathPosition.x independently of vCornerOffset, as PathStyleExtension does for offsets.
  let edgePixels = select(bodyPixels, min(cornerPixels, bodyPixels), isRound && isCorner);
#else
  let edgePixels = select(bodyPixels, cornerPixels, isRound && isCorner);
#endif

  // Fragments outside the coverage ramp must not write depth or picking colors.
  if (edgePixels <= -SMOOTH_EDGE_RADIUS) {
    discard;
  }

  if (isCorner) {
    if (!isRound && varyings.vMiterLength > path.miterLimit + 1.0) {
      discard;
    }
  }

  var color = varyings.vColor;

  // Feather one device pixel across the width only, before premultiplication. edgePixels is a
  // signed device-pixel distance and SMOOTH_EDGE_RADIUS is 0.5, so this ramps across one pixel.
  color.a *= smoothedge(0.0, edgePixels);
#else
#ifdef DASH_ENABLED
  if (
    varyings.vPathPosition.y < varyings.vPathBounds.x ||
    varyings.vPathPosition.y > varyings.vPathBounds.y
  ) {
#else
  if (
    varyings.vPathPosition.y < 0.0 ||
    varyings.vPathPosition.y > varyings.vPathLength
  ) {
#endif
    if (varyings.vJointType > 0.5 && length(varyings.vCornerOffset) > 1.0) {
      discard;
    }
    if (
      varyings.vJointType < 0.5 &&
      varyings.vMiterLength > path.miterLimit + 1.0
    ) {
      discard;
    }
  }
#endif

  // Fragment-layer injections that discard pixels must run after analytic coverage derivatives.
  // See TripsLayer, which rejects fragments outside of the active time window at this anchor.
  // DECKGL_FILTER_COLOR
  clip_filterColor(varyings.clipCoordinates);
#ifdef ANTIALIASING
  return deckgl_premultiplied_alpha(color);
#else
  return deckgl_premultiplied_alpha(varyings.vColor);
#endif
}
`,uQ=`\
#version 300 es
#define SHADER_NAME path-layer-vertex-shader
in vec2 positions;
in float instanceTypes;
in vec3 instanceStartPositions;
in vec3 instanceEndPositions;
in vec3 instanceLeftPositions;
in vec3 instanceRightPositions;
in vec3 instanceLeftPositions64Low;
in vec3 instanceStartPositions64Low;
in vec3 instanceEndPositions64Low;
in vec3 instanceRightPositions64Low;
in float instanceStrokeWidths;
in vec4 instanceColors;
in float rowIndexes;
uniform float opacity;
out vec4 vColor;
out vec2 vCornerOffset;
out float vMiterLength;
out vec2 vPathPosition;
out float vPathLength;
out float vJointType;
#ifdef DASH_ENABLED
out vec2 vPathBounds;
#endif
const float EPSILON = 0.001;
const vec3 ZERO_OFFSET = vec3(0.0);
float flipIfTrue(bool flag) {
return -(float(flag) * 2. - 1.);
}
vec3 getLineJoinOffset(
vec3 prevPoint, vec3 currPoint, vec3 nextPoint,
vec2 width
#ifdef DASH_ENABLED
, float sourcePathLength, vec2 sourcePathRange
#endif
#ifdef ANTIALIASING
, float coverageScale
#endif
) {
bool isEnd = positions.x > 0.0;
float sideOfPath = positions.y;
float isJoint = float(sideOfPath == 0.0);
vec3 deltaA3 = (currPoint - prevPoint);
vec3 deltaB3 = (nextPoint - currPoint);
mat3 rotationMatrix;
bool needsRotation = !path.billboard && project_needs_rotation(currPoint, rotationMatrix);
if (needsRotation) {
deltaA3 = deltaA3 * rotationMatrix;
deltaB3 = deltaB3 * rotationMatrix;
}
vec2 deltaA = deltaA3.xy / width;
vec2 deltaB = deltaB3.xy / width;
float lenA = length(deltaA);
float lenB = length(deltaB);
vec2 dirA = lenA > 0. ? normalize(deltaA) : vec2(0.0, 0.0);
vec2 dirB = lenB > 0. ? normalize(deltaB) : vec2(0.0, 0.0);
vec2 perpA = vec2(-dirA.y, dirA.x);
vec2 perpB = vec2(-dirB.y, dirB.x);
vec2 tangent = dirA + dirB;
tangent = length(tangent) > 0. ? normalize(tangent) : perpA;
vec2 miterVec = vec2(-tangent.y, tangent.x);
vec2 dir = isEnd ? dirA : dirB;
vec2 perp = isEnd ? perpA : perpB;
float L = isEnd ? lenA : lenB;
#ifdef DASH_ENABLED
vec3 currDelta3 = isEnd ? deltaA3 : deltaB3;
float currLength2D = length(currDelta3.xy);
float arcLengthRatio = 1.0;
float pathPositionOffset = 0.0;
float pathLength = L;
if (path.billboard) {
float visiblePathLength = sourcePathLength * (sourcePathRange.y - sourcePathRange.x);
arcLengthRatio = L > 0.0 ? visiblePathLength / L : 0.0;
pathPositionOffset = sourcePathLength * sourcePathRange.x;
pathLength = sourcePathLength;
} else if (currLength2D > 0.0) {
arcLengthRatio = length(currDelta3) / currLength2D;
pathLength = L * arcLengthRatio;
}
#endif
float sinHalfA = abs(dot(miterVec, perp));
float cosHalfA = abs(dot(dirA, miterVec));
float turnDirection = flipIfTrue(dirA.x * dirB.y >= dirA.y * dirB.x);
float cornerPosition = sideOfPath * turnDirection;
float miterSize = 1.0 / max(sinHalfA, EPSILON);
miterSize = mix(
min(miterSize, max(lenA, lenB) / max(cosHalfA, EPSILON)),
miterSize,
step(0.0, cornerPosition)
);
vec2 offsetVec = mix(miterVec * miterSize, perp, step(0.5, cornerPosition))
* (sideOfPath + isJoint * turnDirection);
bool isStartCap = lenA == 0.0 || (!isEnd && (instanceTypes == 1.0 || instanceTypes == 3.0));
bool isEndCap = lenB == 0.0 || (isEnd && (instanceTypes == 2.0 || instanceTypes == 3.0));
bool isCap = isStartCap || isEndCap;
if (isCap) {
offsetVec = mix(perp * sideOfPath, dir * path.capType * 4.0 * flipIfTrue(isStartCap), isJoint);
vJointType = path.capType;
} else {
vJointType = path.jointType;
}
#ifdef ANTIALIASING
vec2 coverageOffsetVec = offsetVec * coverageScale;
#ifdef DASH_ENABLED
vPathLength = pathLength;
#else
vPathLength = L;
#endif
vCornerOffset = coverageOffsetVec;
vMiterLength = dot(vCornerOffset, miterVec * turnDirection);
vMiterLength = isCap ? isJoint : vMiterLength;
vec2 offsetFromStartOfPath = coverageOffsetVec + deltaA * float(isEnd);
vPathPosition = vec2(
dot(offsetFromStartOfPath, perp),
#ifdef DASH_ENABLED
pathPositionOffset + dot(offsetFromStartOfPath, dir) * arcLengthRatio
#else
dot(offsetFromStartOfPath, dir)
#endif
);
geometry.uv = vPathPosition;
float isValid = step(instanceTypes, 3.5);
vec3 offset = vec3(coverageOffsetVec * width * isValid, 0.0);
#else
#ifdef DASH_ENABLED
vPathLength = pathLength;
#else
vPathLength = L;
#endif
vCornerOffset = offsetVec;
vMiterLength = dot(vCornerOffset, miterVec * turnDirection);
vMiterLength = isCap ? isJoint : vMiterLength;
vec2 offsetFromStartOfPath = vCornerOffset + deltaA * float(isEnd);
vPathPosition = vec2(
dot(offsetFromStartOfPath, perp),
#ifdef DASH_ENABLED
pathPositionOffset + dot(offsetFromStartOfPath, dir) * arcLengthRatio
#else
dot(offsetFromStartOfPath, dir)
#endif
);
geometry.uv = vPathPosition;
float isValid = step(instanceTypes, 3.5);
vec3 offset = vec3(offsetVec * width * isValid, 0.0);
#endif
if (needsRotation) {
offset = rotationMatrix * offset;
}
return offset;
}
void clipLine(inout vec4 position, vec4 refPosition) {
if (position.w < EPSILON) {
float r = (EPSILON - refPosition.w) / (position.w - refPosition.w);
position = refPosition + (position - refPosition) * r;
}
}
#ifdef DASH_ENABLED
vec2 getClippedPathRange(float startW, float endW) {
bool startClipped = startW < EPSILON;
bool endClipped = endW < EPSILON;
if (startClipped && endClipped) {
return vec2(0.0);
}
if (startClipped || endClipped) {
float intersection = clamp((EPSILON - startW) / (endW - startW), 0.0, 1.0);
return startClipped ? vec2(intersection, 1.0) : vec2(0.0, intersection);
}
return vec2(0.0, 1.0);
}
#endif
void main() {
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
vColor = vec4(instanceColors.rgb, instanceColors.a * layer.opacity);
float isEnd = positions.x;
vec3 prevPosition = mix(instanceLeftPositions, instanceStartPositions, isEnd);
vec3 prevPosition64Low = mix(instanceLeftPositions64Low, instanceStartPositions64Low, isEnd);
vec3 currPosition = mix(instanceStartPositions, instanceEndPositions, isEnd);
vec3 currPosition64Low = mix(instanceStartPositions64Low, instanceEndPositions64Low, isEnd);
vec3 nextPosition = mix(instanceEndPositions, instanceRightPositions, isEnd);
vec3 nextPosition64Low = mix(instanceEndPositions64Low, instanceRightPositions64Low, isEnd);
geometry.worldPosition = currPosition;
vec2 widthPixels = vec2(clamp(
project_size_to_pixel(instanceStrokeWidths * path.widthScale, path.widthUnits),
path.widthMinPixels, path.widthMaxPixels) / 2.0);
vec3 width;
if (path.billboard) {
#ifdef DASH_ENABLED
vec4 prevPositionCommon;
vec4 nextPositionCommon;
vec4 prevPositionScreen = project_position_to_clipspace(
prevPosition, prevPosition64Low, ZERO_OFFSET, prevPositionCommon
);
#else
vec4 prevPositionScreen = project_position_to_clipspace(
prevPosition, prevPosition64Low, ZERO_OFFSET
);
#endif
vec4 currPositionScreen = project_position_to_clipspace(currPosition, currPosition64Low, ZERO_OFFSET, geometry.position);
#ifdef DASH_ENABLED
vec4 nextPositionScreen = project_position_to_clipspace(
nextPosition, nextPosition64Low, ZERO_OFFSET, nextPositionCommon
);
#else
vec4 nextPositionScreen = project_position_to_clipspace(
nextPosition, nextPosition64Low, ZERO_OFFSET
);
#endif
#ifdef DASH_ENABLED
vec4 sourcePathStartScreen = mix(currPositionScreen, prevPositionScreen, isEnd);
vec4 sourcePathEndScreen = mix(nextPositionScreen, currPositionScreen, isEnd);
vec2 billboardPathRange = getClippedPathRange(
sourcePathStartScreen.w, sourcePathEndScreen.w
);
#endif
clipLine(prevPositionScreen, currPositionScreen);
clipLine(nextPositionScreen, currPositionScreen);
clipLine(currPositionScreen, mix(nextPositionScreen, prevPositionScreen, isEnd));
width = vec3(widthPixels, 0.0);
DECKGL_FILTER_SIZE(width, geometry);
#ifdef ANTIALIASING
vec2 coveragePadding = vec2(0.5 / project.devicePixelRatio);
float coverageScale = length(width.xy) > 0.0
? length(width.xy + coveragePadding) / length(width.xy)
: 1.0;
#endif
#ifdef DASH_ENABLED
vec3 currentDeltaCommon = isEnd > 0.0
? geometry.position.xyz - prevPositionCommon.xyz
: nextPositionCommon.xyz - geometry.position.xyz;
float billboardPathLength = width.x > 0.0
? length(currentDeltaCommon) * project.scale / (width.x * project.focalDistance)
: 0.0;
#endif
vec3 offset = getLineJoinOffset(
prevPositionScreen.xyz / prevPositionScreen.w,
currPositionScreen.xyz / currPositionScreen.w,
nextPositionScreen.xyz / nextPositionScreen.w,
project_pixel_size_to_clipspace(width.xy)
#ifdef DASH_ENABLED
,
billboardPathLength, billboardPathRange
#endif
#ifdef ANTIALIASING
,
coverageScale
#endif
);
#ifdef DASH_ENABLED
vPathBounds = billboardPathLength * billboardPathRange;
#endif
DECKGL_FILTER_GL_POSITION(currPositionScreen, geometry);
gl_Position = vec4(currPositionScreen.xyz + offset * currPositionScreen.w, currPositionScreen.w);
} else {
prevPosition = project_position(prevPosition, prevPosition64Low);
currPosition = project_position(currPosition, currPosition64Low);
nextPosition = project_position(nextPosition, nextPosition64Low);
width = vec3(project_pixel_size(widthPixels), 0.0);
DECKGL_FILTER_SIZE(width, geometry);
#ifdef ANTIALIASING
vec2 coveragePadding = project_pixel_size(vec2(0.5 / project.devicePixelRatio));
float coverageScale = length(width.xy) > 0.0
? length(width.xy + coveragePadding) / length(width.xy)
: 1.0;
#endif
vec3 offset = getLineJoinOffset(
prevPosition, currPosition, nextPosition, width.xy
#ifdef DASH_ENABLED
, 1.0, vec2(0.0, 1.0)
#endif
#ifdef ANTIALIASING
, coverageScale
#endif
);
#ifdef DASH_ENABLED
vPathBounds = vec2(0.0, vPathLength);
#endif
geometry.position = vec4(currPosition + offset, 1.0);
gl_Position = project_common_position_to_clipspace(geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
DECKGL_FILTER_COLOR(vColor, geometry);
}
`,u0=`\
#version 300 es
#define SHADER_NAME path-layer-fragment-shader
precision highp float;
in vec4 vColor;
in vec2 vCornerOffset;
in float vMiterLength;
in vec2 vPathPosition;
in float vPathLength;
in float vJointType;
#ifdef DASH_ENABLED
in vec2 vPathBounds;
#endif
out vec4 fragColor;
void main(void) {
geometry.uv = vPathPosition;
#ifdef ANTIALIASING
#ifdef DASH_ENABLED
bool isCorner = vPathPosition.y < vPathBounds.x || vPathPosition.y > vPathBounds.y;
#else
bool isCorner = vPathPosition.y < 0.0 || vPathPosition.y > vPathLength;
#endif
bool isRound = vJointType > 0.5;
float bodyCoord = abs(vPathPosition.x);
float cornerCoord = length(vCornerOffset);
float bodyPixels = (1.0 - bodyCoord) / max(fwidth(bodyCoord), 1e-6);
float cornerPixels = (1.0 - cornerCoord) / max(fwidth(cornerCoord), 1e-6);
#ifdef PATH_STYLE_OFFSET
float edgePixels = isRound && isCorner ? min(cornerPixels, bodyPixels) : bodyPixels;
#else
float edgePixels = isRound && isCorner ? cornerPixels : bodyPixels;
#endif
if (edgePixels <= -SMOOTH_EDGE_RADIUS) {
discard;
}
if (isCorner) {
if (!isRound && vMiterLength > path.miterLimit + 1.0) {
discard;
}
}
fragColor = vColor;
fragColor.a *= smoothedge(0.0, edgePixels);
#else
#ifdef DASH_ENABLED
if (vPathPosition.y < vPathBounds.x || vPathPosition.y > vPathBounds.y) {
#else
if (vPathPosition.y < 0.0 || vPathPosition.y > vPathLength) {
#endif
if (vJointType > 0.5 && length(vCornerOffset) > 1.0) {
discard;
}
if (vJointType < 0.5 && vMiterLength > path.miterLimit + 1.0) {
discard;
}
}
fragColor = vColor;
#endif
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,u2=[0,0,0,255],u3={widthUnits:"meters",widthScale:{type:"number",min:0,value:1},widthMinPixels:{type:"number",min:0,value:0},widthMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},jointRounded:!1,capRounded:!1,miterLimit:{type:"number",min:0,value:4},antialiasing:!1,billboard:!1,_pathType:null,getPath:{type:"accessor",value:e=>e.path},getColor:{type:"accessor",value:u2},getWidth:{type:"accessor",value:1},rounded:{deprecatedFor:["jointRounded","capRounded"]}},u1={enter:(e,t)=>t.length?t.subarray(t.length-e.length):e};function u4(e,t){return e===t||!!(e&&t&&e.length===t.length&&e.every((e,i)=>e===t[i]))}class u6 extends l4{getShaders(){let{antialiasing:e}=this.props;return super.getShaders({vs:uQ,fs:u0,source:uX,defines:e?{ANTIALIASING:1}:{},modules:[ij,ia,i1,uJ,..."webgpu"===this.context.device.type?[ue]:[]]})}get wrapLongitude(){return!1}getBounds(){return"webgpu"===this.context.device.type?null:this.getAttributeManager()?.getBounds(["vertexPositions"])}getPathProjectionScale(e){let t=this.props.coordinateSystem;if(!this.getAttributeManager()?.getAttributes().instanceDashOffsets)return null;if(e instanceof sg.f&&e.zoom>=12&&("default"===t||"lnglat"===t||"cartesian"===t)){let i=iz.getUniforms({viewport:e,coordinateSystem:t,coordinateOrigin:this.props.coordinateOrigin,autoWrapLongitude:this.wrapLongitude});return[e.projectionMode,i.coordinateOrigin[1],i.commonOrigin[1],...i.commonUnitsPerWorldUnit,...i.commonUnitsPerWorldUnit2,i.commonUnitsPerMeter[2]]}let i=function(e){if(e.isGeospatial)return null;let{unitsPerMeter:t}=e.distanceScales;return[t[0],t[1],t[2]]}(e);return i?[e.projectionMode,...i]:[e.projectionMode]}shouldUpdateState(e){let{viewport:t}=this.context;return super.shouldUpdateState(e)||this.state?.tessellationResolution!==t.resolution||!u4(this.state?.pathProjectionScale,this.getPathProjectionScale(t))}initializeState(){let e="webgpu"===this.context.device.type;this.getAttributeManager().addInstanced({...e?{pathPositions:{size:24,type:"float32",transition:!1,accessor:"getPath",update:this.calculateWebGPUPositions,shaderAttributes:{instanceLeftPositions:{size:3,elementOffset:0},instanceStartPositions:{size:3,elementOffset:3},instanceEndPositions:{size:3,elementOffset:6},instanceRightPositions:{size:3,elementOffset:9},instanceLeftPositions64Low:{size:3,elementOffset:12},instanceStartPositions64Low:{size:3,elementOffset:15},instanceEndPositions64Low:{size:3,elementOffset:18},instanceRightPositions64Low:{size:3,elementOffset:21}},noAlloc:!0}}:{vertexPositions:{size:3,vertexOffset:1,type:"float64",fp64:this.use64bitPositions(),transition:u1,accessor:"getPath",update:this.calculatePositions,noAlloc:!0,shaderAttributes:{instanceLeftPositions:{vertexOffset:0},instanceStartPositions:{vertexOffset:1},instanceEndPositions:{vertexOffset:2},instanceRightPositions:{vertexOffset:3}}}},instanceTypes:{size:1,type:e?"float32":"uint8",update:this.calculateSegmentTypes,noAlloc:!0},instanceStrokeWidths:{size:1,accessor:"getWidth",transition:!e&&u1,defaultValue:1,bufferGroup:"path-instance-data"},instanceColors:{size:this.props.colorFormat.length,type:"unorm8",accessor:"getColor",transition:!e&&u1,defaultValue:u2,bufferGroup:"path-instance-data"},rowIndexes:{size:1,type:"uint32",accessor:(e,{index:t})=>e&&e.__source?e.__source.index:t,bufferGroup:"path-instance-data"}}),this.setState({pathTesselator:new uq({fp64:this.use64bitPositions(),isWebGPU:e}),tessellationResolution:this.context.viewport.resolution,pathProjectionScale:this.getPathProjectionScale(this.context.viewport)})}updateState(e){super.updateState(e);let{props:t,oldProps:i,changeFlags:o}=e,r=this.getAttributeManager(),{viewport:n}=this.context,s=this.state.tessellationResolution!==n.resolution,a=this.getPathProjectionScale(n),l=!u4(this.state.pathProjectionScale,a),c=o.updateTriggersChanged&&(o.updateTriggersChanged.all||o.updateTriggersChanged.getPath)||t._pathType!==i._pathType||t.positionFormat!==i.positionFormat||t.wrapLongitude!==i.wrapLongitude||s;if(o.dataChanged||c){let{pathTesselator:e}=this.state,i=t.data.attributes||{};e.updateGeometry({data:t.data,geometryBuffer:i.getPath,buffers:i,normalize:!t._pathType,loop:"loop"===t._pathType,getGeometry:t.getPath,positionFormat:t.positionFormat,wrapLongitude:t.wrapLongitude,resolution:n.resolution,dataChanged:c?void 0:o.dataChanged}),this.setState({numInstances:e.instanceCount,startIndices:e.vertexStarts,tessellationResolution:n.resolution,pathProjectionScale:a}),!o.dataChanged||c?r.invalidateAll():l&&r.invalidate("instanceDashOffsets")}else l&&(this.setState({pathProjectionScale:a}),r.invalidate("instanceDashOffsets"));(o.extensionsChanged||t.antialiasing!==i.antialiasing)&&(this.state.model?.destroy(),this.state.model=this._getModel(),r.invalidateAll())}getPickingInfo(e){let t=super.getPickingInfo(e),{index:i}=t,o=this.props.data;return o[0]&&o[0].__source&&(t.object=o.find(e=>e.__source.index===i)),t}disablePickingIndex(e){let t=this.props.data;if(t[0]&&t[0].__source)for(let i=0;i<t.length;i++)t[i].__source.index===e&&this._disablePickingIndex(i);else super.disablePickingIndex(e)}draw({uniforms:e}){let{jointRounded:t,capRounded:i,billboard:o,miterLimit:r,widthUnits:n,widthScale:s,widthMinPixels:a,widthMaxPixels:l}=this.props,c=this.state.model,u={jointType:Number(t),capType:Number(i),billboard:o,widthUnits:ih.f[n],widthScale:s,miterLimit:r,widthMinPixels:a,widthMaxPixels:l};c.shaderInputs.setProps({path:u}),c.draw(this.context.renderPass)}_getModel(){return new l8.f(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new cV.n({topology:"triangle-list",attributes:{indices:new Uint16Array([0,1,2,1,4,2,1,3,4,3,5,4]),positions:{value:new Float32Array([0,0,0,-1,0,1,1,-1,1,1,1,0]),size:2}}}),isInstanced:!0})}calculatePositions(e){let{pathTesselator:t}=this.state;e.startIndices=t.vertexStarts,e.value=t.get("positions")}calculateSegmentTypes(e){let{pathTesselator:t}=this.state;e.startIndices=t.vertexStarts,e.value=t.get("segmentTypes")}calculateWebGPUPositions(e){let{pathTesselator:t}=this.state,i=t.get("positions");if(!i){e.value=null;return}let o=t.instanceCount,r=new Float32Array(24*o),n=[-1,0,1,2];for(let e=0;e<o;e++){let t=24*e;for(let s=0;s<4;s++){let a=e+n[s],l=t+3*s;for(let e=0;e<3;e++){let t=a>=0&&a<o?i[3*a+e]:0,n=Math.fround(t);r[l+e]=n,r[l+e+12]=t-n}}}e.startIndices=t.vertexStarts,e.value=r}}u6.defaultProps=u3,u6.layerName="PathLayer";var u5=e.i(994650);function u8(e,t,i={}){return function(e,t={}){return Math.sign(function(e,t={}){let{start:i=0,end:o=e.length,plane:r="xy"}=t,n=t.size||2,s=0,a=u9[r[0]],l=u9[r[1]];for(let t=i,r=o-n;t<o;t+=n)s+=(e[t+a]-e[r+a])*(e[t+l]+e[r+l]),r=t;return s/2}(e,t))}(e,i)!==t&&(function(e,t){let{start:i=0,end:o=e.length,size:r=2}=t,n=(o-i)/r,s=Math.floor(n/2);for(let t=0;t<s;++t){let o=i+t*r,s=i+(n-1-t)*r;for(let t=0;t<r;++t){let i=e[o+t];e[o+t]=e[s+t],e[s+t]=i}}}(e,i),!0)}let u9={x:0,y:1,z:2},u7={isClosed:!0};function de(e){return"positions"in e?e.positions:e}function dt(e){return"holeIndices"in e?e.holeIndices:null}function di(e,t,i,o,r){let n,s,a=t,l=i.length;for(let t=0;t<l;t++)for(let r=0;r<o;r++)e[a++]=i[t][r]||0;if(n=i[0],s=i[i.length-1],n[0]!==s[0]||n[1]!==s[1]||n[2]!==s[2])for(let t=0;t<o;t++)e[a++]=i[0][t]||0;return u7.start=t,u7.end=a,u7.size=o,u8(e,r,u7),a}function dr(e,t,i,o,r=0,n,s){let a=(n=n||i.length)-r;if(a<=0)return t;let l=t;for(let t=0;t<a;t++)e[l++]=i[r+t];if(!function(e,t,i,o){for(let r=0;r<t;r++)if(e[i+r]!==e[o-t+r])return!1;return!0}(i,o,r,n))for(let t=0;t<o;t++)e[l++]=i[r+t];return u7.start=t,u7.end=l,u7.size=o,u8(e,s,u7),l}function dn(e,t,i){let o=e.length/3,r=0;for(let n=0;n<o;n++){let s=(n+1)%o;r+=e[3*n+t]*e[3*s+i],r-=e[3*s+t]*e[3*n+i]}return Math.abs(r/2)}function ds(e,t,i,o){let r=e.length/3;for(let n=0;n<r;n++){let r=3*n,s=e[r+0],a=e[r+1],l=e[r+2];e[r+t]=s,e[r+i]=a,e[r+o]=l}}class da extends uz{constructor(e){let{fp64:t,IndexType:i=Uint32Array}=e;super({...e,attributes:{positions:{size:3,type:t?Float64Array:Float32Array},vertexValid:{type:Uint16Array,size:1},indices:{type:i,size:1}}})}get(e){let{attributes:t}=this;return"indices"===e?t.indices&&t.indices.subarray(0,this.vertexCount):t[e]}updateGeometry(e){super.updateGeometry(e);let t=this.buffers.indices;if(t)this.vertexCount=(t.value||t).length;else if(this.data&&!this.getGeometry)throw Error("missing indices buffer")}normalizeGeometry(e){if(this.normalize){let t=function(e,t){var i,o=e;if(!Array.isArray(o=o&&o.positions||o)&&!ArrayBuffer.isView(o))throw Error("invalid polygon");let r=[],n=[];if("positions"in e){let{positions:i,holeIndices:o}=e;if(o){let e=0;for(let s=0;s<=o.length;s++)e=dr(r,e,i,t,o[s-1],o[s],0===s?1:-1),n.push(e);return n.pop(),{positions:r,holeIndices:n}}e=i}if(!Array.isArray(e[0]))return dr(r,0,e,t,0,r.length,1),r;if(!((i=e).length>=1&&i[0].length>=2&&Number.isFinite(i[0][0]))){let i=0;for(let[o,s]of e.entries())i=di(r,i,s,t,0===o?1:-1),n.push(i);return n.pop(),{positions:r,holeIndices:n}}return di(r,0,e,t,1),r}(e,this.positionSize);return this.opts.resolution?uV(de(t),dt(t),{size:this.positionSize,gridResolution:this.opts.resolution,edgeTypes:!0}):this.opts.wrapLongitude?function(e,t=null,i){let{size:o=2,normalize:r=!0,edgeTypes:n=!1}=i||{};t=t||[];let s=[],a=[],l=0,c=0;for(let r=0;r<=t.length;r++){let n=t[r]||e.length,u=c,d=function(e,t,i,o){let r=-1,n=-1;for(let s=i+1;s<o;s+=t){let t=Math.abs(e[s]);t>r&&(r=t,n=s-1)}return n}(e,o,l,n);for(let t=d;t<n;t++)s[c++]=e[t];for(let t=l;t<d;t++)s[c++]=e[t];uH(s,o,u,c),function(e,t,i,o,r=85.051129){let n=e[i],s=e[o-t];if(Math.abs(n-s)>180){let o=uN(e,0,t,i);o[0]+=360*Math.round((s-n)/360),uD(e,o),o[1]=Math.sign(o[1])*r,uD(e,o),o[0]=n,uD(e,o)}}(s,o,u,c,i?.maxLatitude),l=n,a[r]=c}a.pop();let u=uV(s,a,{size:o,gridResolution:360,gridOffset:[-180,-180],edgeTypes:n});if(r)for(let e of u)uZ(e.positions,o);return u}(de(t),dt(t),{size:this.positionSize,maxLatitude:86,edgeTypes:!0}):t}return e}getGeometrySize(e){if(dl(e)){let t=0;for(let i of e)t+=this.getGeometrySize(i);return t}return de(e).length/this.positionSize}getGeometryFromBuffer(e){return this.normalize||!this.buffers.indices?super.getGeometryFromBuffer(e):null}updateGeometryAttributes(e,t){if(e&&dl(e))for(let i of e){let e=this.getGeometrySize(i);t.geometrySize=e,this.updateGeometryAttributes(i,t),t.vertexStart+=e,t.indexStart=this.indexStarts[t.geometryIndex+1]}else this._updateIndices(e,t),this._updatePositions(e,t),this._updateVertexValid(e,t)}_updateIndices(e,{geometryIndex:t,vertexStart:i,indexStart:o}){let{attributes:r,indexStarts:n,typedArrayManager:s}=this,a=r.indices;if(!a||!e)return;let l=o,c=function(e,t,i,o){let r=dt(e);r&&(r=r.map(e=>e/t));let n=de(e),s=o&&3===t;if(i){let e=n.length;n=n.slice();let o=[];for(let r=0;r<e;r+=t){o[0]=n[r],o[1]=n[r+1],s&&(o[2]=n[r+2]);let e=i(o);n[r]=e[0],n[r+1]=e[1],s&&(n[r+2]=e[2])}}if(s){let e=dn(n,0,1),t=dn(n,0,2),o=dn(n,1,2);if(!e&&!t&&!o)return[];e>t&&e>o||(t>o?(i||(n=n.slice()),ds(n,0,2,1)):(i||(n=n.slice()),ds(n,2,0,1)))}return(0,u5.default)(n,r,t)}(e,this.positionSize,this.opts.preproject,this.opts.full3d);a=s.allocate(a,o+c.length,{copy:!0});for(let e=0;e<c.length;e++)a[l++]=c[e]+i;n[t+1]=o+c.length,r.indices=a}_updatePositions(e,{vertexStart:t,geometrySize:i}){let{attributes:{positions:o},positionSize:r}=this;if(!o||!e)return;let n=de(e);for(let e=t,s=0;s<i;e++,s++){let t=n[s*r],i=n[s*r+1],a=r>2?n[s*r+2]:0;o[3*e]=t,o[3*e+1]=i,o[3*e+2]=a}}_updateVertexValid(e,{vertexStart:t,geometrySize:i}){let{positionSize:o}=this,r=this.attributes.vertexValid,n=e&&dt(e);if(e&&e.edgeTypes?r.set(e.edgeTypes,t):r.fill(1,t,t+i),n)for(let e=0;e<n.length;e++)r[t+n[e]/o-1]=0;r[t+i-1]=0}}function dl(e){return Array.isArray(e)&&e.length>0&&!Number.isFinite(e[0])}let dc=`\
layout(std140) uniform solidPolygonUniforms {
  bool extruded;
  bool isWireframe;
  float elevationScale;
} solidPolygon;
`,du={name:"solidPolygon",source:`\
struct SolidPolygonUniforms {
  extruded: f32,
  isWireframe: f32,
  elevationScale: f32,
};

@group(0) @binding(auto) var<uniform> solidPolygon: SolidPolygonUniforms;
`,vs:dc,fs:dc,uniformTypes:{extruded:"f32",isWireframe:"f32",elevationScale:"f32"}},dd=`\
in vec4 fillColors;
in vec4 lineColors;
in float rowIndexes;
out vec4 vColor;
struct PolygonProps {
vec3 positions;
vec3 positions64Low;
vec3 normal;
float elevations;
};
vec3 project_offset_normal(vec3 vector) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSETS) {
return normalize(vector * project.commonUnitsPerWorldUnit);
}
return project_normal(vector);
}
void calculatePosition(PolygonProps props) {
vec3 pos = props.positions;
vec3 pos64Low = props.positions64Low;
vec3 normal = props.normal;
vec4 colors = solidPolygon.isWireframe ? lineColors : fillColors;
geometry.worldPosition = props.positions;
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
if (solidPolygon.extruded) {
pos.z += props.elevations * solidPolygon.elevationScale;
}
gl_Position = project_position_to_clipspace(pos, pos64Low, vec3(0.), geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
if (solidPolygon.extruded) {
#ifdef IS_SIDE_VERTEX
normal = project_offset_normal(normal);
#else
normal = project_normal(normal);
#endif
geometry.normal = normal;
vec3 lightColor = lighting_getLightColor(colors.rgb, project.cameraPosition, geometry.position.xyz, geometry.normal);
vColor = vec4(lightColor, colors.a * layer.opacity);
} else {
vColor = vec4(colors.rgb, colors.a * layer.opacity);
}
DECKGL_FILTER_COLOR(vColor, geometry);
}
`,df=`\
#version 300 es
#define SHADER_NAME solid-polygon-layer-vertex-shader
in vec3 vertexPositions;
in vec3 vertexPositions64Low;
in float elevations;
${dd}
void main(void) {
PolygonProps props;
props.positions = vertexPositions;
props.positions64Low = vertexPositions64Low;
props.elevations = elevations;
props.normal = vec3(0.0, 0.0, 1.0);
calculatePosition(props);
}
`,dp=`\
#version 300 es
#define SHADER_NAME solid-polygon-layer-vertex-shader-side
#define IS_SIDE_VERTEX
in vec2 positions;
in vec3 vertexPositions;
in vec3 nextVertexPositions;
in vec3 vertexPositions64Low;
in vec3 nextVertexPositions64Low;
in float elevations;
in float instanceVertexValid;
${dd}
void main(void) {
if(instanceVertexValid < 0.5){
gl_Position = vec4(0.);
return;
}
PolygonProps props;
vec3 pos;
vec3 pos64Low;
vec3 nextPos;
vec3 nextPos64Low;
#if RING_WINDING_ORDER_CW == 1
pos = vertexPositions;
pos64Low = vertexPositions64Low;
nextPos = nextVertexPositions;
nextPos64Low = nextVertexPositions64Low;
#else
pos = nextVertexPositions;
pos64Low = nextVertexPositions64Low;
nextPos = vertexPositions;
nextPos64Low = vertexPositions64Low;
#endif
props.positions = mix(pos, nextPos, positions.x);
props.positions64Low = mix(pos64Low, nextPos64Low, positions.x);
props.normal = vec3(
pos.y - nextPos.y + (pos64Low.y - nextPos64Low.y),
nextPos.x - pos.x + (nextPos64Low.x - pos64Low.x),
0.0);
props.elevations = elevations * positions.y;
calculatePosition(props);
}
`,dh=`\
#version 300 es
#define SHADER_NAME solid-polygon-layer-fragment-shader
precision highp float;
in vec4 vColor;
out vec4 fragColor;
void main(void) {
fragColor = vColor;
geometry.uv = vec2(0.);
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`;function dg(){return`\
fn project_offset_normal(vector: vec3<f32>) -> vec3<f32> {
  if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
      project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSETS) {
    return normalize(vector * project.commonUnitsPerWorldUnit);
  }
  return project_normal(vector);
}

fn apply_polygon_color(
  colors: vec4<f32>,
  normal: vec3<f32>,
  position: vec4<f32>
) -> vec4<f32> {
  if (solidPolygon.extruded > 0.5) {
    let lightColor = lighting_getLightColor2(
      colors.rgb,
      project.cameraPosition,
      position.xyz,
      normal
    );
    return vec4<f32>(lightColor, colors.a * layer.opacity);
  }
  return vec4<f32>(colors.rgb, colors.a * layer.opacity);
}
`}function dm(){return`\
@fragment
fn fragmentMain(inp: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = vec2<f32>(0.0, 0.0);

  clip_filterColor(inp.clipCoordinates);

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(inp.pickingColor)) {
      discard;
    }
    return vec4<f32>(inp.pickingColor, 1.0);
  }

  var fragColor = inp.vColor;

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(inp.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  return deckgl_premultiplied_alpha(fragColor);
}
`}let dv=[0,0,0,255],d_={enter:(e,t)=>t.length?t.subarray(t.length-e.length):e};class dy extends l4{getShaders(e){var t;let i=this.props._normalize||"CCW"!==this.props._windingOrder?1:0;return super.getShaders({vs:"top"===e?df:dp,fs:dh,source:(t=!!i,"top"===e?`\
${dg()}

struct Attributes {
  @location(0) vertexPositions: vec3<f32>,
  @location(1) vertexPositions64Low: vec3<f32>,
  @location(2) elevations: f32,
  @location(3) fillColors: vec4<f32>,
  @location(4) lineColors: vec4<f32>,
  @location(5) rowIndexes: u32,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vColor: vec4<f32>,
  @location(1) pickingColor: vec3<f32>,
  @location(2) clipCoordinates: vec2<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var outp: Varyings;

  var pos = attributes.vertexPositions;
  if (solidPolygon.extruded > 0.5) {
    pos.z += attributes.elevations * solidPolygon.elevationScale;
  }

  geometry.worldPosition = attributes.vertexPositions;
  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);

  let projectedPosition = project_position_to_clipspace_and_commonspace(
    pos,
    attributes.vertexPositions64Low,
    vec3<f32>(0.0)
  );
  geometry.position = projectedPosition.commonPosition;
  outp.position = projectedPosition.clipPosition;

  let normal = project_normal(vec3<f32>(0.0, 0.0, 1.0));
  geometry.normal = normal;

  let colors = select(
    attributes.fillColors,
    attributes.lineColors,
    solidPolygon.isWireframe > 0.5
  );
  outp.vColor = apply_polygon_color(colors, normal, geometry.position);
  outp.pickingColor = geometry.pickingColor;

  outp.clipCoordinates = geometry.position.xy;
  clip_filterPosition(&outp.position, geometry.worldPosition.xy);

  return outp;
}

${dm()}
`:`\
const RING_WINDING_ORDER_CW: bool = ${t?"true":"false"};

${dg()}

struct Attributes {
  @location(0) positions: vec2<f32>,
  @location(1) vertexPositions: vec3<f32>,
  @location(2) vertexPositions64Low: vec3<f32>,
  @location(3) nextVertexPositions: vec3<f32>,
  @location(4) nextVertexPositions64Low: vec3<f32>,
  @location(5) vertexValid: f32,
  @location(6) elevations: f32,
  @location(7) fillColors: vec4<f32>,
  @location(8) lineColors: vec4<f32>,
  @location(9) rowIndexes: u32,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vColor: vec4<f32>,
  @location(1) pickingColor: vec3<f32>,
  @location(2) clipCoordinates: vec2<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var outp: Varyings;
  outp.position = vec4<f32>(0.0);
  outp.vColor = vec4<f32>(0.0);
  outp.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);
  outp.clipCoordinates = vec2<f32>(0.0);

  if (attributes.vertexValid < 0.5) {
    return outp;
  }

  let pos = select(attributes.nextVertexPositions, attributes.vertexPositions, RING_WINDING_ORDER_CW);
  let pos64Low = select(
    attributes.nextVertexPositions64Low,
    attributes.vertexPositions64Low,
    RING_WINDING_ORDER_CW
  );
  let nextPos = select(attributes.vertexPositions, attributes.nextVertexPositions, RING_WINDING_ORDER_CW);
  let nextPos64Low = select(
    attributes.vertexPositions64Low,
    attributes.nextVertexPositions64Low,
    RING_WINDING_ORDER_CW
  );

  let position = mix(pos, nextPos, attributes.positions.x);
  let position64Low = mix(pos64Low, nextPos64Low, attributes.positions.x);

  var worldPosition = position;
  if (solidPolygon.extruded > 0.5) {
    worldPosition.z += attributes.elevations * attributes.positions.y * solidPolygon.elevationScale;
  }

  geometry.worldPosition = position;
  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);

  let projectedPosition = project_position_to_clipspace_and_commonspace(
    worldPosition,
    position64Low,
    vec3<f32>(0.0)
  );
  geometry.position = projectedPosition.commonPosition;
  outp.position = projectedPosition.clipPosition;

  let normal = project_offset_normal(vec3<f32>(
    pos.y - nextPos.y + (pos64Low.y - nextPos64Low.y),
    nextPos.x - pos.x + (nextPos64Low.x - pos64Low.x),
    0.0
  ));
  geometry.normal = normal;

  let colors = select(
    attributes.fillColors,
    attributes.lineColors,
    solidPolygon.isWireframe > 0.5
  );
  outp.vColor = apply_polygon_color(colors, normal, geometry.position);
  outp.pickingColor = geometry.pickingColor;

  outp.clipCoordinates = geometry.position.xy;
  clip_filterPosition(&outp.position, geometry.worldPosition.xy);

  return outp;
}

${dm()}
`),defines:{RING_WINDING_ORDER_CW:i},modules:[ij,ia,ii,i1,du,..."webgpu"===this.context.device.type?[ue]:[]]})}get wrapLongitude(){return!1}getBounds(){return this.getAttributeManager()?.getBounds(["vertexPositions"])}initializeState(){let e,{viewport:t}=this.context,{coordinateSystem:i}=this.props,{_full3d:o}=this.props;t.isGeospatial&&"default"===i&&(i="lnglat"),"lnglat"===i&&(e=o?t.projectPosition.bind(t):t.projectFlat.bind(t)),this.setState({numInstances:0,polygonTesselator:new da({preproject:e,fp64:this.use64bitPositions(),IndexType:Uint32Array})});let r=this.getAttributeManager(),n="webgpu"===this.context.device.type;r.add({indices:{size:1,isIndexed:!0,update:this.calculateIndices,noAlloc:!0},vertexPositions:{size:3,type:"float64",stepMode:"dynamic",fp64:this.use64bitPositions(),transition:d_,accessor:"getPolygon",update:this.calculatePositions,noAlloc:!0,shaderAttributes:{nextVertexPositions:{vertexOffset:1}}},[n?"vertexValid":"instanceVertexValid"]:{size:1,type:n?"float32":"uint16",stepMode:"instance",update:this.calculateVertexValid,noAlloc:!0},elevations:{size:1,stepMode:"dynamic",transition:d_,accessor:"getElevation",bufferGroup:"solid-polygon-instance-data"},fillColors:{size:this.props.colorFormat.length,type:"unorm8",stepMode:"dynamic",transition:d_,accessor:"getFillColor",defaultValue:dv,bufferGroup:"solid-polygon-instance-data"},lineColors:{size:this.props.colorFormat.length,type:"unorm8",stepMode:"dynamic",transition:d_,accessor:"getLineColor",defaultValue:dv,bufferGroup:"solid-polygon-instance-data"},rowIndexes:{size:1,type:"uint32",stepMode:"dynamic",accessor:(e,{index:t})=>e&&e.__source?e.__source.index:t,bufferGroup:"solid-polygon-instance-data"}})}getPickingInfo(e){let t=super.getPickingInfo(e),{index:i}=t,o=this.props.data;return o[0]&&o[0].__source&&(t.object=o.find(e=>e.__source.index===i)),t}disablePickingIndex(e){let t=this.props.data;if(t[0]&&t[0].__source)for(let i=0;i<t.length;i++)t[i].__source.index===e&&this._disablePickingIndex(i);else super.disablePickingIndex(e)}draw({uniforms:e}){let{extruded:t,filled:i,wireframe:o,elevationScale:r}=this.props,{topModel:n,sideModel:s,wireframeModel:a,polygonTesselator:l}=this.state,c={extruded:!!t,elevationScale:r,isWireframe:!1};a&&o&&(a.setInstanceCount(l.instanceCount-1),a.shaderInputs.setProps({solidPolygon:{...c,isWireframe:!0}}),a.draw(this.context.renderPass)),s&&i&&(s.setInstanceCount(l.instanceCount-1),s.shaderInputs.setProps({solidPolygon:c}),s.draw(this.context.renderPass)),n&&i&&(n.setVertexCount(l.vertexCount),n.shaderInputs.setProps({solidPolygon:c}),n.draw(this.context.renderPass))}updateState(e){super.updateState(e),this.updateGeometry(e);let{props:t,oldProps:i,changeFlags:o}=e,r=this.getAttributeManager();(o.extensionsChanged||t.filled!==i.filled||t.extruded!==i.extruded)&&(this.state.models?.forEach(e=>e.destroy()),this.setState(this._getModels()),r.invalidateAll())}updateGeometry({props:e,oldProps:t,changeFlags:i}){if(i.dataChanged||i.updateTriggersChanged&&(i.updateTriggersChanged.all||i.updateTriggersChanged.getPolygon)){let{polygonTesselator:t}=this.state,o=e.data.attributes||{};t.updateGeometry({data:e.data,normalize:e._normalize,geometryBuffer:o.getPolygon,buffers:o,getGeometry:e.getPolygon,positionFormat:e.positionFormat,wrapLongitude:e.wrapLongitude,resolution:this.context.viewport.resolution,fp64:this.use64bitPositions(),dataChanged:i.dataChanged,full3d:e._full3d}),this.setState({numInstances:t.instanceCount,startIndices:t.vertexStarts}),i.dataChanged||this.getAttributeManager().invalidateAll()}}_getModels(){let e,t,i,{id:o,filled:r,extruded:n}=this.props;if(r){let t=this.getShaders("top");t.defines={...t.defines,NON_INSTANCED_MODEL:1};let i=this.getAttributeManager().getBufferLayouts({isInstanced:!1});"webgpu"===this.context.device.type&&(i=i.filter(e=>"indices"!==e.name&&"vertexValid"!==e.name&&"instanceVertexValid"!==e.name&&"nextVertexPositions"!==e.name)),e=new l8.f(this.context.device,{...t,id:`${o}-top`,topology:"triangle-list",bufferLayout:i,isIndexed:!0,userData:{excludeAttributes:{vertexValid:!0,instanceVertexValid:!0,nextVertexPositions:!0}}})}if(n){let e=this.getAttributeManager().getBufferLayouts({isInstanced:!0});"webgpu"===this.context.device.type&&(e=e.filter(e=>"indices"!==e.name)),t=new l8.f(this.context.device,{...this.getShaders("side"),id:`${o}-side`,bufferLayout:e,geometry:new cV.n({topology:"triangle-strip",attributes:{positions:{size:2,value:new Float32Array([1,0,0,0,1,1,0,1])}}}),isInstanced:!0,userData:{excludeAttributes:{indices:!0}}}),i=new l8.f(this.context.device,{...this.getShaders("side"),id:`${o}-wireframe`,bufferLayout:e,geometry:new cV.n({topology:"line-strip",attributes:{positions:{size:2,value:new Float32Array([1,0,0,0,0,1,1,1])}}}),isInstanced:!0,userData:{excludeAttributes:{indices:!0}}})}return{models:[t,i,e].filter(Boolean),topModel:e,sideModel:t,wireframeModel:i}}calculateIndices(e){let{polygonTesselator:t}=this.state;e.startIndices=t.indexStarts,e.value=t.get("indices")}calculatePositions(e){let{polygonTesselator:t}=this.state;e.startIndices=t.vertexStarts,e.value=t.get("positions")}calculateVertexValid(e){let t=this.props.data.attributes?.instanceVertexValid?.value,i="webgpu"===this.context.device.type&&t?t:this.state.polygonTesselator.get("vertexValid");e.value="webgpu"===this.context.device.type&&i?Float32Array.from(i):i}}dy.defaultProps={filled:!0,extruded:!1,wireframe:!1,_normalize:!0,_windingOrder:"CW",_full3d:!1,elevationScale:{type:"number",min:0,value:1},getPolygon:{type:"accessor",value:e=>e.polygon},getElevation:{type:"accessor",value:1e3},getFillColor:{type:"accessor",value:dv},getLineColor:{type:"accessor",value:dv},material:!0},dy.layerName="SolidPolygonLayer";let dx={circle:{type:uo,props:{filled:"filled",stroked:"stroked",lineWidthMaxPixels:"lineWidthMaxPixels",lineWidthMinPixels:"lineWidthMinPixels",lineWidthScale:"lineWidthScale",lineWidthUnits:"lineWidthUnits",pointRadiusMaxPixels:"radiusMaxPixels",pointRadiusMinPixels:"radiusMinPixels",pointRadiusScale:"radiusScale",pointRadiusUnits:"radiusUnits",pointAntialiasing:"antialiasing",pointBillboard:"billboard",getFillColor:"getFillColor",getLineColor:"getLineColor",getLineWidth:"getLineWidth",getPointRadius:"getRadius"}},icon:{type:c4,props:{iconAtlas:"iconAtlas",iconMapping:"iconMapping",iconSizeMaxPixels:"sizeMaxPixels",iconSizeMinPixels:"sizeMinPixels",iconSizeScale:"sizeScale",iconSizeUnits:"sizeUnits",iconAlphaCutoff:"alphaCutoff",iconBillboard:"billboard",getIcon:"getIcon",getIconAngle:"getAngle",getIconColor:"getColor",getIconPixelOffset:"getPixelOffset",getIconSize:"getSize"}},text:{type:uk,props:{textSizeMaxPixels:"sizeMaxPixels",textSizeMinPixels:"sizeMinPixels",textSizeScale:"sizeScale",textSizeUnits:"sizeUnits",textBackground:"background",textBackgroundPadding:"backgroundPadding",textFontFamily:"fontFamily",textFontWeight:"fontWeight",textLineHeight:"lineHeight",textMaxWidth:"maxWidth",textOutlineColor:"outlineColor",textOutlineWidth:"outlineWidth",textWordBreak:"wordBreak",textCharacterSet:"characterSet",textBillboard:"billboard",textFontSettings:"fontSettings",getText:"getText",getTextAngle:"getAngle",getTextColor:"getColor",getTextPixelOffset:"getPixelOffset",getTextSize:"getSize",getTextAnchor:"getTextAnchor",getTextAlignmentBaseline:"getAlignmentBaseline",getTextBackgroundColor:"getBackgroundColor",getTextBorderColor:"getBorderColor",getTextBorderWidth:"getBorderWidth"}}},db={type:u6,props:{lineWidthUnits:"widthUnits",lineWidthScale:"widthScale",lineWidthMinPixels:"widthMinPixels",lineWidthMaxPixels:"widthMaxPixels",lineJointRounded:"jointRounded",lineCapRounded:"capRounded",lineMiterLimit:"miterLimit",lineBillboard:"billboard",lineAntialiasing:"antialiasing",getLineColor:"getColor",getLineWidth:"getWidth"}},dw={type:dy,props:{extruded:"extruded",filled:"filled",wireframe:"wireframe",elevationScale:"elevationScale",material:"material",_full3d:"_full3d",getElevation:"getElevation",getFillColor:"getFillColor",getLineColor:"getLineColor"}};function dP({type:e,props:t}){let i={};for(let o in t)i[o]=e.defaultProps[t[o]];return i}function dC(e,t,i="getPosition"){let{transitions:o,updateTriggers:r}=e.props,n={updateTriggers:{},transitions:o&&{[i]:o.geometry}};for(let i in t){let s=t[i],a=e.props[i];i.startsWith("get")&&(a=e.getSubLayerAccessor(a),n.updateTriggers[s]=r[i],o&&(n.transitions[s]=o[i])),n[s]=a}return n}var cU=iJ;function dS(e,t,i={}){let o={pointFeatures:[],lineFeatures:[],polygonFeatures:[],polygonOutlineFeatures:[]},{startRow:r=0,endRow:n=e.length}=i;for(let i=r;i<n;i++){let r=e[i],{geometry:n}=r;if(n)if("GeometryCollection"===n.type){cU.f.assert(Array.isArray(n.geometries),"GeoJSON does not have geometries array");let{geometries:e}=n;for(let n=0;n<e.length;n++)dL(e[n],o,t,r,i)}else dL(n,o,t,r,i)}return o}function dL(e,t,i,o,r){let{type:n,coordinates:s}=e,{pointFeatures:a,lineFeatures:l,polygonFeatures:c,polygonOutlineFeatures:u}=t;if(!function(e,t){let i=dM[e];for(cU.f.assert(i,`Unknown GeoJSON type ${e}`);t&&--i>0;)t=t[0];return t&&Number.isFinite(t[0])}(n,s))return void cU.f.warn(`${n} coordinates are malformed`)();switch(n){case"Point":a.push(i({geometry:e},o,r));break;case"MultiPoint":s.forEach(e=>{a.push(i({geometry:{type:"Point",coordinates:e}},o,r))});break;case"LineString":l.push(i({geometry:e},o,r));break;case"MultiLineString":s.forEach(e=>{l.push(i({geometry:{type:"LineString",coordinates:e}},o,r))});break;case"Polygon":c.push(i({geometry:e},o,r)),s.forEach(e=>{u.push(i({geometry:{type:"LineString",coordinates:e}},o,r))});break;case"MultiPolygon":s.forEach(e=>{c.push(i({geometry:{type:"Polygon",coordinates:e}},o,r)),e.forEach(e=>{u.push(i({geometry:{type:"LineString",coordinates:e}},o,r))})})}}let dM={Point:1,MultiPoint:2,LineString:2,MultiLineString:3,Polygon:3,MultiPolygon:4};function dE(){return{points:{},lines:{},polygons:{},polygonsOutline:{}}}function dA(e){return e.geometry.coordinates}let dI=["points","linestrings","polygons"],dT={...dP(dx.circle),...dP(dx.icon),...dP(dx.text),...dP(db),...dP(dw),stroked:!0,filled:!0,extruded:!1,wireframe:!1,_full3d:!1,iconAtlas:{type:"object",value:null},iconMapping:{type:"object",value:{}},getIcon:{type:"accessor",value:e=>e.properties.icon},getText:{type:"accessor",value:e=>e.properties.text},pointType:"circle",getRadius:{deprecatedFor:"getPointRadius"}};class dR extends l5{initializeState(){this.state={layerProps:{},features:{},featuresDiff:{}}}updateState({props:e,changeFlags:t}){if(!t.dataChanged)return;let{data:i}=this.props,o=i&&"points"in i&&"polygons"in i&&"lines"in i;this.setState({binary:o}),o?this._updateStateBinary({props:e,changeFlags:t}):this._updateStateJSON({props:e,changeFlags:t})}_updateStateBinary({props:e,changeFlags:t}){let i=function(e){let t=dE(),{points:i,lines:o,polygons:r}=e,n=function(e){let t={points:null,lines:null,polygons:null};for(let i in t){let o=e[i].globalFeatureIds.value;t[i]=new Uint32Array(o)}return t}(e);t.points.data={length:i.positions.value.length/i.positions.size,attributes:{...i.attributes,getPosition:i.positions,rowIndexes:{size:1,type:"uint32",value:n.points}},properties:i.properties,numericProps:i.numericProps,featureIds:i.featureIds},t.lines.data={length:o.pathIndices.value.length-1,startIndices:o.pathIndices.value,attributes:{...o.attributes,getPath:o.positions,rowIndexes:{size:1,type:"uint32",value:n.lines}},properties:o.properties,numericProps:o.numericProps,featureIds:o.featureIds},t.lines._pathType="open";let s=Array(r.positions.value.length/r.positions.size).fill(1);for(let e of r.primitivePolygonIndices.value)s[e-1]=0;return t.polygons.data={length:r.polygonIndices.value.length-1,startIndices:r.polygonIndices.value,attributes:{...r.attributes,getPolygon:r.positions,instanceVertexValid:{size:1,value:new Uint16Array(s)},rowIndexes:{size:1,type:"uint32",value:n.polygons}},properties:r.properties,numericProps:r.numericProps,featureIds:r.featureIds},t.polygons._normalize=!1,r.triangles&&(t.polygons.data.attributes.indices=r.triangles.value),t.polygonsOutline.data={length:r.primitivePolygonIndices.value.length-1,startIndices:r.primitivePolygonIndices.value,attributes:{...r.attributes,getPath:r.positions,rowIndexes:{size:1,type:"uint32",value:n.polygons}},properties:r.properties,numericProps:r.numericProps,featureIds:r.featureIds},t.polygonsOutline._pathType="open",t}(e.data);this.setState({layerProps:i})}_updateStateJSON({props:e,changeFlags:t}){let i=function(e){if(Array.isArray(e))return e;switch(cU.f.assert(e.type,"GeoJSON does not have type"),e.type){case"Feature":return[e];case"FeatureCollection":return cU.f.assert(Array.isArray(e.features),"GeoJSON does not have features array"),e.features;default:return[{geometry:e}]}}(e.data),o=this.getSubLayerRow.bind(this),r={},n={};if(Array.isArray(t.dataChanged)){let e=this.state.features;for(let t in e)r[t]=e[t].slice(),n[t]=[];for(let s of t.dataChanged){let t=dS(i,o,s);for(let i in e)n[i].push(function({data:e,getIndex:t,dataRange:i,replace:o}){let{startRow:r=0,endRow:n=1/0}=i,s=e.length,a=s,l=s;for(let i=0;i<s;i++){let o=t(e[i]);if(a>i&&o>=r&&(a=i),o>=n){l=i;break}}let c=a,u=l-a!==o.length?e.slice(l):void 0;for(let t=0;t<o.length;t++)e[c++]=o[t];if(u){for(let t=0;t<u.length;t++)e[c++]=u[t];e.length=c}return{startRow:a,endRow:a+o.length}}({data:r[i],getIndex:e=>e.__source.index,dataRange:s,replace:t[i]}))}}else r=dS(i,o);let s=function(e,t){let i=dE(),{pointFeatures:o,lineFeatures:r,polygonFeatures:n,polygonOutlineFeatures:s}=e;return i.points.data=o,i.points._dataDiff=t.pointFeatures&&(()=>t.pointFeatures),i.points.getPosition=dA,i.lines.data=r,i.lines._dataDiff=t.lineFeatures&&(()=>t.lineFeatures),i.lines.getPath=dA,i.polygons.data=n,i.polygons._dataDiff=t.polygonFeatures&&(()=>t.polygonFeatures),i.polygons.getPolygon=dA,i.polygonsOutline.data=s,i.polygonsOutline._dataDiff=t.polygonOutlineFeatures&&(()=>t.polygonOutlineFeatures),i.polygonsOutline.getPath=dA,i}(r,n);this.setState({features:r,featuresDiff:n,layerProps:s})}getPickingInfo(e){let t=super.getPickingInfo(e),{index:i,sourceLayer:o}=t;return t.featureType=dI.find(e=>o.id.startsWith(`${this.id}-${e}-`)),i>=0&&o.id.startsWith(`${this.id}-points-text`)&&this.state.binary&&(t.index=this.props.data.points.globalFeatureIds.value[i]),t}_updateAutoHighlight(e){let t=`${this.id}-points-`,i="points"===e.featureType;for(let o of this.getSubLayers())o.id.startsWith(t)===i&&o.updateAutoHighlight(e)}_renderPolygonLayer(){let{extruded:e,wireframe:t}=this.props,{layerProps:i}=this.state,o="polygons-fill",r=this.shouldRenderSubLayer(o,i.polygons?.data)&&this.getSubLayerClass(o,dw.type);if(r){let n=dC(this,dw.props,"getPolygon"),s=e&&t;return s||delete n.getLineColor,n.updateTriggers.lineColors=s,new r(n,this.getSubLayerProps({id:o,updateTriggers:n.updateTriggers}),i.polygons)}return null}_renderLineLayers(){let{extruded:e,stroked:t}=this.props,{layerProps:i}=this.state,o="polygons-stroke",r="linestrings",n=!e&&t&&this.shouldRenderSubLayer(o,i.polygonsOutline?.data)&&this.getSubLayerClass(o,db.type),s=this.shouldRenderSubLayer(r,i.lines?.data)&&this.getSubLayerClass(r,db.type);if(n||s){let e=dC(this,db.props,"getPath");return[n&&new n(e,this.getSubLayerProps({id:o,updateTriggers:e.updateTriggers}),i.polygonsOutline),s&&new s(e,this.getSubLayerProps({id:r,updateTriggers:e.updateTriggers}),i.lines)]}return null}_renderPointLayers(){let{pointType:e}=this.props,{layerProps:t,binary:i}=this.state,{highlightedObjectIndex:o}=this.props;!i&&Number.isFinite(o)&&(o=t.points.data.findIndex(e=>e.__source.index===o));let r=new Set(e.split("+")),n=[];for(let e of r){let r=`points-${e}`,s=dx[e],a=s&&this.shouldRenderSubLayer(r,t.points?.data)&&this.getSubLayerClass(r,s.type);if(a){let l=dC(this,s.props),c=t.points;if("text"===e&&i){let{rowIndexes:e,...t}=c.data.attributes;c={...c,data:{...c.data,attributes:t}}}n.push(new a(l,this.getSubLayerProps({id:r,updateTriggers:l.updateTriggers,highlightedObjectIndex:o}),c))}}return n}renderLayers(){let{extruded:e}=this.props,t=this._renderPolygonLayer();return[!e&&t,this._renderLineLayers(),this._renderPointLayers(),e&&t]}getSubLayerAccessor(e){let{binary:t}=this.state;return t&&"function"==typeof e?(t,i)=>{let{data:o,index:r}=i;return e(function(e,t){if(!e)return null;let i="startIndices"in e?e.startIndices[t]:t,o=e.featureIds.value[i];return -1!==i?function(e,t,i){let o={properties:{...e.properties[t]}};for(let t in e.numericProps)o.properties[t]=e.numericProps[t].value[i];return o}(e,o,i):null}(o,r),i)}:super.getSubLayerAccessor(e)}}dR.layerName="GeoJsonLayer",dR.defaultProps=dT;let dO={cullMode:"none",depthTest:!0,depthCompare:"less-equal"},dk=[],dz="globe-occluder",dj={type:"FeatureCollection",features:[{type:"Feature",properties:{},geometry:{type:"Polygon",coordinates:[[[-180,-90],[180,-90],[180,90],[-180,90],[-180,-90]]]}}]},dB={colorMask:[!1,!1,!1,!1],depthTest:!0,depthMask:!0};function dD(e){return e.mapOptions?.projection}function dF(e){return e.mapOptions?.hideArcs}function dN(e){return e.mapOptions?.hideClouds}function dU(e){return e?.fromCoordinates||[0,0]}function dV(e){return e?.toCoordinates||[0,0]}function dG(e){return e.fromColor}function dW(e){return e.toColor}let d$=1e3/60,dH=1e3/30,dZ={depthTest:!0,depthCompare:"less-equal"};function dq(e,t){let i,o,r=(0,w.c)(4),[n,s]=(0,b.useState)(!1);return r[0]!==t||r[1]!==e?(i=()=>{if(!t||!window.matchMedia)return;let i=window.matchMedia(e);s(i.matches);let o=()=>s(i.matches);return i.addEventListener?.("change",o),()=>i.removeEventListener?.("change",o)},o=[e,t],r[0]=t,r[1]=e,r[2]=i,r[3]=o):(i=r[2],o=r[3]),(0,b.useEffect)(i,o),n}function dY(e){return e?.id===dz}let dK=(0,b.memo)(function(e){let t,i,o=(0,w.c)(8),{layers:r,globe:n,clouds:s,pixelRatio:a}=e,l=function(e){let t,i,o=(0,w.c)(4),[r,n]=(0,b.useState)(c_);return o[0]!==e||o[1]!==r?(t=()=>{if(!e){cm=null,n(!1);return}if(r)return;if(c_())return void n(!0);let t=()=>{cv(),n(!0)};if("function"==typeof window.requestIdleCallback){let e=window.requestIdleCallback(t,{timeout:3e3});return()=>window.cancelIdleCallback(e)}let i=setTimeout(t,500);return()=>clearTimeout(i)},i=[e,r],o[0]=e,o[1]=r,o[2]=t,o[3]=i):(t=o[2],i=o[3]),(0,b.useEffect)(t,i),r}(s),c=dq("(prefers-reduced-motion: reduce)",s),u=dq("(pointer: coarse)",s),d=function(e,t){let i,o,r=(0,w.c)(5),{current:n}=(0,eI.Z)(),[s,a]=(0,b.useState)(!0);return r[0]!==e||r[1]!==t||r[2]!==n?(i=()=>{if(!e)return;let i=n?.getMap?.();if(!i)return;let o=()=>a((0,H.u)(i,t)<cu);return o(),i.on("zoomend",o),()=>{i.off("zoomend",o)}},o=[e,n,t],r[0]=e,r[1]=t,r[2]=n,r[3]=i,r[4]=o):(i=r[3],o=r[4]),(0,b.useEffect)(i,o),s}(s,n),f=(0,P.Y)(),p=s&&l;!function(e,t){let i,o,r=(0,w.c)(5),{current:n}=(0,eI.Z)();r[0]!==e||r[1]!==t||r[2]!==n?(i=()=>{if(!e)return;let i=n?.getMap?.(),o=0,r=performance.now(),s=0,a=!1,l=()=>{a=!0};i?.on("move",l);let c=e=>{if(s+=e-r,r=e,s>=t-4){var i,n;i=Math.min(s/1e3,.1),n=!a,cb+=i,n&&cw?.setNeedsRedraw("cloud drift"),a||(()=>{for(let e of ay)e(1)})(),a=!1,s=0}o=requestAnimationFrame(c)};return o=requestAnimationFrame(c),()=>{cancelAnimationFrame(o),i?.off("move",l)}},o=[e,t,n],r[0]=e,r[1]=t,r[2]=n,r[3]=i,r[4]=o):(i=r[3],o=r[4]),(0,b.useEffect)(i,o)}(p&&d&&f&&!c,u?dH:d$);t:{let e;if(!p){t=r;break t}let i=r.findIndex(dY);if(o[0]!==r||o[1]!==i){let t;o[3]===Symbol.for("react.memo_cache_sentinel")?(t=new cR({id:"clouds"}),o[3]=t):t=o[3],e=[...r.slice(0,i+1),t,...r.slice(i+1)],o[0]=r,o[1]=i,o[2]=e}else e=o[2];t=e}let h=t,[m,v]=(0,b.useState)(!1);if(h.length>0&&!m&&v(!0),!m&&0===h.length)return null;let _=n?dZ:void 0;return o[4]!==h||o[5]!==a||o[6]!==_?(i=(0,g.jsx)(ab,{layers:h,parameters:_,useDevicePixels:a}),o[4]=h,o[5]=a,o[6]=_,o[7]=i):i=o[7],i});var dJ=e.i(14891),dX=e.i(129596),dQ=e.i(873325),d0=e.i(120702),d2=e.i(309340),d3=e.i(312269),d1=e.i(295315),d4=e.i(973548);e.i(583495);var d6=e.i(521953),d5=e.i(609611),d8=e.i(185669),d9=e.i(232574),d7=e.i(876792),fe=e.i(388903),ft=e.i(479747),fi=e.i(684560),fo=e.i(592009),fr=e.i(203607),fn=e.i(987001),fs=e.i(855917),fa=e.i(351088),fl=e.i(262162),fc=e.i(84237),fu=e.i(412643),fd=e.i(81446),ff=e.i(181977),fp=e.i(925704),fh=e.i(576192);function fg(){let e,t,i,o,r,n,s,a,l,c,u,d,f,p,h,m,v,_,y,x,M,E,A,I,T,R,O,k,z,B,D,F,N,V,G,W,$,H,Z=(0,w.c)(132),{_:q}=(0,eN.z)(),Y=(0,C.U)((0,e4.f)(fx)),K=(0,C.U)(fy),J=(0,S.f)(),X=(0,fh.U)(Y.regionId),Q=(0,em.d)(X?.country),ee=(0,em.d)(X?.initialCountry),{data:et}=(0,fc.y)(Q?.allianceId),ei=(0,d2.f)(),eo=(0,j.V)(),er=(0,fd.H)(d4.u.OPEN_BATTLE)&&!X?.activeBattle&&X?.country!==eo,en=(0,j._)()??"red",es=(0,C.U)(f_),ea=!!Y.regionId&&Y.regionId===es;Z[0]!==ea?(e=ea&&(0,d1.f)("positionMarkerEnabled"),Z[0]=ea,Z[1]=e):e=Z[1];let el=e,ec=X?.activeBattle?._id,eu=(0,U._)(Y.regionId),ed=eu.length,ef=eu[0];Z[2]===Symbol.for("react.memo_cache_sentinel")?(t=[],Z[2]=t):t=Z[2];let[ep,eh]=(0,b.useState)(t);Z[3]===Symbol.for("react.memo_cache_sentinel")?(i={invalidateQueryKeys:[(0,d6.f)(eH.U.userMapLoot.getMine),(0,d6.f)(eH.U.inventory.getById)]},Z[3]=i):i=Z[3];let eg=eH.U.userMapLoot.collect.useMutation((0,eH.I)(i)),e_=eg.mutate,ey=eg.isPending;Z[4]!==q||Z[5]!==e_?(o=e=>{e_({lootId:e.lootId},{onSuccess:t=>{let{quantity:i}=t;(0,e1.i)(q({id:"MuOyT2",values:{quantity:i}})),eh(t=>[...t,{...e,quantity:i}])}})},Z[4]=q,Z[5]=e_,Z[6]=o):o=Z[6];let ex=o;Z[7]!==ex||Z[8]!==ey||Z[9]!==ef?(r=e=>{if(ef&&!ey){let t;ex({lootId:ef._id,caseCode:ef.caseCode,fromPoint:{x:(t=e.currentTarget.getBoundingClientRect()).left+t.width/2,y:t.top+t.height/2}})}},Z[7]=ex,Z[8]=ey,Z[9]=ef,Z[10]=r):r=Z[10];let eb=r;Z[11]!==en||Z[12]!==ed?(n=ed>1?(0,g.jsx)(fe.f,{colorScheme:en,size:"xs",children:(0,g.jsx)(d7.f,{children:ed})}):null,Z[11]=en,Z[12]=ed,Z[13]=n):n=Z[13];let eP=n,eC=!!ef||el;Z[14]===Symbol.for("react.memo_cache_sentinel")?(s=e=>{eh(t=>t.filter(t=>t.lootId!==e))},Z[14]=s):s=Z[14];let eL=s;Z[15]!==Y||Z[16]!==K?(a=()=>{K({...Y,visible:!1})},Z[15]=Y,Z[16]=K,Z[17]=a):a=Z[17];let eM=a;Z[18]!==q?(l=q({id:"yz7wBu"}),Z[18]=q,Z[19]=l):l=Z[19],Z[20]!==eM||Z[21]!==l?(c=[{IconComponent:ew.f,onClick:eM,label:l}],Z[20]=eM,Z[21]=l,Z[22]=c):c=Z[22];let eE=c,eA=(0,P.w)(),eI=(0,C.U)(fv);Z[23]!==eM||Z[24]!==eI||Z[25]!==J||Z[26]!==eA||Z[27]!==Y.visible?(u=()=>{J&&(!eA||eI)&&Y.visible&&eM()},Z[23]=eM,Z[24]=eI,Z[25]=J,Z[26]=eA,Z[27]=Y.visible,Z[28]=u):u=Z[28],Z[29]!==eM||Z[30]!==eI||Z[31]!==eA?(d=[eA,eI,eM],Z[29]=eM,Z[30]=eI,Z[31]=eA,Z[32]=d):d=Z[32],(0,b.useEffect)(u,d);let eT=(0,b.useRef)(null),[eR,eO]=(0,b.useState)(null),ek=Y.coordinates?.join()??"",ez=eR?.key===ek?eR:void 0;Z[33]!==J||Z[34]!==Y.coordinates?(f=()=>{let e=eT.current;if(!e||!Y.coordinates)return;let[t,i]=Y.coordinates,o=window.innerWidth,r=window.innerHeight,n=e.offsetWidth,s=e.offsetHeight,a={key:Y.coordinates.join()};J?t-n/2<8?a.left=8:t+n/2>o-8?a.right=8:(a.left=t,a.transform="translateX(-50%)"):t+16+n<=o-8?a.left=t+16:t-16-n>=8?a.right=o-t+16:a.right=8,J?i-16-s>=8?a.bottom=r-i+16:i+16+s<=r-8?a.top=i+16:a.top=8:i-16>=8&&i-16+s<=r-8?a.top=i-16:i+16-s>=8?a.bottom=r-i-16:a.bottom=8,eO(e=>e&&e.key===a.key&&e.left===a.left&&e.right===a.right&&e.top===a.top&&e.bottom===a.bottom&&e.transform===a.transform?e:a)},Z[33]=J,Z[34]=Y.coordinates,Z[35]=f):f=Z[35];let ej=f;Z[36]!==ej||Z[37]!==Y.coordinates||Z[38]!==Y.visible?(p=()=>{if(!Y.visible||!Y.coordinates)return;ej();let e=eT.current;if(!e)return;window.addEventListener("resize",ej);let t="u">typeof ResizeObserver?new ResizeObserver(()=>ej()):void 0;return t?.observe(e),()=>{window.removeEventListener("resize",ej),t?.disconnect()}},Z[36]=ej,Z[37]=Y.coordinates,Z[38]=Y.visible,Z[39]=p):p=Z[39],Z[40]!==ej||Z[41]!==Y.visible?(h=[Y.visible,ej],Z[40]=ej,Z[41]=Y.visible,Z[42]=h):h=Z[42],(0,b.useLayoutEffect)(p,h),X?.country,Z[43]!==X?.country?(m=function(){return(0,g.jsx)(fu.U,{countryId:X?.country,disableTooltip:!0,disableLink:!0,size:24})},Z[43]=X?.country,Z[44]=m):m=Z[44];let eB=m;Z[45]!==X?.initialCountry?(v=()=>function(){return(0,g.jsx)(fu.U,{countryId:X?.initialCountry,disableTooltip:!0,disableLink:!0,size:24})},Z[45]=X?.initialCountry,Z[46]=v):v=Z[46],X?.initialCountry,Z[47]!==v?(_=v(),Z[47]=v,Z[48]=_):_=Z[48];let eD=_;Q?.allianceId,Z[49]!==Q?.allianceId?(y=function(){return(0,g.jsx)(fl.f,{allianceId:Q?.allianceId,disableTooltip:!0,disableLink:!0,isCircle:!0,size:24})},Z[49]=Q?.allianceId,Z[50]=y):y=Z[50];let eF=y;Z[51]!==q?(x=q({id:"uJ+Ve2"}),Z[51]=q,Z[52]=x):x=Z[52];let eV=`/region/${Y.regionId}`;Z[53]!==x||Z[54]!==eV?(M={IconComponent:fs.f,key:"region",label:x,href:eV},Z[53]=x,Z[54]=eV,Z[55]=M):M=Z[55],Z[56]!==q?(E=q({id:"JNCzPW"}),Z[56]=q,Z[57]=E):E=Z[57];let eG=`/country/${X?.country}`,eW=Q?.scheme;Z[58]!==eB||Z[59]!==E||Z[60]!==eG||Z[61]!==eW?(A={IconComponent:eB,key:"country",label:E,href:eG,colorScheme:eW},Z[58]=eB,Z[59]=E,Z[60]=eG,Z[61]=eW,Z[62]=A):A=Z[62],Z[63]!==q?(I=q({id:"ryW9bQ"}),Z[63]=q,Z[64]=I):I=Z[64],Z[65]!==q?(T=q({id:"FqnRbz"}),Z[65]=q,Z[66]=T):T=Z[66];let e$=`/country/${X?.initialCountry}`,eZ=X?.country===X?.initialCountry,eq=ee?.scheme;Z[67]!==eD||Z[68]!==I||Z[69]!==T||Z[70]!==e$||Z[71]!==eZ||Z[72]!==eq?(R={IconComponent:eD,key:"initialCountry",label:I,shortLabel:T,href:e$,isDisabled:eZ,colorScheme:eq},Z[67]=eD,Z[68]=I,Z[69]=T,Z[70]=e$,Z[71]=eZ,Z[72]=eq,Z[73]=R):R=Z[73],Z[74]!==q?(O=q({id:"eIiei4"}),Z[74]=q,Z[75]=O):O=Z[75];let eY=`/alliance/${Q?.allianceId}`,eK=!Q?.allianceId,eJ=et?.scheme;Z[76]!==eF||Z[77]!==O||Z[78]!==eY||Z[79]!==eK||Z[80]!==eJ?(k={IconComponent:eF,key:"alliance",label:O,href:eY,isDisabled:eK,colorScheme:eJ},Z[76]=eF,Z[77]=O,Z[78]=eY,Z[79]=eK,Z[80]=eJ,Z[81]=k):k=Z[81],Z[82]!==q?(z=q({id:"NWlAl9"}),Z[82]=q,Z[83]=z):z=Z[83],Z[84]!==ei||Z[85]!==eM?(B=()=>{eM(),ei.onOpen()},Z[84]=ei,Z[85]=eM,Z[86]=B):B=Z[86];let eX=!er,eQ=!er;Z[87]!==z||Z[88]!==B||Z[89]!==eX||Z[90]!==eQ?(D={IconComponent:fo.f,key:"attack",label:z,colorScheme:"red",onClick:B,isDisabled:eX,isHidden:eQ},Z[87]=z,Z[88]=B,Z[89]=eX,Z[90]=eQ,Z[91]=D):D=Z[91],Z[92]!==M||Z[93]!==A||Z[94]!==R||Z[95]!==k||Z[96]!==D?(F=[M,A,R,k,D].filter(fm),Z[92]=M,Z[93]=A,Z[94]=R,Z[95]=k,Z[96]=D,Z[97]=F):F=Z[97];let e0=F;Z[98]!==ez?(N={position:"fixed",width:"min(240px, calc(100vw - 16px))",...ez?{left:ez.left,right:ez.right,top:ez.top,bottom:ez.bottom,transform:ez.transform}:{left:0,top:0,visibility:"hidden"}},Z[98]=ez,Z[99]=N):N=Z[99];let e2=N;Z[100]!==q||Z[101]!==ec||Z[102]!==e2||Z[103]!==e0||Z[104]!==eM||Z[105]!==eb||Z[106]!==eC||Z[107]!==ey||Z[108]!==ea||Z[109]!==eP||Z[110]!==Y.coordinates||Z[111]!==Y.regionId||Z[112]!==Y.visible||Z[113]!==en||Z[114]!==ef||Z[115]!==ed||Z[116]!==X||Z[117]!==el||Z[118]!==eE?(V=Y.visible&&Y.coordinates?(0,g.jsxs)(L.f,{ref:eT,className:"_1goiuaa1",style:e2,zIndex:"modal",children:[(0,g.jsxs)(eU.f,{color:"text1",gap:2,px:2,py:2.5,rounded:"lg",bg:"popoverTransparent",boxShadow:"layout2",children:[(0,g.jsxs)(eU.f,{w:"100%",gap:1,ai:"flex-start",children:[(0,g.jsx)(e8.f,{w:"100%",pr:9,gap:1,ai:"center",children:(0,g.jsx)(eS.f,{regionId:Y.regionId,disableTooltip:!0,fs:"2xs",fw:"bold"})}),(X?.income!=null||X?.companyCount!=null||X?.employeeCount!=null)&&(0,g.jsxs)(e8.f,{gap:2,ai:"center",fs:"2xs",children:[X?.income!=null&&(0,g.jsx)(d0.f,{static:!0,title:q({id:"HcN1VZ"}),content:(0,g.jsx)(ff.U,{income:X.income}),children:(0,ff.R)(X.income.total)}),X?.companyCount!=null&&(0,g.jsx)(dJ.f,{static:!0,IconComponent:fr.f,colorScheme:"amber",title:q({id:"s2QZS6"}),description:(0,g.jsx)(eN.O,{id:"gNton+"}),children:X.companyCount}),X?.employeeCount!=null&&(0,g.jsx)(dJ.f,{static:!0,IconComponent:fn.f,colorScheme:"orange",title:q({id:"gqv5ZL"}),description:(0,g.jsx)(eN.O,{id:"nXXFDp"}),children:X.employeeCount})]})]}),ec&&(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(L.f,{w:"100%",onClick:eM,children:(0,g.jsx)(e6.f,{onMap:!0,withRegion:!1,battleId:ec,size:"2xs",disableInternalToggle:!0})}),(0,g.jsx)(d5.f,{w:"available",my:-.5})]}),(0,g.jsx)(L.f,{display:"grid",w:"100%",gap:.5,style:{gridTemplateColumns:"repeat(auto-fit, minmax(42px, 1fr))",justifyItems:"center"},children:e0.map(e=>(0,g.jsx)(ft.f,{content:e.label,display:"inline-flex",children:(0,g.jsx)(d9.f,{IconComponent:e.IconComponent,size:"md",label:e.shortLabel??e.label,showLabel:!0,href:e.isDisabled?void 0:e.href,isDisabled:e.isDisabled,colorScheme:e.colorScheme??"gray",onClick:()=>{e.onClick?e.onClick?.():eM()}})},e.key))}),eC&&(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(d5.f,{w:"available",mx:-2,my:-.5}),(0,g.jsxs)(eU.f,{w:"100%",gap:1,children:[ea&&!!ef&&(0,g.jsx)(ft.f,{w:"100%",content:q({id:"lP3fSd",values:{regionLootCount:ed}}),children:(0,g.jsxs)(ev.f,{size:"sm",w:"100%",isLoading:ey,onClick:eb,colorScheme:"yellow",children:[(0,g.jsx)(dQ.U,{itemCode:ef.caseCode,size:"4xs",disableTooltip:!0}),(0,g.jsx)(eN.O,{id:"vR1m9d"}),eP]})}),el&&(0,g.jsxs)(fe.f,{colorScheme:en,size:"xs",w:"100%",tooltipProps:{w:"100%"},children:[(0,g.jsx)(d8.f,{as:fa.default,mr:.5}),(0,g.jsx)(eN.O,{id:"056dJr"})]})]})]})]}),(0,g.jsx)(L.f,{position:"absolute",top:0,right:0,children:(0,g.jsx)(fi.N,{windowButtons:eE,shouldReverseButton:!1})})]},Y.coordinates?.join()):null,Z[100]=q,Z[101]=ec,Z[102]=e2,Z[103]=e0,Z[104]=eM,Z[105]=eb,Z[106]=eC,Z[107]=ey,Z[108]=ea,Z[109]=eP,Z[110]=Y.coordinates,Z[111]=Y.regionId,Z[112]=Y.visible,Z[113]=en,Z[114]=ef,Z[115]=ed,Z[116]=X,Z[117]=el,Z[118]=eE,Z[119]=V):V=Z[119];let e3=V;if(Z[120]!==e3?(G="u">typeof document&&(0,e7.createPortal)(e3,document.body),Z[120]=e3,Z[121]=G):G=Z[121],Z[122]!==ep){let e;Z[124]===Symbol.for("react.memo_cache_sentinel")?(e=e=>(0,g.jsx)(dX.f,{fromPoint:e.fromPoint,toId:d3.g.layoutInventoryId,quantity:e.quantity,onComplete:()=>eL(e.lootId),children:(0,g.jsx)(dQ.U,{itemCode:e.caseCode,size:"3xs",disableTooltip:!0})},e.lootId),Z[124]=e):e=Z[124],W=ep.map(e),Z[122]=ep,Z[123]=W}else W=Z[123];return Z[125]!==ei||Z[126]!==Y.regionId?($=Y.regionId&&(0,g.jsx)(fp.f,{regionId:Y.regionId,...ei}),Z[125]=ei,Z[126]=Y.regionId,Z[127]=$):$=Z[127],Z[128]!==G||Z[129]!==W||Z[130]!==$?(H=(0,g.jsxs)(g.Fragment,{children:[G,W,$]}),Z[128]=G,Z[129]=W,Z[130]=$,Z[131]=H):H=Z[131],H}function fm(e){return!e.isHidden}function fv(e){return e.displayState.chat}function f_(e){return e.me?.location}function fy(e){return e.setMapMenu}function fx(e){return e.mapMenu}var fb=e.i(649522),fw=e.i(633651),fP=e.i(665271),fC=e.i(295665),fS=e.i(866339),fL=e.i(859917);let fM=`0 1px 0 1px ${m.i.colors.gray950}, 2px 2px 14px rgba(0, 0, 0, 0.6)`,fE=(c=(l=(a=29)-12)*l+81,f=(12+(d=(-(u=2*(12*l+-81))+Math.sqrt(u*u- -(4*c*175)))/(2*c))*l).toFixed(2),p=(9+-9*d).toFixed(2),`M${a} 0 L${f} ${p} A20 20 0 1 1 ${f} -${p} Z`),fA=64,fI=34,fT={[fw.G.HIGH]:0,[fw.G.MEDIUM]:1,[fw.G.LOW]:2},fR=(e,t)=>{let i=e.rank||fw.H+1,o=t.rank||fw.H+1;return i!==o?i-o:fT[e.priority]-fT[t.priority]};function fO(e,t){return fR(e.order,t.order)}function fk(e){return e.regionLabels}function fz(e){return!!e.mapOptions.layoutInfos}function fj(e){return!!e.mapOptions.layoutBattles}function fB(e){return"globe"===e.mapOptions.projection}function fD(e){return!!e.regionSelectionState.isActive}function fF(e){return e.mapOptions.type}function fN(e){return e.mapOptions.mapBattles}function fU(e){return e.mainWindowWidth}let fV=(0,b.memo)(function(e){let t,i,o,r,n,s,a,l,c,u=(0,w.c)(29),{targets:d,right:f,isGlobe:p,isLayoutBattlesShown:h,isLayoutInfosShown:v}=e,{_:_}=(0,eN.z)(),{current:y}=(0,eI.Z)(),x=(0,H.W)();u[0]!==y?(t=()=>eg.C?tv:y?.getMap(),u[0]=y,u[1]=t):t=u[1];let P=t,C=(0,b.useId)();u[2]!==C||u[3]!==d?(i=()=>{if(eg.C)return th(C,new Map(d.map(fW)),{live:!0}),()=>th(C,null)},o=[C,d],u[2]=C,u[3]=d,u[4]=i,u[5]=o):(i=u[4],o=u[5]),(0,b.useEffect)(i,o);let S=(0,b.useRef)(null);u[6]===Symbol.for("react.memo_cache_sentinel")?(r=[],u[6]=r):r=u[6];let M=(0,b.useRef)(r);u[7]===Symbol.for("react.memo_cache_sentinel")?(n=[],u[7]=n):n=u[7];let E=(0,b.useRef)(n);u[8]===Symbol.for("react.memo_cache_sentinel")?(s={left:0,top:0,width:0,height:0,insetLeft:0,insetTop:0},u[8]=s):s=u[8];let A=(0,b.useRef)(s);if(u[9]!==P||u[10]!==p||u[11]!==h||u[12]!==v||u[13]!==d?(a=()=>{let e=P(),t=S.current;if(!e||!t)return;let i=d.length,o=new Float64Array(3*i).fill(0/0),r=new Float64Array(3*i),n=new Uint8Array(i),s=[],a=new ej.LngLat(0,0),l=(t,i)=>{let o=e._camera?.transform??e.transform;return o?.isLocationOccluded?o.isLocationOccluded(t):i<=0},c=()=>{let{left:t,top:c,width:u,height:f,insetLeft:h,insetTop:g}=A.current;if(!u||!f)return;let m=u/2,v=f/2,_=m-fI,y=v-fI;if(_<=0||y<=0)return;let x=e.getCenter(),b=e.getBearing()*Math.PI/180;s.length=0;let w=-1,P=m,C=v,S=()=>{if(eg.C){let e=tc.getState().globeDisc;w=e?.radius??1/0,e&&(P=e.x-t,C=e.y-c);return}let i=x.lat*Math.PI/180,o=0,r=Math.PI/2,n=e=>{let t=Math.asin(Math.sin(i+e));a.lng=0>Math.cos(i+e)?x.lng+180:x.lng,a.lat=180*t/Math.PI};for(let e=0;e<12;e++){let e=(o+r)/2;n(e),l(a,Math.cos(e))?r=e:o=e}n(o);let s=e.project(a),u=e.project(x);P=u.x-t,C=u.y-c,w=Math.hypot(s.x-u.x,s.y-u.y)};for(let o=0;o<i;o++){let i=d[o].lngLat,h=0,g=0,L=m,M=v,E=1/0,A=!1;if(p){let e=x.lat*Math.PI/180,t=i.lat*Math.PI/180,o=(i.lng-x.lng)*Math.PI/180,r=Math.cos(t);if(A=l(i,Math.sin(e)*Math.sin(t)+Math.cos(e)*r*Math.cos(o))){let i=Math.atan2(Math.sin(o)*r,Math.cos(e)*Math.sin(t)-Math.sin(e)*r*Math.cos(o))-b;h=Math.sin(i),g=-Math.cos(i),w<0&&S(),L=P,M=C,E=w+20+6}}if(!A){a.lng=i.lng+360*Math.round((x.lng-i.lng)/360),a.lat=i.lat;let r=e.project(a);if(Number.isNaN(r.x)){n[o]=0;continue}let s=r.x-t,l=r.y-c;if(s>=0&&s<=u&&l>=0&&l<=f){n[o]=0;continue}h=s-m,g=l-v}(Math.abs(L-m)>_||Math.abs(M-v)>y)&&(L=m,M=v);let I=0===h?1/0:((h>0?m+_:m-_)-L)/h,T=0===g?1/0:((g>0?v+y:v-y)-M)/g,R=I<T?I:T,O=Math.hypot(h,g);O*R>E&&(R=E/O);let k=3*o;r[k]=L+h*R,r[k+1]=M+g*R,r[k+2]=Math.atan2(g,h),n[o]=1,s.push(o)}if(s.length>1){s.sort((e,t)=>r[3*e+2]-r[3*t+2]);for(let e=1;e<s.length;e++){let t=3*s[e-1],i=3*s[e],o=r[i]-r[t],n=r[i+1]-r[t+1],a=Math.hypot(o,n);a>=44||(a<.01?(o=-Math.sin(r[i+2]),n=Math.cos(r[i+2])):(o/=a,n/=a),r[i]=Math.min(m+_,Math.max(m-_,r[t]+44*o)),r[i+1]=Math.min(v+y,Math.max(v-y,r[t+1]+44*n)))}}for(let e=0;e<i;e++){let t=M.current[e],i=E.current[e];if(!t||!i)continue;let s=3*e;if(!n[e]){Number.isNaN(o[s])||(o[s]=0/0,t.style.opacity="0",t.style.pointerEvents="none");continue}let a=Number.isNaN(o[s]);!(!a&&.5>Math.abs(r[s]-o[s])&&.5>Math.abs(r[s+1]-o[s+1])&&.01>Math.abs(r[s+2]-o[s+2]))&&(o[s]=r[s],o[s+1]=r[s+1],o[s+2]=r[s+2],t.style.transform=`translate3d(${Math.round(h+r[s]-20)}px,${Math.round(g+r[s+1]-20)}px,0)`,i.style.transform=`rotate(${r[s+2].toFixed(3)}rad)`,a&&(t.style.opacity="1",t.style.pointerEvents="auto"))}},u=!1,f=()=>{u=!0},g=()=>{u&&(u=!1,c())},m=document.getElementById(fb.f.leftIcons),_=document.getElementById(fb.f.rightIcons),y=h?document.getElementById(fb.f.battles):null,x=v?document.getElementById(fb.f.infos):null,b=()=>{let e=t.getBoundingClientRect(),i=m?Math.max(0,m.getBoundingClientRect().right-e.left):0,r=_?Math.max(0,e.right-_.getBoundingClientRect().left):0,n=y?Math.max(0,e.bottom-y.getBoundingClientRect().top-Number.parseFloat(getComputedStyle(y).paddingTop)):0,s=0;if(x){let t=x.getBoundingClientRect(),i=getComputedStyle(x),o=Number.parseFloat(i.paddingTop),r=Number.parseFloat(i.paddingBottom);t.height-o-r>0&&(s=Math.max(0,t.bottom-r-e.top))}A.current={left:t.offsetLeft+i,top:t.offsetTop+s,width:Math.max(0,t.clientWidth-i-r),height:Math.max(0,t.clientHeight-s-n),insetLeft:i,insetTop:s},o.fill(0/0),c()},w=new ResizeObserver(b);return w.observe(t),m&&w.observe(m),_&&w.observe(_),y&&w.observe(y),x&&w.observe(x),b(),e.on("move",f),e.on("resize",f),e.on("render",g),()=>{w.disconnect(),e.off("move",f),e.off("resize",f),e.off("render",g)}},u[9]=P,u[10]=p,u[11]=h,u[12]=v,u[13]=d,u[14]=a):a=u[14],u[15]!==p||u[16]!==h||u[17]!==v||u[18]!==y||u[19]!==d?(l=[y,d,p,h,v],u[15]=p,u[16]=h,u[17]=v,u[18]=y,u[19]=d,u[20]=l):l=u[20],(0,b.useEffect)(a,l),u[21]!==_||u[22]!==x||u[23]!==P||u[24]!==f||u[25]!==d){let e;u[27]!==f?(e={left:0,right:f,top:`calc(env(safe-area-inset-top) + ${fC.f.layoutTopSpace}px)`,bottom:`calc(env(safe-area-inset-bottom) + ${fC.f.layoutBottomSpace}px)`,transition:"right 0.3s ease-in-out"},u[27]=f,u[28]=e):e=u[28],c=(0,g.jsx)(L.f,{ref:S,position:"absolute",pointerEvents:"none",style:e,children:d.map((e,t)=>{let i=fS.f[e.order.priority].colorScheme,o=m.i.colors[`${i}550`];return(0,g.jsx)(L.f,{"data-map-ui":"",ref:e=>{M.current[t]=e},position:"absolute",style:{left:0,top:0,width:40,height:40,opacity:0,pointerEvents:"none",willChange:"transform",transition:"opacity 0.15s ease-out"},children:(0,g.jsxs)(fP.f,{as:"button",type:"button","aria-label":_({id:"4LGuw2"}),onClick:()=>(e=>{let t=P();if(!t)return;let{left:i,top:o,width:r,height:n}=A.current,s=t.getContainer();t.flyTo({center:e.lngLat,zoom:(0,H.j)(Math.max((0,H.u)(t,x),V.Z[eh.f.REGION]),e.lngLat.lat,x),offset:[i+r/2-s.clientWidth/2,o+n/2-s.clientHeight/2],essential:!0})})(e),position:"absolute",rounded:"full",style:{inset:0,padding:0,border:"none",background:"none"},children:[(0,g.jsx)(L.f,{position:"absolute",rounded:"full",pointerEvents:"none",style:{inset:0,boxShadow:fM}}),(0,g.jsx)(L.f,{ref:e=>{E.current[t]=e},position:"absolute",pointerEvents:"none",style:{inset:0,willChange:"transform"},children:(0,g.jsx)("svg",{width:fA,height:fA,viewBox:`${-fA/2} ${-fA/2} ${fA} ${fA}`,style:{position:"absolute",left:(40-fA)/2,top:(40-fA)/2},"aria-hidden":"true",children:(0,g.jsx)("path",{d:fE,fill:o,stroke:m.i.colors.gray950,strokeWidth:2,strokeLinejoin:"round",paintOrder:"stroke"})})}),(0,g.jsxs)(eU.f,{position:"absolute",gap:"0.1rem",ai:"center",jc:"center",rounded:"full",pointerEvents:"none",style:{inset:1,background:m.i.colors[`${i}950`]},children:[e.order.mu?(0,g.jsx)(fL.f,{muId:e.order.mu,size:14,disableTooltip:!0,disableLink:!0}):(0,g.jsx)(fu.U,{countryId:e.order.country,size:"sm",disableTooltip:!0,disableLink:!0}),!!e.order.rank&&(0,g.jsxs)(ex.f,{fw:"extraBold",fs:"xs",lh:"sm",color:`${i}Text`,children:["#",e.order.rank]})]})]})},e.battleId)})}),u[21]=_,u[22]=x,u[23]=P,u[24]=f,u[25]=d,u[26]=c}else c=u[26];return c}),fG=(0,b.memo)(function(){let e,t=(0,w.c)(6),i=(0,j.t)(),o=(0,S.f)(),r=(0,P.w)(),n=(0,C.U)(fU),s=(0,C.U)(fN),a=(0,C.U)(fF),l=(0,C.U)(fD),c=(0,C.U)(fB),u=(0,C.U)(fj),d=(0,C.U)(fz),f=function(){let e,t,i=(0,w.c)(6),o=!!(0,j.t)();i[0]!==o?(e={enabled:o},i[0]=o,i[1]=e):e=i[1];let{data:r}=eH.U.battleOrder.getActiveOrders.useQuery(void 0,e),n=(0,W.p)(fk);t:{let e;if(!r?.length||!n){let e;i[2]===Symbol.for("react.memo_cache_sentinel")?(e=[],i[2]=e):e=i[2],t=e;break t}if(i[3]!==r||i[4]!==n){let t=new Map;for(let e of r){let i=String(e.battle),o=t.get(i);(!o||0>fR(e,o))&&t.set(i,e)}let o=[];for(let e of n.features){let i=e.properties;if(!i.activeBattleId||!i.position)continue;let r=t.get(i.activeBattleId);r&&o.push({battleId:i.activeBattleId,lngLat:new ej.LngLat(i.position[0],i.position[1]),order:r})}o.sort(fO),e=o.slice(0,8),i[3]=r,i[4]=n,i[5]=e}else e=i[5];t=e}return t}();if(!(i&&s&&("default"===a||"alliance"===a)&&!l&&(!o||r)&&f.length>0))return null;let p=o||r?0:n;return t[0]!==c||t[1]!==u||t[2]!==d||t[3]!==p||t[4]!==f?(e=(0,g.jsx)(fV,{targets:f,right:p,isGlobe:c,isLayoutBattlesShown:u,isLayoutInfosShown:d}),t[0]=c,t[1]=u,t[2]=d,t[3]=p,t[4]=f,t[5]=e):e=t[5],e});function fW(e){let{lngLat:t}=e;return[tg(t.lng,t.lat),[t.lng,t.lat]]}let f$="mapPerfHud",fH={fps:0,worstMs:0,jank:0,tiles:0},fZ=()=>{try{let e=new URLSearchParams(window.location.search).get("perf");if("1"===e)return window.localStorage.setItem(f$,"1"),!0;if("0"===e)return window.localStorage.removeItem(f$),!1;return"1"===window.localStorage.getItem(f$)}catch{return!1}};function fq(){let{current:e}=(0,eI.Z)(),[t]=(0,b.useState)(fZ),[i,o]=(0,b.useState)(fH);if((0,b.useEffect)(()=>{let i,r,n,s=e?.getMap();if(!s||(t&&(window.__map=s),!t))return;let a=0,l=0,c=0,u=performance.now(),d=0,f=()=>{let e=performance.now(),t=e-u;u=e,a++,t>l&&(l=t),t>50&&c++},p=()=>{void 0===i&&(i=performance.now(),d=0)},h=()=>{d++},g=()=>{void 0!==i&&(r=Math.round(performance.now()-i),n=d,i=void 0)};s.on("render",f),s.on("dataloading",p),s.on("sourcedata",h),s.on("idle",g);let m=setInterval(()=>{let e;o({fps:a,worstMs:Math.round(l),jank:c,tiles:(e=>{try{let t=e.style?.tileManagers;if(!t)return -1;let i=0;for(let e of Object.keys(t))i+=Object.keys(t[e]?._tiles??{}).length;return i}catch{return -1}})(s),settleMs:r,settleEvents:n,heapMb:(e=performance.memory)?Math.round(e.usedJSHeapSize/1048576):void 0}),a=0,l=0,c=0},1e3);return()=>{clearInterval(m),s.off("render",f),s.off("dataloading",p),s.off("sourcedata",h),s.off("idle",g)}},[e,t]),!t)return null;let r=["map perf   ?perf=0 to hide",`fps    ${i.fps||"idle"}`,`worst  ${i.worstMs}ms   jank ${i.jank}`,`tiles  ${i.tiles<0?"-":i.tiles}`,`settle ${i.settleMs??"-"}ms / ${i.settleEvents??"-"} evt`,`heap   ${i.heapMb??"-"}MB`];return(0,g.jsx)(L.f,{style:{position:"fixed",top:8,left:8,zIndex:999999,pointerEvents:"none",fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",fontSize:11,lineHeight:1.35,color:"#fff",background:"rgba(0,0,0,0.65)",padding:"6px 8px",borderRadius:4,whiteSpace:"pre"},children:r.join("\n")})}function fY(e){return e.layer.id===$.G}function fK(e){return e.shifts[$.q.id]??0}let fJ=(0,b.memo)(function(){let e,t,i,o,r,n,s,a,l=(0,w.c)(17),c=(0,j.t)(),{current:u}=(0,eI.Z)(),d=(0,U.M)(),f=(0,U.J)(),p=(0,H.Z)(fK);l[0]!==p?(e=(0,H.Y)($.q,p),l[0]=p,l[1]=e):e=l[1];let h=e;l[2]!==f?(t=e=>{let t=e.features?.find(fY);if(!t)return;let i=e.target.getCanvas().getBoundingClientRect(),o=(0,U.a)({regionId:t.properties.regionId},i.left+e.point.x,i.top+e.point.y,{isContextMenu:!0});o&&f(o)},l[2]=f,l[3]=t):t=l[3];let m=t;return(l[4]!==m||l[5]!==u?(i=()=>{let e=u?.getMap();if(e)return e.on("click",$.G,m),()=>{e.off("click",$.G,m)}},o=[u,m],l[4]=m,l[5]=u,l[6]=i,l[7]=o):(i=l[6],o=l[7]),(0,b.useEffect)(i,o),c)?(l[8]!==d?(r=(0,$.p)(d),l[8]=d,l[9]=r):r=l[9],l[10]!==r?(n=(0,g.jsx)(_.f,{...r}),l[10]=r,l[11]=n):n=l[11],l[12]!==h?(s=(0,g.jsx)(eA.f,{...h}),l[12]=h,l[13]=s):s=l[13],l[14]!==n||l[15]!==s?(a=(0,g.jsxs)(g.Fragment,{children:[n,s]}),l[14]=n,l[15]=s,l[16]=a):a=l[16],a):null});var fX=e.i(590078);let fQ=Math.PI/180,f0=(e,t)=>.75*Math.max(e,t),f2=(e,t,i)=>Math.min(Math.PI,Math.hypot(e,t)/2/i),f3={rx:0,ry:1,rz:0,ux:0,uy:0,uz:1,fx:-1,fy:0,fz:0},f1=(h=(0,fX.default)(V.t.globeHalo),[[0,0],[.32,.3],[.4,1],[.5,.36],[.68,.11],[1,0]].map(([e,t])=>[e,h.alpha(.65*t).string()])),f4=(0,b.memo)(function({density:e=1,speed:t=0,color:i="rgba(255,255,255,0.9)",mapRef:o}){let r=(0,b.useRef)(null),n=(0,b.useRef)([]);return(0,b.useEffect)(()=>{let s=r.current;if(!s)return;let a=s.getContext("2d",{alpha:!1,desynchronized:!0});if(!a)return;let l={background:null,halo:null,buckets:Array.from({length:16},()=>[])},c=null,u=null,d=null,f=!1,p=f0(window.innerWidth,window.innerHeight),h=e=>{var r,s,c,u,d;let f,h,g,m,v,_,y,x,b,w,P,C,S,L,M,E,A,I,{innerWidth:T,innerHeight:R}=window,O=o?.current?.getMap?.()??null,k=O?.getCenter();if(!function(e,t,i,o,r,n,s,a,l,c){e.fillStyle=function(e,t,i,o){let r=o.background;if(r&&r.width===t&&r.height===i)return r.gradient;let n=t/2,s=i/2,a=e.createRadialGradient(n,s,0,n,s,Math.hypot(n,s));return a.addColorStop(0,V.t.globeBackgroundInner),a.addColorStop(1,V.t.globeBackgroundOuter),o.background={width:t,height:i,gradient:a},a}(e,t,i,c),e.fillRect(0,0,t,i);let u=t/2,d=i/2,f=Math.cos(f2(t,i,l)),{buckets:p}=c;for(let e of p)e.length=0;for(let e of o){let o=e.x*a.fx+e.y*a.fy+e.z*a.fz;if(o<=f)continue;let r=e.x*a.rx+e.y*a.ry+e.z*a.rz,c=e.x*a.ux+e.y*a.uy+e.z*a.uz,h=Math.sqrt(r*r+c*c),g=h>1e-6?Math.atan2(h,o)*l/h:0,m=u+r*g,v=d-c*g;if(m<-2||m>t+2||v<-2||v>i+2)continue;let _=s>0?.5+.5*Math.sin(e.phase+n/1e3*s):1;p[Math.min(15,16*Math.min(1,Math.max(0,e.baseAlpha*_))|0)].push(m,v,e.radius)}e.fillStyle=r;for(let t=0;t<16;t++){let i=p[t];if(0!==i.length){e.globalAlpha=(t+.5)/16,e.beginPath();for(let t=0;t<i.length;t+=3){let o=i[t+2];e.moveTo(i[t]+o,i[t+1]),e.arc(i[t],i[t+1],o,0,2*Math.PI)}e.fill()}}e.globalAlpha=1}(a,T,R,n.current,i,e,t,k&&O?(r=k.lng,s=k.lat,c=O.getBearing(),f=r*fQ*.25,h=s*fQ*.25,g=c*fQ*.25,v=-(m=Math.cos(h))*Math.cos(f),_=-m*Math.sin(f),y=-Math.sin(h),(w=Math.hypot(x=_,b=-v))<1e-6?(x=0,b=1):(x/=w,b/=w),P=b*y,C=-x*y,S=x*_-b*v,{rx:x*(L=Math.cos(g))-P*(M=Math.sin(g)),ry:b*L-C*M,rz:-S*M,ux:P*L+x*M,uy:C*L+b*M,uz:S*L,fx:v,fy:_,fz:y}):f3,p,l),!O||!k)return;let z=function(e,t){try{let i=512*2**e.getZoom(),o=e.getCanvas()?.clientHeight,r=e.getVerticalFieldOfView()*fQ,n=o&&r>0?.5/Math.tan(r/2)*o:0/0;if(!Number.isFinite(n)||n<=0)return null;let s=Math.min(Math.abs(t),85.051129),a=i/(2*Math.PI)/Math.cos(s*fQ);if(!Number.isFinite(a)||a<=0)return null;let l=n+a;return n*a/Math.sqrt(l*l-a*a)}catch{return null}}(O,k.lat);if(null===z)return;let j=O.project(k);u=j.x,d=j.y,A=.8*(E=Math.round(4*z)/4),!((I=1.3*E)>A)||A>=Math.max(Math.hypot(u,d),Math.hypot(T-u,d),Math.hypot(u,R-d),Math.hypot(T-u,R-d))||(a.save(),a.globalCompositeOperation="lighter",a.translate(u,d),a.fillStyle=function(e,t,i){let o=i.halo;if(o&&o.radius===t)return o.gradient;let r=e.createRadialGradient(0,0,.8*t,0,0,1.3*t);for(let[e,t]of f1)r.addColorStop(e,t);return i.halo={radius:t,gradient:r},r}(a,E,l),a.beginPath(),a.arc(0,0,I,0,2*Math.PI),a.moveTo(A,0),a.arc(0,0,A,0,2*Math.PI,!0),a.fill(),a.restore())},g=()=>{f||null!==u||(u=requestAnimationFrame(e=>{u=null,h(e)}))},m=()=>{let t=Math.min(1.5,window.devicePixelRatio||1),{innerWidth:i,innerHeight:o}=window;s.width=Math.floor(i*t),s.height=Math.floor(o*t),s.style.width=`${i}px`,s.style.height=`${o}px`,a.setTransform(t,0,0,t,0,0),p=f0(i,o),n.current=function(e,t,i,o){let r=Math.min(2e3,Math.ceil(Math.max(50,Math.floor(e*t/1e4*i))/Math.max((1-Math.cos(f2(e,t,o)))/2,.01))),n=[];for(let e=0;e<r;e++){let e=2*Math.random()-1,t=Math.sqrt(Math.max(0,1-e*e)),i=Math.random()*Math.PI*2;n.push({x:t*Math.cos(i),y:t*Math.sin(i),z:e,radius:1.2*Math.random()+.2,baseAlpha:.6*Math.random()+.2,phase:Math.random()*Math.PI*2})}return n}(i,o,e,p),h(0)};m(),window.addEventListener("resize",m);let v=0,_=null,y=()=>{if(d=null,f)return;let e=o?.current?.getMap?.();if(!e){if(++v>600)return;d=requestAnimationFrame(y);return}_=e,e.on("move",g),g()};o&&t<=0&&y();let x=e=>{f||(h(e),c=requestAnimationFrame(x))};return t>0&&(c=requestAnimationFrame(x)),()=>{f=!0,c&&cancelAnimationFrame(c),u&&cancelAnimationFrame(u),d&&cancelAnimationFrame(d),_?.off("move",g),window.removeEventListener("resize",m)}},[e,t,i,o]),(0,g.jsx)(L.f,{as:"canvas",ref:r,style:{background:V.t.globeBackground,position:"fixed",top:0,left:0,width:"100vw",height:"100vh",zIndex:0,pointerEvents:"none"}})});var f6=e.i(703112);let f5=(0,x.default)(()=>e.A(253398),{loadableGenerated:{modules:[53023]},ssr:!1}),f8=(0,x.default)(()=>e.A(253398).then(e=>e.NativeCurvedCountryLabels),{loadableGenerated:{modules:[53023]},ssr:!1});ej.setWorkerUrl(`/maplibre-gl-worker.mjs?v=${ej.getVersion()}`);let f9=new WeakMap,f7={type:"FeatureCollection",features:[]},pe={version:8,sources:{},layers:[],glyphs:(0,G.r)("{fontstack}","{range}")},pt=`${y.S}/map/sprite`,pi={low:2,medium:1,high:.375},po=["region-fill","battle-marker"];e.s(["default",0,function(){let e=(0,W.J)(),t=(0,U.V)("graticule"),i=(0,U.J)(),o=(0,b.useRef)(null),r=(0,C.U)((0,e4.f)(e=>e.mapMenu)),n=(0,C.U)(e=>e.setMapMenu),s=(0,C.U)((0,e4.f)(e=>e.mapOptions)),a=(0,C.U)(e=>e.setMapRef),l=(0,C.U)(e=>e.zoomToRegionId),c=(0,C.U)(e=>e.zoomToRegionDuration),u=(0,C.U)(e=>e.zoomToRegionZoomOffset),d=(0,C.U)(e=>e.setZoomToRegionId),f=(0,C.U)((0,e4.f)(e=>e.regionSelectionState)),p=(0,C.U)(e=>e.selectedCountryId),h=(0,C.U)(e=>e.selectedRegionId),y=(0,b.useMemo)(()=>{let e=pt.startsWith("http")?"":window.location.origin;return{...pe,sprite:`${e}${pt}?v=71`}},[]),x=(0,b.useMemo)(()=>(function(e=3){return Math.min(window.devicePixelRatio||1,e)})(s.mapPixelRatio),[s.mapPixelRatio]);(0,b.useEffect)(()=>{let e=o.current?.getMap();e&&e.getPixelRatio()!==x&&e.setPixelRatio(x)},[x]),(0,b.useEffect)(()=>{let e=o.current?.getMap();if(e?.style)for(let t of Object.values(G.i)){let i=e.getSource(t)?._options;i?.data!==void 0&&(i.data=void 0)}});let P=(0,e3.f)(),S=(0,W.n)(e=>((e,t)=>{if(!t)return 0;let i=f9.get(t)??new Map;f9.set(t,i);let o=i.get(e);return void 0===o&&(o=(0,G.z)(e,t.features),i.set(e,o)),o})(s.type,e.model?.regions)),M=(0,b.useMemo)(()=>(0,G.E)({mapType:s.type,isSelecting:!!f.isActive,selectableRegionIds:f.selectableRegionIds??[],isFinger:P,overlayMax:S}),[s.type,f.isActive,f.selectableRegionIds,P,S]),[E,A]=(0,b.useState)(0),I=(0,b.useCallback)(()=>{A(e=>e+1)},[]),R=pi[s.mapShapeDetail??"high"],O=`${E}:${R}`,{_:k}=(0,eN.z)(),[z,B]=(0,b.useState)(!1),D=(0,b.useRef)(0),F=(0,b.useCallback)(e=>{console.error("Map GL program failed to build:",e);let{mapOptions:t,setMapOptions:i}=C.U.getState();if("globe"===t.projection)i({projection:"mercator"}),(0,e1.$)(k({id:"3zm45s"}),k({id:"8Ga40i"}));else if(D.current+=1,D.current>1)return void B(!0);I()},[I,k]),N=(0,b.useCallback)(e=>{console.error(e.error),!e.target&&eG(e.error)&&B(!0)},[]),Z=(0,b.useMemo)(()=>{let e={};try{e=(0,V.T)(JSON.parse(ez.f.get("mapViewState")||"{}"))}catch{}return{...V.K,...e,pitch:e.pitch||V.K.pitch,bearing:0}},[O]),Y=(0,j.V)(),K=(0,em.d)(Y)?.scheme,J=(0,U.K)(),X=f6.f&&!!s.curvedCountryLabels&&"default"===s.type,Q=K?m.I.colors[`${K}400`]:m.I.colors.red400,ee=f?.selectedRegionId||h,et=(0,W.n)((0,e4.f)(e=>{let t=e.model;if(!t)return[];if(ee){let e=t.regionIndex.get(ee);return void 0===e?[]:[t.regions.features[e]]}return p?t.countries.features.filter(e=>e.properties?.countryId===p):[]})),ei=(0,b.useMemo)(()=>et.length?{type:"FeatureCollection",features:et}:f7,[et]),eo=(0,W.n)(e=>e.loadId),er=(0,W.n)(e=>e.resync),en=`${eo}:${er}:${O}`,es=(0,W.m)(en,e=>e),ea=!!s.hideInnerCountries,el=(0,W.m)(`${en}:${ea}`,e=>ea?void 0:e.innerCountries)??f7,ec=(0,U.R)(en,!eg.C),eu=(0,b.useMemo)(()=>es&&!eg.C?(0,$.o)({geoData:es,innerCountries:el,graticule:t,selectedFeatures:ei,regionLabelData:ec,shapeTolerance:R}):[],[es,el,t,ei,ec,R]),ef=(0,b.useMemo)(()=>(0,$.r)({mapOptions:s,regionFillPaint:M,myCountryId:Y,myCountryLineColor:Q,selectedCountryId:p,countryLabelTextField:J,curvedCountryNames:X}),[s,M,Y,Q,p,J,X]),ep=(()=>{let e,t=(0,w.c)(8),i=(0,W.J)(),o=(0,C.U)(dD),r=(0,C.U)(dF),n=(0,C.U)(dN),{neighborsPoints:s}=(0,U.L)();t:try{let a,l,c;if(!i||r&&n){e=dk;break t}t[0]!==o?(a="globe"===o?[new dR({id:dz,data:dj,stroked:!1,filled:!0,pickable:!1,wrapLongitude:!0,parameters:dB})]:[],t[0]=o,t[1]=a):a=t[1],t[2]!==r||t[3]!==s?(l=r?[]:[new cN({id:"neighbor-lines",data:s||[],wrapLongitude:!0,getSourcePosition:dU,getTargetPosition:dV,getSourceColor:dG,getTargetColor:dW,getWidth:3,...V.m,parameters:dO})],t[2]=r,t[3]=s,t[4]=l):l=t[4],t[5]!==a||t[6]!==l?(c=[...a,...l],t[5]=a,t[6]=l,t[7]=c):c=t[7],e=c}catch(t){console.warn("Error in useDeckLayers:",t),e=dk}return e})(),ev=(()=>{try{let e=(0,W.p)(e=>e.attackLines),t=(0,C.U)(e=>e.mapOptions?.hideArcs);return(0,b.useMemo)(()=>!e||t?dk:[new cN({wrapLongitude:!0,id:"attack-lines",beforeId:G.x,data:e||[],getSourcePosition:e=>e?.from||[0,0],getTargetPosition:e=>e?.to||[0,0],getWidth:5,getHeight:.5,getSourceColor:V.G.attackLineGradient1,getTargetColor:V.G.attackLineGradient2,updateTriggers:{getSourceColor:e,getTargetColor:e},...V.m,parameters:dO})],[e,t])}catch(e){return console.warn("Error in useAttackArcLayers:",e),dk}})(),e_=(0,b.useMemo)(()=>[...ep,...ev],[ep,ev]);(0,b.useEffect)(()=>{try{let e=o.current,t="function"==typeof e?.getMap?e.getMap():e;if(!t)return;"globe"!==s.projection?t?.setPitch?.(V.K.pitch):t?.setPitch?.(0)}catch(e){console.warn("Error setting map pitch:",e)}},[s.projection]);let ey=(0,b.useCallback)(e=>{(0,V.g)(e.viewState)&&ez.f.set("mapViewState",JSON.stringify(e.viewState))},[]),ex=q.a&&"globe"===s.projection,eb=(0,b.useMemo)(()=>({longitude:Z.longitude,latitude:Z.latitude,zoom:Z.zoom,pitch:ex?0:Z.pitch,bearing:Z.bearing,minZoom:1,maxZoom:V.Z[eh.f.CLOSE_UP],maxPitch:60*!ex}),[Z,ex]);(0,b.useEffect)(()=>{if(!eg.C)return;let e=(0,q.H)(),t=(0,q.U)(e=>{"error"===e.type?console.error("Native map failed to load:",e.message):"cameraEnd"===e.type&&(0,V.g)(e.camera)&&ez.f.set("mapViewState",JSON.stringify({...e.camera,padding:V.K.padding}))});return()=>{e(),t()}},[]);let ew=(0,b.useRef)(!1),eP=(0,b.useRef)(null),eC=(0,b.useCallback)(()=>{ew.current=!0,eP.current&&(clearTimeout(eP.current),eP.current=null),r.visible&&n({...r,visible:!1})},[r,n]),eS=(0,b.useCallback)(()=>{eP.current&&clearTimeout(eP.current),eP.current=setTimeout(()=>{ew.current=!1,eP.current=null},50)},[]);(0,b.useEffect)(()=>()=>{eP.current&&clearTimeout(eP.current)},[]);let eM=(0,b.useCallback)(e=>{if(ew.current)return;let t=e.features?.[0];if(t?.layer.id!=="region-fill")return;let o=e.target.getCanvas().getBoundingClientRect(),r=(0,U.a)(t.properties??{},o.left+e.point.x,o.top+e.point.y,{isContextMenu:!0});r&&i(r)},[i]),eE=(0,b.useCallback)(e=>{if(ew.current||e.target.getLayer($.G)&&e.target.queryRenderedFeatures(e.point,{layers:[$.G]}).length)return;let t=e.features?.[0];if(t?.layer.id!=="region-fill")return;let o=e.target.getCanvas().getBoundingClientRect(),r=(0,U.a)(t.properties??{},o.left+e.point.x,o.top+e.point.y);r&&i(r)},[i]),eA=(0,b.useRef)(null),eI=(0,b.useCallback)((e,t)=>{eA.current!==t&&(eA.current&&e.setFeatureState({source:G.i.regions,id:eA.current},{hover:!1}),t&&e.setFeatureState({source:G.i.regions,id:t},{hover:!0}),eA.current=t,e.getCanvas().style.cursor=t?"pointer":"")},[]),eT=(0,b.useCallback)(e=>{if(P)return;let t=e.features?.find(e=>"region-fill"===e.layer.id),i=t?.properties?.regionId??null;eI(e.target,i)},[P,eI]),eR=(0,b.useCallback)(e=>{eI(e.target,null)},[eI]);(0,b.useEffect)(()=>(eg.C&&(o.current=q.g),a(o),()=>C.U.setState({mapRef:void 0})),[a]),(0,b.useEffect)(()=>{try{let e=W.n.getState().model?.regions;if(!l||!o.current||!e)return;let t=e.features.find(e=>e.properties?.regionId===l);if(!t)return;let i=function(e){if(!e)return null;let t=1/0,i=1/0,o=-1/0,r=-1/0,n=e=>{if("number"==typeof e?.[0]&&"number"==typeof e?.[1]){var s,a;return void(s=e[0],a=e[1],s<t&&(t=s),a<i&&(i=a),s>o&&(o=s),a>r&&(r=a))}if(Array.isArray(e))for(let t of e)n(t)};switch(e.type){case"Point":case"MultiPoint":case"LineString":case"MultiLineString":case"Polygon":case"MultiPolygon":n(e.coordinates);break;case"GeometryCollection":for(let t of e.geometries??[])n(t.coordinates);break;default:return null}return 1/0===t||1/0===i||-1/0===o||-1/0===r?null:[t,i,o,r]}(t.geometry),r=c??2e3,n=u??0,s=(0,H.n)(C.U.getState().mapOptions.projection),a={padding:{top:40,bottom:40,left:40,right:40},duration:r,maxZoom:(0,H.j)(V.Z[eh.f.REGION]+n,i?(i[1]+i[3])/2:0,s)},f=o.current;if(i){if("function"==typeof f.fitBounds)f.fitBounds([[i[0],i[1]],[i[2],i[3]]],a);else if("function"==typeof f.getMap){let e=f.getMap?.();e?.fitBounds([[i[0],i[1]],[i[2],i[3]]],a)}}else if(t.properties?.position){let[e,i]=t.properties.position;f.easeTo?.({center:[e,i],zoom:(0,H.j)(V.Z[eh.f.COUNTRY]+n,i,s),duration:r})}d(void 0)}catch(e){console.warn("Failed to zoom using zoomToRegionId:",e)}},[l]);let eO=eg.C&&!!f.isActive;if((0,b.useEffect)(()=>{if(eO)return document.body.style.visibility="hidden",()=>{document.body.style.visibility=""}},[eO]),!e)return null;let eB={position:"fixed",left:0,right:0,top:0,bottom:0,zIndex:f.isActive?99999:void 0,...eO&&{visibility:"visible"}};return eg.C?(0,g.jsxs)(L.f,{"data-map-surface":!0,style:eB,children:[(0,g.jsx)(eX,{mapRef:o}),X&&(0,g.jsx)(f8,{globe:"globe"===s.projection,startLatitude:eb.latitude}),(0,g.jsx)(ed,{baseStyle:y,layers:ef,selectedFeatures:ei,shapeTolerance:R,camera:eb,globe:"globe"===s.projection,clouds:!s.hideClouds,curvedLabels:X}),(0,g.jsx)(tW,{}),(0,g.jsx)(fG,{}),(0,g.jsx)(fg,{}),(0,g.jsx)(T,{}),(0,g.jsx)(eL,{})]}):(0,g.jsxs)(L.f,{"data-map-surface":!0,style:eB,children:[(0,g.jsx)(eX,{mapRef:o}),"globe"===s.projection&&(0,g.jsx)(f4,{mapRef:o},O),(0,g.jsx)(eW,{resetKey:E,onReset:I,isGpuUnusable:z,children:(0,g.jsxs)(v.k,{id:"map",pitchWithRotate:!1,pixelRatio:x,fadeDuration:300,mapLib:ej,ref:o,projection:s.projection,attributionControl:!1,style:{background:"globe"===s.projection?"transparent":V.t.waterGradient,fontFamily:"inherit",lineHeight:m.i.lineHeights.base,height:"100%"},maplibreLogo:!1,mapStyle:y,maxZoom:V.Z[eh.f.CLOSE_UP],minZoom:1,initialViewState:Z,doubleClickZoom:!1,onDragStart:eC,onDragEnd:eS,onMoveEnd:ey,onContextMenu:eM,onClick:eE,onMouseMove:eT,onMouseLeave:eR,onError:N,interactiveLayerIds:po,maxPitch:60*("globe"!==s.projection),children:[(0,g.jsx)(e2,{onFailure:F}),(0,g.jsx)(eD,{onLost:I}),(0,g.jsx)(eF,{}),eu.map(e=>(0,g.jsx)(_.f,{...e},e.id)),(0,g.jsx)(ek,{layers:ef,globe:"globe"===s.projection}),X&&(0,g.jsx)(f5,{}),(0,g.jsx)(tW,{}),(0,g.jsx)(fJ,{}),(0,g.jsx)(dK,{layers:e_,globe:"globe"===s.projection,clouds:!s.hideClouds,pixelRatio:x}),(0,g.jsx)(fG,{}),(0,g.jsx)(eL,{}),(0,g.jsx)(fg,{}),(0,g.jsx)(fq,{})]},O)}),(0,g.jsx)(T,{})]})}],999213)},872037,function(e){e.n(e.i(999213))},994650,(e,t,i)=>{"use strict";function o(e,t,i){i=i||2;var o,f,p,m,_,y,x,b=t&&t.length,w=b?t[0]*i:e.length,P=r(e,0,w,i,!0),C=[];if(!P||P.next===P.prev)return C;if(b&&(P=function(e,t,i,o){var a,u,d,f,p,m=[];for(a=0,u=t.length;a<u;a++)d=t[a]*o,f=a<u-1?t[a+1]*o:e.length,(p=r(e,d,f,o,!1))===p.next&&(p.steiner=!0),m.push(function(e){var t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e)return i}(p));for(m.sort(s),a=0;a<m.length;a++)i=function(e,t){var i=function(e,t){var i,o,r,n=t,s=e.x,a=e.y,u=-1/0;do{if(a<=n.y&&a>=n.next.y&&n.next.y!==n.y){var d=n.x+(a-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=s&&d>u&&(u=d,r=n.x<n.next.x?n:n.next,d===s))return r}n=n.next}while(n!==t)if(!r)return null;var f,p=r,g=r.x,m=r.y,v=1/0;n=r;do{s>=n.x&&n.x>=g&&s!==n.x&&l(a<m?s:u,a,g,m,a<m?u:s,a,n.x,n.y)&&(f=Math.abs(a-n.y)/(s-n.x),h(n,e)&&(f<v||f===v&&(n.x>r.x||n.x===r.x&&(i=r,o=n,0>c(i.prev,i,o.prev)&&0>c(o.next,i,i.next))))&&(r=n,v=f)),n=n.next}while(n!==p)return r}(e,t);if(!i)return t;var o=g(i,e);return n(o,o.next),n(i,i.next)}(m[a],i);return i}(e,t,P,i)),e.length>80*i){o=p=e[0],f=m=e[1];for(var S=i;S<w;S+=i)_=e[S],y=e[S+1],_<o&&(o=_),y<f&&(f=y),_>p&&(p=_),y>m&&(m=y);x=0!==(x=Math.max(p-o,m-f))?32767/x:0}return function e(t,i,o,r,s,f,p){if(t){!p&&f&&function(e,t,i,o){var r=e;do 0===r.z&&(r.z=a(r.x,r.y,t,i,o)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==e)r.prevZ.nextZ=null,r.prevZ=null,function(e){var t,i,o,r,n,s,a,l,c=1;do{for(i=e,e=null,n=null,s=0;i;){for(s++,o=i,a=0,t=0;t<c&&(a++,o=o.nextZ);t++);for(l=c;a>0||l>0&&o;)0!==a&&(0===l||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),n?n.nextZ=r:e=r,r.prevZ=n,n=r;i=o}n.nextZ=null,c*=2}while(s>1)}(r)}(t,r,s,f);for(var m,_,y=t;t.prev!==t.next;){if(m=t.prev,_=t.next,f?function(e,t,i,o){var r=e.prev,n=e.next;if(c(r,e,n)>=0)return!1;for(var s=r.x,u=e.x,d=n.x,f=r.y,p=e.y,h=n.y,g=s<u?s<d?s:d:u<d?u:d,m=f<p?f<h?f:h:p<h?p:h,v=s>u?s>d?s:d:u>d?u:d,_=f>p?f>h?f:h:p>h?p:h,y=a(g,m,t,i,o),x=a(v,_,t,i,o),b=e.prevZ,w=e.nextZ;b&&b.z>=y&&w&&w.z<=x;){if(b.x>=g&&b.x<=v&&b.y>=m&&b.y<=_&&b!==r&&b!==n&&l(s,f,u,p,d,h,b.x,b.y)&&c(b.prev,b,b.next)>=0||(b=b.prevZ,w.x>=g&&w.x<=v&&w.y>=m&&w.y<=_&&w!==r&&w!==n&&l(s,f,u,p,d,h,w.x,w.y)&&c(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;b&&b.z>=y;){if(b.x>=g&&b.x<=v&&b.y>=m&&b.y<=_&&b!==r&&b!==n&&l(s,f,u,p,d,h,b.x,b.y)&&c(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;w&&w.z<=x;){if(w.x>=g&&w.x<=v&&w.y>=m&&w.y<=_&&w!==r&&w!==n&&l(s,f,u,p,d,h,w.x,w.y)&&c(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}(t,r,s,f):function(e){var t=e.prev,i=e.next;if(c(t,e,i)>=0)return!1;for(var o=t.x,r=e.x,n=i.x,s=t.y,a=e.y,u=i.y,d=o<r?o<n?o:n:r<n?r:n,f=s<a?s<u?s:u:a<u?a:u,p=o>r?o>n?o:n:r>n?r:n,h=s>a?s>u?s:u:a>u?a:u,g=i.next;g!==t;){if(g.x>=d&&g.x<=p&&g.y>=f&&g.y<=h&&l(o,s,r,a,n,u,g.x,g.y)&&c(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}(t)){i.push(m.i/o|0),i.push(t.i/o|0),i.push(_.i/o|0),v(t),t=_.next,y=_.next;continue}if((t=_)===y){p?1===p?e(t=function(e,t,i){var o=e;do{var r=o.prev,s=o.next.next;!u(r,s)&&d(r,o,o.next,s)&&h(r,s)&&h(s,r)&&(t.push(r.i/i|0),t.push(o.i/i|0),t.push(s.i/i|0),v(o),v(o.next),o=e=s),o=o.next}while(o!==e)return n(o)}(n(t),i,o),i,o,r,s,f,2):2===p&&function(t,i,o,r,s,a){var l=t;do{for(var f,p,m=l.next.next;m!==l.prev;){if(l.i!==m.i&&(f=l,p=m,f.next.i!==p.i&&f.prev.i!==p.i&&!function(e,t){var i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&d(i,i.next,e,t))return!0;i=i.next}while(i!==e)return!1}(f,p)&&(h(f,p)&&h(p,f)&&function(e,t){var i=e,o=!1,r=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&r<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(o=!o),i=i.next;while(i!==e)return o}(f,p)&&(c(f.prev,f,p.prev)||c(f,p.prev,p))||u(f,p)&&c(f.prev,f,f.next)>0&&c(p.prev,p,p.next)>0))){var v=g(l,m);l=n(l,l.next),v=n(v,v.next),e(l,i,o,r,s,a,0),e(v,i,o,r,s,a,0);return}m=m.next}l=l.next}while(l!==t)}(t,i,o,r,s,f):e(n(t),i,o,r,s,f,1);break}}}}(P,C,i,o,f,x,0),C}function r(e,t,i,o,r){var n,s;if(r===y(e,t,i,o)>0)for(n=t;n<i;n+=o)s=m(n,e[n],e[n+1],s);else for(n=i-o;n>=t;n-=o)s=m(n,e[n],e[n+1],s);return s&&u(s,s.next)&&(v(s),s=s.next),s}function n(e,t){if(!e)return e;t||(t=e);var i,o=e;do if(i=!1,!o.steiner&&(u(o,o.next)||0===c(o.prev,o,o.next))){if(v(o),(o=t=o.prev)===o.next)break;i=!0}else o=o.next;while(i||o!==t)return t}function s(e,t){return e.x-t.x}function a(e,t,i,o,r){return(e=((e=((e=((e=((e=(e-i)*r|0)|e<<8)&0xff00ff)|e<<4)&0xf0f0f0f)|e<<2)&0x33333333)|e<<1)&0x55555555)|(t=((t=((t=((t=((t=(t-o)*r|0)|t<<8)&0xff00ff)|t<<4)&0xf0f0f0f)|t<<2)&0x33333333)|t<<1)&0x55555555)<<1}function l(e,t,i,o,r,n,s,a){return(r-s)*(t-a)>=(e-s)*(n-a)&&(e-s)*(o-a)>=(i-s)*(t-a)&&(i-s)*(n-a)>=(r-s)*(o-a)}function c(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function u(e,t){return e.x===t.x&&e.y===t.y}function d(e,t,i,o){var r=p(c(e,t,i)),n=p(c(e,t,o)),s=p(c(i,o,e)),a=p(c(i,o,t));return!!(r!==n&&s!==a||0===r&&f(e,i,t)||0===n&&f(e,o,t)||0===s&&f(i,e,o)||0===a&&f(i,t,o))}function f(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function p(e){return e>0?1:e<0?-1:0}function h(e,t){return 0>c(e.prev,e,e.next)?c(e,t,e.next)>=0&&c(e,e.prev,t)>=0:0>c(e,t,e.prev)||0>c(e,e.next,t)}function g(e,t){var i=new _(e.i,e.x,e.y),o=new _(t.i,t.x,t.y),r=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=r,r.prev=i,o.next=i,i.prev=o,n.next=o,o.prev=n,o}function m(e,t,i,o){var r=new _(e,t,i);return o?(r.next=o.next,r.prev=o,o.next.prev=r,o.next=r):(r.prev=r,r.next=r),r}function v(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function _(e,t,i){this.i=e,this.x=t,this.y=i,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function y(e,t,i,o){for(var r=0,n=t,s=i-o;n<i;n+=o)r+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return r}t.exports=o,t.exports.default=o,o.deviation=function(e,t,i,o){var r=t&&t.length,n=r?t[0]*i:e.length,s=Math.abs(y(e,0,n,i));if(r)for(var a=0,l=t.length;a<l;a++){var c=t[a]*i,u=a<l-1?t[a+1]*i:e.length;s-=Math.abs(y(e,c,u,i))}var d=0;for(a=0;a<o.length;a+=3){var f=o[a]*i,p=o[a+1]*i,h=o[a+2]*i;d+=Math.abs((e[f]-e[h])*(e[p+1]-e[f+1])-(e[f]-e[p])*(e[h+1]-e[f+1]))}return 0===s&&0===d?0:Math.abs((d-s)/s)},o.flatten=function(e){for(var t=e[0][0].length,i={vertices:[],holes:[],dimensions:t},o=0,r=0;r<e.length;r++){for(var n=0;n<e[r].length;n++)for(var s=0;s<t;s++)i.vertices.push(e[r][n][s]);r>0&&(o+=e[r-1].length,i.holes.push(o))}return i}}]);