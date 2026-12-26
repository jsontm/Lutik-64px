import{V as Qs,M as Ks,G as se,X as Ta,Z as sn,F as ca,i as rs}from"./sprites-CmDRac23.js";import{fP as Qt,fQ as Ts,fR as Ue,fS as Js,d as Sn,bb as ge,fT as eo,fU as to,fV as ao,fW as on,fX as He,dt as xa,fY as no,ea as ln,e9 as rn,bi as cn,ae as _e,bm as so,a9 as da,bg as oo,b5 as cs,b7 as ds,b6 as ps,fK as io,b9 as lo,O as Be,fZ as ro,f_ as Le,eD as dn,dv as ia,bh as co,eA as pn,eQ as po,bQ as uo,ej as La,aw as mo,bc as un,eu as la,I as us,L as ms,el as Lt,fA as mn,be as fs,f$ as fn,ei as gs,g0 as fo,g1 as go,ek as bo,g2 as yo,fm as ho,dw as bs}from"./shared-CnYv_Vva.js";import{m as c,q as f,H as xs,d as re,B as _a,x as jt,C as _t,E as Ls,J as Aa,A as gn,K as bn,M as vo,N as wo,F as $o}from"./modals-DIp-iYAS.js";const za=""+new URL("lutik-world-map-PNxH1icp.webp",import.meta.url).href,Ps=""+new URL("region-heartland-valleys-D-P_gr93.webp",import.meta.url).href,ko=1312,So=720,Ea=1640,Ca=900,Mo={heartland_valleys:Ps};let ys=!1;function Io(){if(!(ys||typeof Image>"u")){ys=!0;for(const t of[za,Ps]){const s=new Image;s.decoding="async",s.src=t,typeof s.decode=="function"&&s.decode().catch(()=>{})}}}function To(t,s=null,r=null){const i=v=>{const w=Ue[v];return!!(w&&w.zoneIds.some(o=>t.has(o)))},e=[...Qt].sort((v,w)=>v.id===r?1:w.id===r?-1:0).map(v=>{const w=Ts[v.id];if(!w||w.length<3)return"";const o=w.map(([a,q])=>`${a},${q}`).join(" "),O=r===v.id,k=i(v.id);return`<polygon class="${["wm-region-poly",O?"is-selected":"",k?"is-discovered":"is-undiscovered"].filter(Boolean).join(" ")}" data-region-poly="${v.id}" points="${o}" style="--region-accent:${v.accentColor};" role="button" tabindex="-1" aria-label="${v.name} Territory" />`}).join("");return`
    <img class="worldmap-parchment-img" src="${za}" alt="" draggable="false" decoding="sync" />
    <div class="worldmap-parchment-vignette" aria-hidden="true"></div>
    <svg class="worldmap-regions-svg" viewBox="0 0 ${ko} ${So}" preserveAspectRatio="none">
      ${e}
    </svg>
  `}function xo(t,s,r=null){const i=Mo[t.id];let n="";if(i)n=`<img class="worldmap-parchment-img" src="${i}" alt="" draggable="false" decoding="sync" />`;else if(t.cropBox){const{x0:e,y0:v,span:w}=t.cropBox,o=(1e4/w).toFixed(3),O=(-e*100/w).toFixed(3),k=(-v*100/w).toFixed(3);n=`<img class="worldmap-parchment-img is-region-crop" src="${za}" alt="" draggable="false" decoding="sync" style="width:${o}%; height:${o}%; left:${O}%; top:${k}%;" />`}else n=`<img class="worldmap-parchment-img" src="${za}" alt="" draggable="false" decoding="sync" />`;return`
    ${n}
    <div class="worldmap-parchment-vignette" aria-hidden="true"></div>
  `}function hs(t,s){return t==="town"||s==="valenhold"||s==="heartland_valleys"?`<svg viewBox="0 0 16 16" class="wm-stud-svg" aria-hidden="true">
      <path d="M8 1.4L9.7 6.3L14.6 8L9.7 9.7L8 14.6L6.3 9.7L1.4 8L6.3 6.3Z" fill="currentColor" />
    </svg>`:t==="region"?`<svg viewBox="0 0 16 16" class="wm-stud-svg" aria-hidden="true">
      <path d="M8 1.8L13.8 8L8 14.2L2.2 8Z" fill="none" stroke="currentColor" stroke-width="1.8" />
      <circle cx="8" cy="8" r="2.5" fill="currentColor" />
    </svg>`:t==="skilling"?`<svg viewBox="0 0 16 16" class="wm-stud-svg" aria-hidden="true">
      <path d="M8 2.4L13.6 8L8 13.6L2.4 8Z" fill="none" stroke="currentColor" stroke-width="2" />
      <circle cx="8" cy="8" r="2" fill="currentColor" />
    </svg>`:`<svg viewBox="0 0 16 16" class="wm-stud-svg" aria-hidden="true">
    <circle cx="8" cy="8" r="3.4" fill="currentColor" />
  </svg>`}function Mn(t,s){const n=Ea-112,e=Ca-84,v=Math.max(5,Math.min(n/Math.max(1,t),e/Math.max(1,s))),w=v*t,o=v*s,O=(Ea-w)/2,k=(Ca-o)/2;return{canvasW:Ea,canvasH:Ca,mapW:t,mapH:s,tilePx:v,offsetX:O,offsetY:k,gridPxW:w,gridPxH:o}}function gt(t,s,r){const i=t.offsetX+(s+.5)*t.tilePx,n=t.offsetY+(r+.5)*t.tilePx;return{leftPct:Math.max(1.8,Math.min(98.2,i/t.canvasW*100)),topPct:Math.max(2.5,Math.min(97.5,n/t.canvasH*100))}}const Lo=6,tt=new Map;function Po(t){const s=tt.get(t);if(s)return tt.delete(t),tt.set(t,s),s}function _o(t,s){for(tt.has(t)&&tt.delete(t),tt.set(t,s);tt.size>Lo;){const r=tt.keys().next().value;if(r===void 0)break;const i=tt.get(r);tt.delete(r),i&&(i.width=0,i.height=0)}}function et(t,s){let r=t*374761393+s*668265263^1540483477;return r=(r^r>>>13)*1274126177,((r^r>>>16)>>>0)/4294967295}function Eo(t){const s=t.toLowerCase();return s.includes("frost")||s.includes("glacier")||s.includes("snow")?{kind:"alpine",paperInner:"#ece8dc",paperMid:"#ddd8c8",paperOuter:"#bfb8a4",cliffTop:"#9aa7b4",cliffFace:"#687686",cliffStroke:"rgba(42, 54, 68, 0.84)",cliffCap:"#eef3f7",waterDeep:"#6a96ae",waterMid:"#7da8be",waterShoal:"#acd0dc",waterShoreStroke:"rgba(42, 72, 92, 0.78)",treeBaseA:"#4d7360",treeBaseB:"#3e6150",treeHi:"#dfe9ec",treeStroke:"rgba(30, 48, 42, 0.76)",treeStyle:"pine"}:s.includes("desert")||s.includes("mirage")||s.includes("dune")||s.includes("sunscorch")?{kind:"desert",paperInner:"#f1dfc0",paperMid:"#e3caa0",paperOuter:"#c6a471",cliffTop:"#ba7e4d",cliffFace:"#8c532e",cliffStroke:"rgba(72, 36, 16, 0.84)",cliffCap:"#d9a471",waterDeep:"#6199a4",waterMid:"#78aeb8",waterShoal:"#b3d4cf",waterShoreStroke:"rgba(48, 82, 88, 0.74)",treeBaseA:"#6c8d45",treeBaseB:"#597a37",treeHi:"#9db863",treeStroke:"rgba(44, 58, 22, 0.74)",treeStyle:"palm"}:s.includes("obsidian")||s.includes("caldera")||s.includes("ashen")||s.includes("ruins")?{kind:"volcanic",paperInner:"#e4d3b8",paperMid:"#d3be9c",paperOuter:"#b49a74",cliffTop:"#6b5e58",cliffFace:"#433834",cliffStroke:"rgba(34, 24, 20, 0.88)",cliffCap:"#8a7a70",waterDeep:"#687b86",waterMid:"#7a8e99",waterShoal:"#a3b3b8",waterShoreStroke:"rgba(46, 56, 62, 0.76)",treeBaseA:"#6b604a",treeBaseB:"#574d3b",treeHi:"#8a7b5e",treeStroke:"rgba(42, 32, 22, 0.8)",treeStyle:"scorched"}:s.includes("crypt")||s.includes("depths")||s.includes("catacomb")||s.includes("tomb")||s.includes("void")?{kind:"crypt",paperInner:"#e1d4bb",paperMid:"#cfbe9f",paperOuter:"#ae9a78",cliffTop:"#7e766b",cliffFace:"#524b43",cliffStroke:"rgba(38, 32, 26, 0.86)",cliffCap:"#9a9183",waterDeep:"#628394",waterMid:"#7698a8",waterShoal:"#a2bec8",waterShoreStroke:"rgba(40, 62, 74, 0.78)",treeBaseA:"#607354",treeBaseB:"#4f6145",treeHi:"#7e936d",treeStroke:"rgba(34, 46, 28, 0.78)",treeStyle:"deciduous"}:s.includes("starlight")||s.includes("lunar")?{kind:"starlight",paperInner:"#e8dfc9",paperMid:"#d8ccb0",paperOuter:"#b8a888",cliffTop:"#7f899c",cliffFace:"#535d70",cliffStroke:"rgba(34, 42, 58, 0.84)",cliffCap:"#adb8cc",waterDeep:"#5d7ea6",waterMid:"#7294ba",waterShoal:"#a5c0d8",waterShoreStroke:"rgba(38, 58, 86, 0.78)",treeBaseA:"#547c74",treeBaseB:"#446b64",treeHi:"#88b3a8",treeStroke:"rgba(26, 52, 48, 0.76)",treeStyle:"deciduous"}:{kind:"heartland",paperInner:"#efe1c1",paperMid:"#e0cca2",paperOuter:"#c3a877",cliffTop:"#8e846f",cliffFace:"#635947",cliffStroke:"rgba(48, 36, 22, 0.84)",cliffCap:"#a7b57a",waterDeep:"#6c98ab",waterMid:"#82abb9",waterShoal:"#b2cfd5",waterShoreStroke:"rgba(48, 76, 88, 0.78)",treeBaseA:"#6c8b4e",treeBaseB:"#5c7a42",treeHi:"#96b16f",treeStroke:"rgba(38, 52, 24, 0.76)",treeStyle:"deciduous"}}function Co(t,s,r,i){t.save(),t.translate(s,r),t.strokeStyle="rgba(72, 46, 22, 0.62)",t.fillStyle="rgba(72, 46, 22, 0.56)",t.lineWidth=1.4,t.beginPath(),t.arc(0,0,i*.82,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(0,0,i*.64,0,Math.PI*2),t.stroke();for(let n=0;n<4;n++)t.save(),t.rotate(n*Math.PI/2+Math.PI/4),t.beginPath(),t.moveTo(0,-i*.72),t.lineTo(i*.13,0),t.lineTo(0,i*.12),t.lineTo(-i*.13,0),t.closePath(),t.fillStyle="rgba(110, 74, 34, 0.42)",t.fill(),t.restore();for(let n=0;n<4;n++)t.save(),t.rotate(n*Math.PI/2),t.beginPath(),t.moveTo(0,-i),t.lineTo(i*.21,0),t.lineTo(0,i*.16),t.closePath(),t.fillStyle=n===0?"rgba(138, 44, 22, 0.86)":"rgba(66, 38, 16, 0.76)",t.fill(),t.beginPath(),t.moveTo(0,-i),t.lineTo(-i*.21,0),t.lineTo(0,i*.16),t.closePath(),t.fillStyle="rgba(235, 218, 182, 0.86)",t.fill(),t.stroke(),t.restore();t.fillStyle="rgba(62, 36, 14, 0.85)",t.font="bold 12px Georgia, serif",t.textAlign="center",t.textBaseline="middle",t.fillText("N",0,-i-9),t.font="bold 9px Georgia, serif",t.fillStyle="rgba(62, 36, 14, 0.62)",t.fillText("S",0,i+8),t.fillText("E",i+8,0),t.fillText("W",-i-9,0),t.restore()}function Ro(t,s,r,i,n){const e=r+s.x*n,v=i+s.y*n,w=s.w*n,o=s.h*n,O=n*.16,k=e-O*.6,A=v-O,a=w+O*1.2,q=o+O*1.15;t.save(),t.fillStyle="rgba(42, 24, 10, 0.28)",t.beginPath(),t.roundRect(k+n*.18,A+n*.22,a,q,4),t.fill(),t.fillStyle="#a89274",t.strokeStyle="#362110",t.lineWidth=1.6,t.beginPath(),t.roundRect(e,v,w,o,3),t.fill(),t.stroke();let Y="#a65432",G="#7c381f",z="#3f2210",m="#e3c083";switch(s.kind){case"cottage_bank":Y="#d8c59e",G="#b0996e",z="#5b4118",m="#f5d26b";break;case"cottage_boathouse":Y="#347599",G="#1d4b66",z="#162c3d",m="#ebd09d";break;case"cottage_forge":Y="#69625d",G="#48423f",z="#29221e",m="#d97706";break;case"cottage_thatch":Y="#cfa356",G="#a67b34",z="#4a3112",m="#f2d699";break;case"cottage_sanctuary":Y="#4c826a",G="#325c4a",z="#1e3a2e",m="#e8d49c";break;case"tower_wizard":Y="#3c5ea8",G="#253c73",z="#19264a",m="#93c5fd";break;case"cottage_pet_sanctuary":Y="#688c52",G="#496938",z="#2c4020",m="#dfd29c";break;case"cottage_shop":Y="#b85a3a",G="#8b3e24",z="#471e11",m="#f5d59c";break;case"cottage_salon":Y="#8f4f7d",G="#69345c",z="#3b1933",m="#f5c2d9";break;case"cottage_library":Y="#7b3c42",G="#56242a",z="#331216",m="#e6c278";break;case"fortress_knight":Y="#8f897e",G="#69635a",z="#332e29",m="#dc2626";break;case"tower_archery":Y="#87603c",G="#5f4124",z="#362210",m="#b91c1c";break}if(s.kind==="tower_wizard"){const E=e+w*.5,y=v+o*.44,x=Math.min(w,o)*.58;t.fillStyle=G,t.beginPath(),t.arc(E,y,x,0,Math.PI*2),t.fill(),t.fillStyle=Y,t.beginPath(),t.arc(E-x*.14,y-x*.14,x*.82,0,Math.PI*2),t.fill(),t.strokeStyle=z,t.lineWidth=1.8,t.beginPath(),t.arc(E,y,x,0,Math.PI*2),t.stroke(),t.strokeStyle=m,t.lineWidth=1.3,t.beginPath(),t.arc(E,y,x*.45,0,Math.PI*2),t.stroke(),t.fillStyle="#fef08a",t.beginPath(),t.arc(E,y,Math.max(2.6,n*.14),0,Math.PI*2),t.fill()}else if(s.kind==="fortress_knight"){t.fillStyle=Y,t.strokeStyle=z,t.lineWidth=1.8,t.beginPath(),t.roundRect(k,A,a,q,2),t.fill(),t.stroke(),t.fillStyle=G,t.fillRect(k+n*.34,A+n*.32,a-n*.68,q-n*.64),t.strokeStyle="rgba(40, 34, 28, 0.5)",t.lineWidth=1,t.strokeRect(k+n*.34,A+n*.32,a-n*.68,q-n*.64);const E=n*.48;for(const[H,D]of[[k-2,A-2],[k+a-E+2,A-2],[k-2,A+q-E+2],[k+a-E+2,A+q-E+2]])t.fillStyle="#aba498",t.fillRect(H,D,E,E),t.strokeStyle=z,t.lineWidth=1.4,t.strokeRect(H,D,E,E);const y=k+a*.5,x=A+q*.5;t.fillStyle=m,t.beginPath(),t.moveTo(y-4,x-5),t.lineTo(y+6,x-1),t.lineTo(y-4,x+3),t.closePath(),t.fill(),t.strokeStyle="#fde68a",t.lineWidth=1,t.stroke()}else{const E=A+q*.48;t.fillStyle=Y,t.fillRect(k,A,a,E-A),t.fillStyle=G,t.fillRect(k,E,a,A+q-E),t.strokeStyle="rgba(30, 18, 8, 0.2)",t.lineWidth=.9;const y=Math.max(5,n*.34);for(let x=k+y;x<k+a-2;x+=y)t.beginPath(),t.moveTo(x,A+1),t.lineTo(x,A+q-1),t.stroke();if(t.strokeStyle=z,t.lineWidth=1.7,t.strokeRect(k,A,a,q),t.strokeStyle=m,t.lineWidth=2.1,t.beginPath(),t.moveTo(k+n*.22,E),t.lineTo(k+a-n*.22,E),t.stroke(),s.kind==="cottage_bank"){const x=k+a*.5;t.fillStyle="#e5b84b",t.strokeStyle="#5c3c0e",t.lineWidth=1.5,t.beginPath(),t.arc(x,E,n*.42,0,Math.PI*2),t.fill(),t.stroke(),t.fillStyle="#fef3c7",t.beginPath(),t.arc(x-n*.1,E-n*.1,n*.14,0,Math.PI*2),t.fill()}else if(s.kind==="cottage_forge"){const x=k+n*.35,H=A+n*.25,D=n*.42;t.fillStyle="#4a3a30",t.strokeStyle="#1f1611",t.lineWidth=1.2,t.fillRect(x,H,D,D),t.strokeRect(x,H,D,D),t.fillStyle="#f97316",t.fillRect(x+2,H+2,D-4,D-4)}else if(s.kind==="cottage_shop"){const x=Math.max(4,n*.24),H=6,D=(a-4)/H;for(let _=0;_<H;_++)t.fillStyle=_%2===0?"#dc2626":"#fef3c7",t.fillRect(k+2+_*D,A+q-x,D,x);t.strokeStyle="#471e11",t.lineWidth=1,t.strokeRect(k+2,A+q-x,a-4,x)}else if(s.kind==="cottage_library"){const x=k+a*.5;t.fillStyle="#f5d07a",t.strokeStyle="#451a1d",t.lineWidth=1.3,t.fillRect(x-n*.28,E-n*.24,n*.56,n*.48),t.strokeRect(x-n*.28,E-n*.24,n*.56,n*.48)}else if(s.kind==="tower_archery"){const x=k+a*.5;t.fillStyle="#dc2626",t.beginPath(),t.moveTo(x,E-6),t.lineTo(x+10,E-2),t.lineTo(x,E+2),t.closePath(),t.fill(),t.strokeStyle="#362210",t.lineWidth=1.2,t.beginPath(),t.moveTo(x,E-7),t.lineTo(x,E+5),t.stroke()}else if(s.kind==="cottage_sanctuary"){const x=k+a*.5;t.fillStyle="#fde68a",t.fillRect(x-1.5,E-5,3,10),t.fillRect(x-5,E-1.5,10,3)}}const $=Math.max(6,n*.55),b=Math.max(3,n*.2);t.fillStyle="#fbbf24",t.strokeStyle="#451a03",t.lineWidth=1.1,t.fillRect(e+w*.5-$*.5,v+o-b*.45,$,b),t.strokeRect(e+w*.5-$*.5,v+o-b*.45,$,b),t.restore()}function _s(t,s){const r=`${t.id}:${t.width}x${t.height}:${s.canvasW}x${s.canvasH}:v2`,i=Po(r);if(i)return i;const n=document.createElement("canvas");n.width=s.canvasW,n.height=s.canvasH;const e=n.getContext("2d");if(!e)return n;const v=s.canvasW,w=s.canvasH,o=Eo(t.id),O=e.createRadialGradient(v*.5,w*.48,90,v*.5,w*.5,v*.65);O.addColorStop(0,o.paperInner),O.addColorStop(.68,o.paperMid),O.addColorStop(1,o.paperOuter),e.fillStyle=O,e.fillRect(0,0,v,w),e.save();for(let d=0;d<56;d++){const h=et(d,11)*v,g=et(d,29)*w,X=46+et(d,47)*105,N=e.createRadialGradient(h,g,4,h,g,X);N.addColorStop(0,d%2===0?"rgba(130, 92, 42, 0.055)":"rgba(255, 248, 230, 0.065)"),N.addColorStop(1,"rgba(130, 92, 42, 0)"),e.fillStyle=N,e.fillRect(h-X,g-X,X*2,X*2)}e.restore(),e.save(),e.strokeStyle="rgba(102, 72, 36, 0.09)",e.lineWidth=1;for(let d=140;d<v;d+=180)e.beginPath(),e.moveTo(d,18),e.lineTo(d,w-18),e.stroke();for(let d=130;d<w;d+=150)e.beginPath(),e.moveTo(18,d),e.lineTo(v-18,d),e.stroke();e.restore(),e.strokeStyle="rgba(72, 44, 18, 0.72)",e.lineWidth=2.6,e.strokeRect(14,14,v-28,w-28),e.strokeStyle="rgba(92, 58, 25, 0.45)",e.lineWidth=1.1,e.strokeRect(21,21,v-42,w-42);const{offsetX:k,offsetY:A,tilePx:a,gridPxW:q,gridPxH:Y}=s;e.save(),e.shadowColor="rgba(54, 32, 12, 0.28)",e.shadowBlur=14,e.fillStyle="#c8b48a",e.fillRect(k-4,A-4,q+8,Y+8),e.restore();const G=t.tiles,z=t.height,m=t.width,b=t.id==="valenhold"?Qs:t.id==="mirrorlake"?Ks:[],E=(d,h)=>{for(const g of b)if(d>=g.x&&d<g.x+g.w&&h>=g.y&&h<g.y+g.h)return!0;return!1},y=(d,h)=>h<0||h>=z||d<0||d>=m?"":G[h]?.[d]??"",x=(d,h,g)=>{const X=et(h,g);switch(d){case"grass":return X>.68?"#c3cf9a":X>.34?"#ccd7a6":"#bac690";case"path":return X>.5?"#e4cf9f":"#dac390";case"stone":return X>.5?"#ccc2ad":"#c0b59e";case"water":return y(h-1,g)!=="water"||y(h+1,g)!=="water"||y(h,g-1)!=="water"||y(h,g+1)!=="water"?o.waterShoal:X>.5?o.waterMid:o.waterDeep;case"bridge":return"#9b6738";case"wall":return"#856b52";case"cliff":return o.cliffTop;case"tree":return o.kind==="alpine"?"#e0e3dc":o.kind==="desert"?"#e2ca94":o.kind==="volcanic"?"#8f8273":"#b8c48f";case"fountain":return"#c8beaa";case"sand":return X>.5?"#e8d19b":"#dec58b";case"snow":return X>.5?"#edf0eb":"#e2e6df";case"ice":return X>.5?"#b9daea":"#abd0e3";case"floor_crypt":return X>.5?"#9e9587":"#938a7c";case"floor_sanctum":return X>.5?"#7e6f78":"#73646d";case"lava_crack":return"#633528";default:return"#d2c7a8"}};for(let d=0;d<z;d++){const h=G[d];if(h)for(let g=0;g<m;g++){const X=h[g],N=k+g*a,T=A+d*a;e.fillStyle=x(X,g,d),e.fillRect(N,T,a+.65,a+.65)}}for(let d=0;d<z;d++){const h=G[d];if(h)for(let g=0;g<m;g++){const X=h[g],N=k+g*a,T=A+d*a,U=N+a*.5,P=T+a*.5,ne=et(g,d);if(X==="grass")if(ne>.72){e.strokeStyle="rgba(84, 106, 52, 0.34)",e.lineWidth=Math.max(.8,a*.055);const ee=N+a*(.25+et(g+5,d)*.5),te=T+a*(.45+et(g,d+9)*.35);e.beginPath(),e.moveTo(ee-a*.1,te),e.lineTo(ee-a*.14,te-a*.18),e.moveTo(ee,te+1),e.lineTo(ee+a*.02,te-a*.22),e.moveTo(ee+a*.1,te),e.lineTo(ee+a*.16,te-a*.16),e.stroke()}else ne<.07&&(e.fillStyle=et(g*3,d)>.5?"rgba(234, 179, 8, 0.55)":"rgba(239, 108, 128, 0.45)",e.beginPath(),e.arc(U+(ne-.03)*a*3,P,Math.max(1.2,a*.08),0,Math.PI*2),e.fill());else if(X==="stone"||X==="floor_crypt"||X==="floor_sanctum"){if(e.strokeStyle=X==="stone"?"rgba(112, 96, 72, 0.24)":"rgba(42, 34, 30, 0.32)",e.lineWidth=.85,e.strokeRect(N+.5,T+.5,a-1,a-1),a>=14){const ee=T+a*.5,te=N+a*((g+d)%2===0?.48:.65);e.beginPath(),e.moveTo(N+1,ee),e.lineTo(N+a-1,ee),e.moveTo(te,T+1),e.lineTo(te,ee),e.stroke()}}else if(X==="sand")ne>.72&&(e.strokeStyle="rgba(166, 124, 66, 0.34)",e.lineWidth=1,e.beginPath(),e.moveTo(N+a*.12,P+a*.1),e.quadraticCurveTo(U,P-a*.14,N+a*.88,P+a*.06),e.stroke());else if(X==="snow"||X==="ice")X==="ice"&&ne>.55?(e.strokeStyle="rgba(240, 250, 255, 0.65)",e.lineWidth=1,e.beginPath(),e.moveTo(N+a*.2,T+a*.75),e.lineTo(N+a*.72,T+a*.22),e.stroke()):X==="snow"&&ne>.76&&(e.strokeStyle="rgba(148, 168, 184, 0.34)",e.lineWidth=1,e.beginPath(),e.moveTo(N+a*.16,P),e.quadraticCurveTo(U,P+a*.14,N+a*.84,P-a*.04),e.stroke());else if(X==="water"){e.strokeStyle=o.waterShoreStroke,e.lineWidth=Math.max(1.2,a*.1);const ee=(te,le)=>{const ae=y(te,le);return ae!==""&&ae!=="water"&&ae!=="bridge"};ee(g,d-1)&&(e.beginPath(),e.moveTo(N,T+.6),e.lineTo(N+a,T+.6),e.stroke()),ee(g,d+1)&&(e.beginPath(),e.moveTo(N,T+a-.6),e.lineTo(N+a,T+a-.6),e.stroke()),ee(g-1,d)&&(e.beginPath(),e.moveTo(N+.6,T),e.lineTo(N+.6,T+a),e.stroke()),ee(g+1,d)&&(e.beginPath(),e.moveTo(N+a-.6,T),e.lineTo(N+a-.6,T+a),e.stroke()),ne>.7&&(e.strokeStyle="rgba(238, 248, 252, 0.45)",e.lineWidth=1,e.beginPath(),e.moveTo(N+a*.18,P),e.quadraticCurveTo(U,P-a*.12,N+a*.82,P),e.stroke())}else if(X==="path"){e.strokeStyle="rgba(112, 80, 42, 0.44)",e.lineWidth=Math.max(1,a*.065);const ee=(te,le)=>{const ae=y(te,le);return ae==="grass"||ae==="sand"||ae==="snow"||ae==="tree"};ee(g,d-1)&&(e.beginPath(),e.moveTo(N,T+.6),e.lineTo(N+a,T+.6),e.stroke()),ee(g,d+1)&&(e.beginPath(),e.moveTo(N,T+a-.6),e.lineTo(N+a,T+a-.6),e.stroke()),ee(g-1,d)&&(e.beginPath(),e.moveTo(N+.6,T),e.lineTo(N+.6,T+a),e.stroke()),ee(g+1,d)&&(e.beginPath(),e.moveTo(N+a-.6,T),e.lineTo(N+a-.6,T+a),e.stroke()),ne>.74&&(e.fillStyle="rgba(128, 92, 48, 0.3)",e.fillRect(N+a*.3,T+a*.45,Math.max(1.5,a*.08),Math.max(1.5,a*.08)))}else if(X==="bridge"){const ee=y(g-1,d)==="bridge"||y(g+1,d)==="bridge";e.strokeStyle="rgba(66, 38, 16, 0.62)",e.lineWidth=1;const te=Math.max(3,Math.round(a/5.5));for(let le=1;le<te;le++){const ae=le/te;e.beginPath(),ee?(e.moveTo(N+a*ae,T+1),e.lineTo(N+a*ae,T+a-1)):(e.moveTo(N+1,T+a*ae),e.lineTo(N+a-1,T+a*ae)),e.stroke()}e.strokeStyle="rgba(48, 26, 10, 0.85)",e.lineWidth=1.6,y(g,d-1)==="water"&&(e.beginPath(),e.moveTo(N,T+.8),e.lineTo(N+a,T+.8),e.stroke()),y(g,d+1)==="water"&&(e.beginPath(),e.moveTo(N,T+a-.8),e.lineTo(N+a,T+a-.8),e.stroke()),y(g-1,d)==="water"&&(e.beginPath(),e.moveTo(N+.8,T),e.lineTo(N+.8,T+a),e.stroke()),y(g+1,d)==="water"&&(e.beginPath(),e.moveTo(N+a-.8,T),e.lineTo(N+a-.8,T+a),e.stroke())}else if(X==="cliff"){const ee=y(g,d+1)!==""&&y(g,d+1)!=="cliff",te=ee?a*.44:a*.28;e.fillStyle=o.cliffFace,e.fillRect(N,T+a-te,a+.5,te+.5),e.fillStyle=o.cliffCap,e.fillRect(N+1,T+1,a-2,Math.max(2.2,a*.24)),e.strokeStyle=o.cliffStroke,e.lineWidth=1;const le=Math.max(2,Math.round(a/8));for(let ae=0;ae<le;ae++){const ve=N+a*((ae+.5)/le);e.beginPath(),e.moveTo(ve,T+a-te),e.lineTo(ve+(ne-.5)*2.5,T+a-1),e.stroke()}ee&&(e.fillStyle="rgba(42, 28, 14, 0.22)",e.fillRect(N,T+a,a,Math.max(2.5,a*.22))),y(g+1,d)!==""&&y(g+1,d)!=="cliff"&&(e.fillStyle="rgba(42, 28, 14, 0.16)",e.fillRect(N+a,T,Math.max(2,a*.16),a))}else if(X==="wall"&&!E(g,d))e.fillStyle="#735a42",e.fillRect(N+1,T+1,a-2,a-2),e.fillStyle="rgba(232, 214, 182, 0.22)",e.fillRect(N+1,T+1,a-2,Math.max(2,a*.22)),e.strokeStyle="rgba(46, 28, 13, 0.85)",e.lineWidth=1.25,e.strokeRect(N+.5,T+.5,a-1,a-1),y(g,d+1)!=="wall"&&(e.fillStyle="rgba(38, 22, 10, 0.22)",e.fillRect(N+1,T+a,a-1,Math.max(2.5,a*.2)));else if(X==="fountain")e.fillStyle="rgba(42, 26, 12, 0.22)",e.beginPath(),e.arc(U+1.5,P+1.8,a*.5,0,Math.PI*2),e.fill(),e.fillStyle="#ebe0c6",e.strokeStyle="#4a331d",e.lineWidth=1.4,e.beginPath(),e.arc(U,P,a*.48,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#4ea5c7",e.beginPath(),e.arc(U,P,a*.35,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(236, 250, 255, 0.72)",e.lineWidth=1,e.beginPath(),e.arc(U,P,a*.2,0,Math.PI*2),e.stroke(),e.fillStyle="#f0f9ff",e.beginPath(),e.arc(U,P,Math.max(1.8,a*.1),0,Math.PI*2),e.fill();else if(X==="lava_crack")e.strokeStyle="#ea580c",e.lineWidth=Math.max(2.2,a*.22),e.beginPath(),e.moveTo(N+a*.16,T+a*.22),e.lineTo(U,P),e.lineTo(N+a*.84,T+a*.78),e.stroke(),e.strokeStyle="#fde047",e.lineWidth=Math.max(1,a*.09),e.stroke();else if(X==="tree"){const ee=(et(g+3,d)-.5)*a*.18,te=(et(g,d+7)-.5)*a*.18,le=a*(.45+ne*.12);e.fillStyle="rgba(46, 32, 16, 0.22)",e.beginPath(),e.arc(U+ee+1.8,P+te+2.2,le,0,Math.PI*2),e.fill(),o.treeStyle==="pine"?(e.fillStyle=ne>.5?o.treeBaseA:o.treeBaseB,e.strokeStyle=o.treeStroke,e.lineWidth=1.1,e.beginPath(),e.moveTo(U+ee,P+te-le*1.15),e.lineTo(U+ee+le*.95,P+te+le*.82),e.lineTo(U+ee-le*.95,P+te+le*.82),e.closePath(),e.fill(),e.stroke(),e.fillStyle=o.treeHi,e.beginPath(),e.moveTo(U+ee,P+te-le*1.1),e.lineTo(U+ee+le*.42,P+te-le*.18),e.lineTo(U+ee-le*.42,P+te-le*.18),e.closePath(),e.fill()):(e.fillStyle=ne>.5?o.treeBaseA:o.treeBaseB,e.beginPath(),e.arc(U+ee,P+te,le,0,Math.PI*2),e.fill(),e.fillStyle=o.treeHi,e.beginPath(),e.arc(U+ee-le*.24,P+te-le*.24,le*.54,0,Math.PI*2),e.fill(),e.strokeStyle=o.treeStroke,e.lineWidth=Math.max(.95,a*.07),e.beginPath(),e.arc(U+ee,P+te,le,0,Math.PI*2),e.stroke())}}}for(const d of b)Ro(e,d,k,A,a);const H=Js(t.id);if(H&&H.length>0){e.save();for(const d of H){const h=k+(d.x+.5)*a,g=A+(d.y+.5)*a;switch(d.kind){case"fence_h":e.strokeStyle="#6b4222",e.lineWidth=Math.max(1.8,a*.12),e.beginPath(),e.moveTo(k+d.x*a,g+a*.2),e.lineTo(k+(d.x+1)*a,g+a*.2),e.stroke();break;case"fence_post":e.fillStyle="#6b4222",e.strokeStyle="#362110",e.lineWidth=1,e.fillRect(h-a*.1,g-a*.12,a*.2,a*.24),e.strokeRect(h-a*.1,g-a*.12,a*.2,a*.24);break;case"rock":e.fillStyle="#8b8378",e.strokeStyle="#474038",e.lineWidth=1,e.beginPath(),e.ellipse(h,g,a*.3,a*.22,.2,0,Math.PI*2),e.fill(),e.stroke();break;case"stump":e.fillStyle="#8c6239",e.strokeStyle="#472c14",e.lineWidth=1,e.beginPath(),e.arc(h,g,a*.2,0,Math.PI*2),e.fill(),e.stroke();break;case"brazier":e.fillStyle="#3b281a",e.beginPath(),e.arc(h,g,Math.max(2.4,a*.15),0,Math.PI*2),e.fill(),e.fillStyle="#fb923c",e.beginPath(),e.arc(h,g,Math.max(1.4,a*.085),0,Math.PI*2),e.fill();break;case"arcane_crystal":case"spell_pedestal":e.fillStyle=d.kind==="arcane_crystal"?"#38bdf8":"#a78bfa",e.strokeStyle="#1e3a8a",e.lineWidth=1,e.beginPath(),e.moveTo(h,g-a*.24),e.lineTo(h+a*.16,g),e.lineTo(h,g+a*.24),e.lineTo(h-a*.16,g),e.closePath(),e.fill(),e.stroke();break;case"arcane_circle":e.strokeStyle="rgba(139, 92, 246, 0.58)",e.lineWidth=1.1,e.beginPath(),e.arc(h,g,Math.max(4,a*.38),0,Math.PI*2),e.stroke();break;case"archery_target":e.fillStyle="#fef3c7",e.strokeStyle="#b91c1c",e.lineWidth=1.4,e.beginPath(),e.arc(h,g,Math.max(3,a*.19),0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#dc2626",e.beginPath(),e.arc(h,g,Math.max(1.3,a*.08),0,Math.PI*2),e.fill();break;case"supply_crates":case"coin_chest":e.fillStyle=d.kind==="coin_chest"?"#d97706":"#a4713b",e.strokeStyle="#4a2b10",e.lineWidth=1,e.fillRect(h-a*.2,g-a*.16,a*.4,a*.32),e.strokeRect(h-a*.2,g-a*.16,a*.4,a*.32),d.kind==="coin_chest"&&(e.fillStyle="#fef08a",e.fillRect(h-a*.06,g-a*.04,a*.12,a*.08));break;case"weapon_rack":case"bow_rack":case"knight_armor_stand":e.fillStyle="#78716c",e.strokeStyle="#292524",e.lineWidth=1,e.fillRect(h-a*.22,g-a*.12,a*.44,a*.24),e.strokeRect(h-a*.22,g-a*.12,a*.44,a*.24),e.fillStyle="#e2e8f0",e.fillRect(h-a*.14,g-a*.05,a*.28,a*.08);break;case"shield_banner":e.fillStyle="#b91c1c",e.strokeStyle="#fde047",e.lineWidth=1,e.beginPath(),e.moveTo(h-a*.14,g-a*.2),e.lineTo(h+a*.14,g-a*.2),e.lineTo(h+a*.14,g+a*.08),e.lineTo(h,g+a*.22),e.lineTo(h-a*.14,g+a*.08),e.closePath(),e.fill(),e.stroke();break;case"war_table":case"banquet_table":case"bookshelf":case"herb_shelf":e.fillStyle=d.kind==="herb_shelf"?"#3f6212":"#7c4a21",e.strokeStyle="#362110",e.lineWidth=1,e.fillRect(h-a*.26,g-a*.16,a*.52,a*.32),e.strokeRect(h-a*.26,g-a*.16,a*.52,a*.32);break;case"ingot_stack":e.fillStyle="#d97706",e.strokeStyle="#451a03",e.lineWidth=1,e.fillRect(h-a*.2,g-a*.1,a*.4,a*.22),e.strokeRect(h-a*.2,g-a*.1,a*.4,a*.22),e.fillStyle="#fde68a",e.fillRect(h-a*.12,g-a*.18,a*.24,a*.1);break;case"coal_bin":e.fillStyle="#292524",e.strokeStyle="#57534e",e.lineWidth=1,e.fillRect(h-a*.2,g-a*.16,a*.4,a*.32),e.strokeRect(h-a*.2,g-a*.16,a*.4,a*.32);break;case"quench_trough":e.fillStyle="#57534e",e.fillRect(h-a*.24,g-a*.14,a*.48,a*.28),e.fillStyle="#38bdf8",e.fillRect(h-a*.18,g-a*.08,a*.36,a*.16);break;case"grindstone":e.fillStyle="#94a3b8",e.strokeStyle="#334155",e.lineWidth=1,e.beginPath(),e.arc(h,g,Math.max(2.6,a*.18),0,Math.PI*2),e.fill(),e.stroke();break;case"mine_timber_arch":e.strokeStyle="#78350f",e.lineWidth=Math.max(2,a*.14),e.strokeRect(h-a*.32,g-a*.24,a*.64,a*.48);break;case"mine_rail_h":e.strokeStyle="#524944",e.lineWidth=1.2,e.beginPath(),e.moveTo(k+d.x*a,g-2),e.lineTo(k+(d.x+1)*a,g-2),e.moveTo(k+d.x*a,g+2),e.lineTo(k+(d.x+1)*a,g+2),e.stroke();break;case"ore_minecart":e.fillStyle="#57534e",e.strokeStyle="#1c1917",e.lineWidth=1.2,e.fillRect(h-a*.26,g-a*.18,a*.52,a*.36),e.strokeRect(h-a*.26,g-a*.18,a*.52,a*.36),e.fillStyle="#d97706",e.fillRect(h-a*.16,g-a*.1,a*.32,a*.16);break;case"fern":e.fillStyle="rgba(46, 125, 50, 0.55)",e.beginPath(),e.arc(h,g,Math.max(1.6,a*.12),0,Math.PI*2),e.fill();break;case"flowers_gold":case"flowers_red":case"flowers_blue":e.fillStyle=d.kind==="flowers_gold"?"rgba(234, 179, 8, 0.72)":d.kind==="flowers_red"?"rgba(225, 29, 72, 0.65)":"rgba(59, 130, 246, 0.65)",e.beginPath(),e.arc(h-2,g,1.8,0,Math.PI*2),e.arc(h+2.5,g-1.5,1.6,0,Math.PI*2),e.arc(h+.5,g+2.2,1.5,0,Math.PI*2),e.fill();break}}e.restore()}const D=(d,h,g,X,N)=>{const T=k+(d+.5)*a,U=A+(h+.5)*a;if(e.save(),e.fillStyle=g,e.strokeStyle=X,e.lineWidth=1.3,N==="hearth")e.beginPath(),e.arc(T,U,Math.max(3.6,a*.28),0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#fde047",e.beginPath(),e.arc(T,U,Math.max(1.8,a*.12),0,Math.PI*2),e.fill();else if(N==="diamond"){const P=Math.max(4,a*.3);e.beginPath(),e.moveTo(T,U-P),e.lineTo(T+P,U),e.lineTo(T,U+P),e.lineTo(T-P,U),e.closePath(),e.fill(),e.stroke()}else{const P=Math.max(3.5,a*.26);e.fillRect(T-P,U-P*.78,P*2,P*1.56),e.strokeRect(T-P,U-P*.78,P*2,P*1.56)}e.restore()};for(const d of t.resourceNodes??[])d.kind==="campfire"?D(d.x,d.y,"#ea580c","#431407","hearth"):d.kind==="anvil"?D(d.x,d.y,"#64748b","#0f172a","square"):d.kind==="cauldron"?D(d.x,d.y,"#15803d","#052e16","hearth"):d.kind==="rune_altar"&&D(d.x,d.y,"#8b5cf6","#2e1065","diamond");for(const d of t.obelisks??[]){const h=k+(d.x+.5)*a,g=A+(d.y+.5)*a;e.save(),e.fillStyle="rgba(56, 189, 248, 0.18)",e.beginPath(),e.arc(h,g,Math.max(8,a*.62),0,Math.PI*2),e.fill(),e.fillStyle="#38bdf8",e.strokeStyle="#1e3a8a",e.lineWidth=1.5,e.beginPath(),e.moveTo(h,g-a*.42),e.lineTo(h+a*.26,g),e.lineTo(h,g+a*.42),e.lineTo(h-a*.26,g),e.closePath(),e.fill(),e.stroke(),e.restore()}for(const d of t.shrines??[]){const h=k+(d.x+.5)*a,g=A+(d.y+.5)*a;e.save(),e.fillStyle="rgba(250, 204, 21, 0.2)",e.beginPath(),e.arc(h,g,Math.max(8,a*.62),0,Math.PI*2),e.fill(),e.fillStyle="#facc15",e.strokeStyle="#78350f",e.lineWidth=1.5,e.beginPath(),e.arc(h,g,Math.max(4.5,a*.32),0,Math.PI*2),e.fill(),e.stroke(),e.restore()}e.strokeStyle="rgba(64, 39, 17, 0.85)",e.lineWidth=2.4,e.strokeRect(k,A,q,Y),Co(e,56,w-56,24);const _=10,R=Math.min(180,Math.max(64,a*_)),V=v-40-R,S=w-34;return e.save(),e.fillStyle="rgba(62, 36, 14, 0.72)",e.strokeStyle="rgba(62, 36, 14, 0.8)",e.lineWidth=1.2,e.fillRect(V,S,R*.5,4),e.fillStyle="rgba(244, 232, 200, 0.85)",e.fillRect(V+R*.5,S,R*.5,4),e.strokeRect(V,S,R,4),e.fillStyle="rgba(62, 36, 14, 0.78)",e.font="bold 11px Georgia, serif",e.textAlign="center",e.textBaseline="bottom",e.fillText(`${_} Paces`,V+R*.5,S-3),e.restore(),_o(r,n),n}function qo(t){if(typeof document>"u")return;const s=Mn(t.width,t.height);_s(t,s)}function Ao(t){const s=[];for(const i of t){let n=!1;for(const e of s){if(e.templateId!==i.templateId)continue;const v=e.xs.reduce((o,O)=>o+O,0)/e.xs.length,w=e.ys.reduce((o,O)=>o+O,0)/e.ys.length;if(Math.hypot(i.x-v,i.y-w)<=14){e.xs.push(i.x),e.ys.push(i.y),n=!0;break}}n||s.push({templateId:i.templateId,xs:[i.x],ys:[i.y]})}return s.map(i=>{const n=i.xs.reduce((o,O)=>o+O,0)/i.xs.length,e=i.ys.reduce((o,O)=>o+O,0)/i.ys.length;let v=2.4;for(let o=0;o<i.xs.length;o++)v=Math.max(v,Math.hypot(i.xs[o]-n,i.ys[o]-e)+1.8);const w=Sn[i.templateId];return{templateId:i.templateId,name:w?.name??i.templateId.replace(/_/g," "),level:w?.level??1,cx:n,cy:e,radiusTiles:Math.min(7.5,v),count:i.xs.length}})}function zo(t,s,r,i,n){const e=Math.max(5.5,Math.min(9.5,n*.42));let v="#4d7c0f";const w="#fef3c7";switch(s.kind){case"fishing_spot":v="#0284c7";break;case"campfire":v="#ea580c";break;case"anvil":v="#57534e";break;case"ore_vein":v="#b45309";break;case"herb_patch":v="#15803d";break;case"rune_altar":case"rune_essence_rock":v="#6d28d9";break;case"cauldron":v="#0f766e";break;case"tree":v="#3f6212";break}t.save(),t.fillStyle="rgba(28, 16, 6, 0.34)",t.beginPath(),t.arc(r+1,i+1.5,e,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(r,i,e,0,Math.PI*2),t.fillStyle=v,t.fill(),t.lineWidth=1.6,t.strokeStyle=w,t.stroke(),t.fillStyle="#fef9c3",t.strokeStyle="#fef9c3",t.lineWidth=1.25;const o=e*.56;s.kind==="fishing_spot"?(t.beginPath(),t.ellipse(r-o*.12,i,o*.72,o*.44,0,0,Math.PI*2),t.fill(),t.beginPath(),t.moveTo(r+o*.45,i),t.lineTo(r+o*.98,i-o*.48),t.lineTo(r+o*.98,i+o*.48),t.closePath(),t.fill()):s.kind==="ore_vein"?(t.beginPath(),t.moveTo(r,i-o*.92),t.lineTo(r+o*.78,i-o*.12),t.lineTo(r+o*.45,i+o*.82),t.lineTo(r-o*.45,i+o*.82),t.lineTo(r-o*.78,i-o*.12),t.closePath(),t.fill()):s.kind==="campfire"?(t.beginPath(),t.moveTo(r,i-o*.96),t.quadraticCurveTo(r+o*.82,i+o*.05,r,i+o*.88),t.quadraticCurveTo(r-o*.82,i+o*.05,r,i-o*.96),t.fill()):s.kind==="anvil"?(t.fillRect(r-o*.85,i-o*.45,o*1.7,o*.42),t.fillRect(r-o*.35,i-o*.05,o*.7,o*.55),t.fillRect(r-o*.65,i+o*.44,o*1.3,o*.32)):s.kind==="herb_patch"?(t.beginPath(),t.arc(r,i-o*.36,o*.38,0,Math.PI*2),t.arc(r-o*.42,i+o*.24,o*.36,0,Math.PI*2),t.arc(r+o*.42,i+o*.24,o*.36,0,Math.PI*2),t.fill()):s.kind==="rune_altar"||s.kind==="rune_essence_rock"?(t.beginPath(),t.moveTo(r,i-o*.95),t.lineTo(r+o*.75,i),t.lineTo(r,i+o*.95),t.lineTo(r-o*.75,i),t.closePath(),t.fill()):s.kind==="cauldron"?(t.beginPath(),t.arc(r,i+o*.16,o*.68,0,Math.PI),t.fill(),t.fillRect(r-o*.72,i-o*.18,o*1.44,o*.36),t.beginPath(),t.arc(r-o*.22,i-o*.52,o*.22,0,Math.PI*2),t.arc(r+o*.28,i-o*.64,o*.18,0,Math.PI*2),t.fill()):(t.beginPath(),t.moveTo(r,i-o*.92),t.lineTo(r+o*.75,i+o*.38),t.lineTo(r-o*.75,i+o*.38),t.closePath(),t.fill(),t.fillRect(r-o*.2,i+o*.36,o*.4,o*.48)),t.restore()}function Bo(t,s,r){const i=Mn(s.width,s.height);(t.width!==i.canvasW||t.height!==i.canvasH)&&(t.width=i.canvasW,t.height=i.canvasH);const n=t.getContext("2d");if(!n)return i;const e=_s(s,i);n.clearRect(0,0,i.canvasW,i.canvasH),n.drawImage(e,0,0);const{offsetX:v,offsetY:w,tilePx:o}=i,O=s.portals.filter(q=>q.style==="door"),k=r.subAreas.length>=8,a=r.subAreas.filter(q=>!O.some(Y=>Math.hypot(Y.x-q.x,Y.y-.55-q.y)<3)).map(q=>({sa:q,sx:v+(q.x+.5)*o,sy:w+(q.y+.5)*o,hasTag:!!(q.tag&&!k)}));if(r.spawns&&r.spawns.length>0){const q=Ao(r.spawns),Y=[];for(const G of q){const z=v+(G.cx+.5)*o,m=w+(G.cy+.5)*o,$=Math.max(24,G.radiusTiles*o*.72),b=Math.max(18,G.radiusTiles*o*.55),E=!!s.isSafeZone;n.save(),n.fillStyle=E?"rgba(120, 74, 24, 0.08)":"rgba(153, 27, 27, 0.08)",n.strokeStyle=E?"rgba(120, 74, 24, 0.34)":"rgba(153, 27, 27, 0.32)",n.lineWidth=1.5,n.setLineDash([5,4]),n.beginPath(),n.ellipse(z,m,$,b,0,0,Math.PI*2),n.fill(),n.stroke(),n.setLineDash([]);let y=m;for(const H of a)Math.abs(z-H.sx)<125&&Math.abs(y-H.sy)<(H.hasTag?42:28)&&(y=H.sy+(H.hasTag?34:22));for(const H of Y)Math.abs(z-H.x)<120&&Math.abs(y-H.y)<18&&(y=H.y+18);y=Math.max(w+14,Math.min(w+i.gridPxH-14,y)),Y.push({x:z,y});const x=`${G.name} · Lv.${G.level}`;n.font='700 12px Georgia, "Times New Roman", serif',n.textAlign="center",n.textBaseline="middle",n.lineWidth=3.6,n.strokeStyle="rgba(246, 236, 210, 0.94)",n.strokeText(`⚔ ${x}`,z,y),n.fillStyle=E?"#78350f":"#7f1d1d",n.fillText(`⚔ ${x}`,z,y),n.restore()}}for(const q of s.resourceNodes??[]){const Y=v+(q.x+.5)*o,G=w+(q.y+.5)*o;zo(n,q,Y,G,o)}for(const q of s.npcs??[]){const Y=v+(q.x+.5)*o,G=w+(q.y+.5)*o,z=Math.max(5.5,Math.min(8.5,o*.36)),m=r.npcQuestKinds?.[q.id]??null;n.save(),n.beginPath(),n.arc(Y,G,z,0,Math.PI*2),n.fillStyle=m==="main"?"#eab308":m==="turnin"?"#16a34a":"#92400e",n.fill(),n.lineWidth=1.8,n.strokeStyle="#fef3c7",n.stroke(),n.restore()}if(r.highlightSubArea){const q=v+(r.highlightSubArea.x+.5)*o,Y=w+(r.highlightSubArea.y+.5)*o;n.save(),n.beginPath(),n.arc(q,Y,Math.max(30,o*2.3),0,Math.PI*2),n.fillStyle="rgba(250, 204, 21, 0.18)",n.fill(),n.setLineDash([7,4]),n.lineWidth=2.6,n.strokeStyle="#b45309",n.stroke(),n.restore()}n.save(),n.font=k?'italic 700 15px Georgia, "Times New Roman", serif':'italic 700 19px Georgia, "Times New Roman", serif',n.textAlign="center",n.textBaseline="middle";for(const{sa:q,sx:Y,sy:G,hasTag:z}of a){const m=!!(r.highlightSubArea&&r.highlightSubArea.name.toLowerCase()===q.name.toLowerCase());n.lineWidth=m?6:4.5,n.strokeStyle=m?"rgba(254, 240, 138, 0.96)":"rgba(246, 236, 210, 0.9)",n.strokeText(q.name,Y,G),n.fillStyle=m?"#7c2d12":"rgba(46, 24, 9, 0.9)",n.fillText(q.name,Y,G),z&&q.tag&&(n.save(),n.font="700 11px ui-monospace, SFMono-Regular, Menlo, monospace",n.lineWidth=3.2,n.strokeStyle="rgba(246, 236, 210, 0.9)",n.strokeText(q.tag,Y,G+16),n.fillStyle="rgba(92, 54, 22, 0.86)",n.fillText(q.tag,Y,G+16),n.restore())}return n.restore(),i}const Es=1312,Cs=720,Fo=Es/Cs,fe=1,Ra=.65,qa=3.6,No=3,Rs=3.15,qs=.78,Wo=1.12,vs=1.42,Zo=1.08,Oo=1.06,Ho=1.65,Do=1.6,Yo=3.35,Go=3.5;function Se(t,s,r){return Math.max(s,Math.min(r,t))}function Uo(t,s,r=Fo){const i=Math.max(1,t),n=Math.max(1,s);return i/n>=r?{baseW:n*r,baseH:n}:{baseW:i,baseH:i/r}}function ws(t,s,r,i){if(t>=s&&t<=r)return t;if(i<=0)return Se(t,s,r);const n=t<s?s-t:t-r,e=i*(1-Math.exp(-n/i));return t<s?s-e:r+e}function Pt(t,s,r,i,n,e,v,w={}){const o=!!w.allowElastic,O=w.minScale??(o?Ra:fe),k=w.maxScale??qa,A=Se(Number.isFinite(n)?n:1,O,k),a=Number.isFinite(e)?e:.5,q=Number.isFinite(v)?v:.5,Y=Math.max(1,r*A),G=Math.max(1,i*A);let z=.5,m=.5;if(Y>t+.5){const E=t*.5/Y;z=E,m=1-E}let $=.5,b=.5;if(G>s+.5){const E=s*.5/G;$=E,b=1-E}if(o){const E=Math.min(.16,t*.14/Y),y=Math.min(.16,s*.14/G);return{scale:A,fx:ws(a,z,m,E),fy:ws(q,$,b,y)}}return{scale:A,fx:Se(a,z,m),fy:Se(q,$,b)}}function Vt(t,s,r,i,n,e,v){const w=r*n,o=i*n,O=t*.5-e*w,k=s*.5-v*o,A=Se(1/Math.pow(Math.max(.75,n),.72),.46,1.06);return{tx:O,ty:k,pinScale:A,canPanX:w>t+1,canPanY:o>s+1}}function yn(t,s,r,i,n,e,v,w,o){const{tx:O,ty:k}=Vt(t,s,r,i,n,e,v),A=(w-O)/Math.max(1,r*n),a=(o-k)/Math.max(1,i*n);return{mx:A,my:a}}function Xo(t,s,r,i,n,e,v){return{vx:t+e*r*n,vy:s+v*i*n}}function $s(t){const s=Se(t.progress,0,1),r=1-Math.pow(1-s,3),i=s*s*(3-2*s),n=t.direction==="in"?1.24:.8,e=t.outgoingStartScale*(1+(n-1)*r),v=Se(1-Math.max(0,(s-.5)/.5),0,1),w=t.direction==="in"?.86:1.18,o=t.isLivePinch?t.incomingTargetScale:t.incomingTargetScale*(w+(1-w)*r),O=Se(i,0,1),k=Se((s-.16)/.84,0,1);return{outgoingScale:e,outgoingOpacity:v,incomingScale:o,incomingOpacity:O,pinOpacity:k}}function ra(t,s,r,i,n,e,v,w,o){const O=Math.max(.1,v),k=w-n*r*O,A=o-e*i*O,a=(t*.5-k)/Math.max(1,r*O),q=(s*.5-A)/Math.max(1,i*O);return{scale:O,fx:a,fy:q}}function jo(t,s,r){let i=!1;for(let n=0,e=r.length-1;n<r.length;e=n++){const v=r[n][0],w=r[n][1],o=r[e][0],O=r[e][1];w>s!=O>s&&t<(o-v)*(s-w)/(O-w||1e-9)+v&&(i=!i)}return i}function $n(t,s,r){const i=Se(t,0,1)*Es,n=Se(s,0,1)*Cs;for(const w of Qt){const o=Ts[w.id];if(o&&o.length>=3&&jo(i,n,o))return w}let e=r&&Ue[r]||Qt[0],v=Number.POSITIVE_INFINITY;for(const w of Qt){const o=w.continentX/100-t,O=w.continentY/100-s,k=o*o+O*O;k<v&&(v=k,e=w)}return e}function Vo(t,s,r){if(t.cropBox){const{x0:v,y0:w,span:o}=t.cropBox,O=(s*100-v)/Math.max(1,o),k=(r*100-w)/Math.max(1,o);return{fx:Se(O,.14,.86),fy:Se(k,.14,.86)}}const i=t.zoneIds.map(v=>ge[v]).filter(v=>!!v);if(i.length===0)return{fx:.5,fy:.5};let n=i[0],e=Number.POSITIVE_INFINITY;for(const v of i){const w=v.mapX/100-s,o=v.mapY/100-r,O=w*w+o*o;O<e&&(e=O,n=v)}return{fx:Se(n.regionX/100,.16,.84),fy:Se(n.regionY/100,.16,.84)}}function kn(t,s,r,i={}){const n=t.zoneIds.map(o=>ge[o]).filter(o=>!!(o&&(!i.validZoneIds||i.validZoneIds.has(o.id)))),e=n.length>0?n:t.zoneIds.map(o=>ge[o]).filter(o=>!!o);let v=e[0]??ge.valenhold,w=Number.POSITIVE_INFINITY;for(const o of e){const O=o.regionX/100-s,k=o.regionY/100-r;let A=Math.hypot(O,k);i.preferredZoneId&&o.id===i.preferredZoneId&&(A-=.045),A<w&&(w=A,v=o)}return v}function Qo(t){const{layer:s,regionId:r,zoneId:i,scale:n,focusX:e,focusY:v,trigger:w,selectedRegionId:o,selectedZoneId:O,currentZoneId:k,validZoneIds:A}=t,a=Ue[r]??Qt[0],q=ge[i]??ge[a.zoneIds[0]??"valenhold"];if(w==="continuous"||w==="button_in"){if(s==="continent"&&n>=No){const Y=w==="button_in"&&o&&Ue[o]?Ue[o]:$n(e,v,r),G=w==="button_in"?{fx:.5,fy:.5}:Vo(Y,e,v),z=(k&&Y.zoneIds.includes(k)?k:null)??Y.zoneIds.find(m=>!A||A.has(m))??Y.zoneIds[0]??"valenhold";return{nextLayer:"region",nextRegionId:Y.id,nextZoneId:z,nextScale:w==="button_in"?fe:Zo,nextFocusX:G.fx,nextFocusY:G.fy,direction:"in"}}if(s==="region"&&n>=Rs){const Y=O&&a.zoneIds.includes(O)?O:k&&a.zoneIds.includes(k)?k:null,G=kn(a,e,v,{preferredZoneId:w==="button_in"?Y:null,validZoneIds:A});return{nextLayer:"zone",nextRegionId:a.id,nextZoneId:G.id,nextScale:w==="button_in"?fe:Oo,nextFocusX:.5,nextFocusY:.5,direction:"in"}}}if(w==="continuous"||w==="button_out"){if(!(w==="button_out"?n<=Wo:n<=qs))return null;if(s==="zone")return{nextLayer:"region",nextRegionId:a.id,nextZoneId:q.id,nextScale:w==="button_out"?fe:Ho,nextFocusX:w==="button_out"?.5:Se(q.regionX/100,.14,.86),nextFocusY:w==="button_out"?.5:Se(q.regionY/100,.14,.86),direction:"out"};if(s==="region")return{nextLayer:"continent",nextRegionId:a.id,nextZoneId:q.id,nextScale:w==="button_out"?fe:Do,nextFocusX:w==="button_out"?.5:Se(a.continentX/100,.14,.86),nextFocusY:w==="button_out"?.5:Se(a.continentY/100,.14,.86),direction:"out"}}return null}function ks(){return{mode:"idle",dragTouchId:null,pinchIds:null,reanchored:!1}}function hn(t,s){if(s.length===0)return{mode:"idle",dragTouchId:null,pinchIds:null,reanchored:t.mode!=="idle"};if(s.length===1){const e=s[0],v=t.mode!=="pan"||t.dragTouchId!==e.id;return{mode:"pan",dragTouchId:e.id,pinchIds:null,reanchored:v}}const r=s[0],i=s[1],n=t.mode==="pinch"&&t.pinchIds!==null&&t.pinchIds[0]===r.id&&t.pinchIds[1]===i.id;return{mode:"pinch",dragTouchId:null,pinchIds:[r.id,i.id],reanchored:!n}}function Ss(t,s,r,i,n,e,v,w,o){const O=Math.max(1,r*n),k=Math.max(1,i*n);let A=.5,a=.5;if(O>t+.5){const b=t*.5/O;A=b,a=1-b}let q=.5,Y=.5;if(k>s+.5){const b=s*.5/k;q=b,Y=1-b}let G=-w/O,z=-o/k;(e<A&&G<0||e>a&&G>0||A===a)&&(G*=.32),(v<q&&z<0||v>Y&&z>0||q===Y)&&(z*=.32);const m=Math.min(.16,t*.14/O),$=Math.min(.16,s*.14/k);return{fx:Se(e+G,A-m,a+m),fy:Se(v+z,q-$,Y+$)}}const In=.2,As=.34,Ko=.86,Jo=1.07,Ms=220;function ei(t,s,r,i=As,n=In){const e=Number.isFinite(t)?t:s;if(e>=s&&e<=r)return e;if(e<s){const o=s-e;return s-i*(1-Math.exp(-o/Math.max(1e-6,i)))}const v=r*n,w=e-r;return r+v*(1-Math.exp(-w/Math.max(1e-6,v)))}function ti(t,s,r,i=As,n=In){const e=Number.isFinite(t)?t:s;if(e>=s&&e<=r)return e;if(e<s){const o=Math.min(.999,(s-e)/Math.max(1e-6,i));return s+i*Math.log(1-o)}const v=r*n,w=Math.min(.999,(e-r)/Math.max(1e-6,v));return r-v*Math.log(1-w)}function vn(t,s,r){return s<Ko&&t!=="continent"?"out":s>r*Jo&&t!=="zone"?"in":null}function ai(t,s,r,i){let n=t;if(s>0&&r)n=n>=0?n+s:s;else if(s<0&&i)n=n<=0?n+s:s;else return{accum:0,step:null};return n>=Ms?{accum:0,step:"out"}:n<=-Ms?{accum:0,step:"in"}:{accum:n,step:null}}function Pa(t,s){const r=eo(s.player),i=to(s.player),n=ao(s.player,s.serverNow),e=`
    <div class="talents-tabs" role="tablist" style="margin-bottom:5px;">
      <button type="button" class="talents-tab-btn${c.codexTab==="bestiary"?" active":""}" data-codex-tab="bestiary">
        ${se("scroll","px-icon-xs")} Bestiary (${r.discoveredCount}/${r.totalCount})
      </button>
      <button type="button" class="talents-tab-btn${c.codexTab==="rates"?" active":""}" data-codex-tab="rates">
        ${se("sparkle","px-icon-xs")} Rarity &amp; Rates
      </button>
    </div>
  `;if(c.codexTab==="bestiary"){const k=[{id:"all",label:"All"},{id:"meadows",label:"Meadows"},{id:"briarwood_thicket",label:"Briarwood"},{id:"goblin_outpost",label:"Goblin Camp"},{id:"sunken_catacombs",label:"Catacombs"},{id:"ruins",label:"Ruins"},{id:"ashen_citadel",label:"Citadel"},{id:"sunscorched_dunes",label:"Dunes"},{id:"mirage_canyon",label:"Mirage"},{id:"frostpeak_summit",label:"Frostpeak"},{id:"glacier_ridge",label:"Glacier"},{id:"obsidian_caldera",label:"Caldera"},{id:"caldera_core",label:"Core"},{id:"pq",label:"Dungeons"},{id:"world_boss",label:"World Boss"}],A=c.bestiarySearch.trim().toLowerCase(),a=i.filter(m=>c.bestiaryZoneFilter!=="all"&&m.primaryZoneTag!==c.bestiaryZoneFilter?!1:A?m.research.hasIdentity?m.name.toLowerCase().includes(A)||m.zoneLabel.toLowerCase().includes(A)||m.combatRole.toLowerCase().includes(A)||m.research.hasWeaknesses&&[...m.weaknessProfile.weaknesses,...m.weaknessProfile.resistances].some(b=>{const E=on[b];return E.label.toLowerCase().includes(A)||E.shortLabel.toLowerCase().includes(A)})?!0:m.drops.some($=>$.itemRevealed&&$.name.toLowerCase().includes(A)):!1:!0),q=(m,$)=>{const b=i.find(H=>H.templateId===m);if(!b)return;c.selectedBestiaryId=m;const E=s.getMonsterIconUrl(b.sprite),y=b.research;let x="";if(!y.hasIdentity)x=`
          <div class="equip-tooltip-head" style="align-items:flex-start;">
            <div class="bestiary-detail-avatar" style="width:44px; height:44px; flex-shrink:0;">
              <img src="${E}" alt="Unknown creature" class="bestiary-detail-sprite is-mystery" draggable="false" />
            </div>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:var(--ink-muted);">???</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="lvl-tag bestiary-tag-locked">Lv.?</span>
                <span class="bestiary-style-pill bestiary-tag-locked">Unrecorded</span>
              </div>
            </div>
          </div>
          <div class="bestiary-mastery-row" style="font-size:0.66rem;">
            <span>Research: <strong style="color:var(--ink-muted);">0 / ${He}</strong> (0%)</span>
            <span style="color:var(--ink-muted);">No Data Recorded</span>
          </div>
          <div class="skill-xp-track bestiary-research-track" style="margin:2px 0 6px;">
            <div class="skill-xp-fill" style="width:0%; background:linear-gradient(90deg,#f59e0b,#fde047);"></div>
          </div>
          <div class="bestiary-locked-dossier">
            <div class="bestiary-locked-title">Field Research Milestones (0 → ${He} Kills)</div>
            <div class="bestiary-locked-row"><span>${Le.identity} kill</span><span>Appearance, Name, Level &amp; Zone</span></div>
            <div class="bestiary-locked-row"><span>${Le.powerLevel}–${Le.vitals} kills</span><span>Power Level, HP / ATK / DEF &amp; +3% Gold</span></div>
            <div class="bestiary-locked-row"><span>${Le.weaknesses} kills</span><span>Combat Weaknesses (+15%) &amp; Resistances</span></div>
            <div class="bestiary-locked-row"><span>${Le.dropsStart}–${Le.dropsFull} kills</span><span>Progressive Drop Table Discovery</span></div>
            <div class="bestiary-locked-row"><span>${Le.ratesStart}–${He} kills</span><span>Special Traits &amp; Exact Drop % Rates</span></div>
          </div>
          <div class="bestiary-locked-hint">Defeat this creature in the wild to begin recording Bestiary data.</div>`;else{const H=b.bonus.tier>0?"★".repeat(b.bonus.tier)+"☆".repeat(4-b.bonus.tier):"",D=ro(b.powerLevel,n),_=b.bonus.tier>0?`+${Math.round((b.bonus.goldMult-1)*100)}% Gold${b.bonus.dropMult>1?` • +${Math.round((b.bonus.dropMult-1)*100)}% Drops`:""}`:"10 kills → +3% Gold",R=y.hasPowerLevel?`<span class="bestiary-power-pill" style="border-color:${D.color}66; color:${D.color};" title="Monster Power Level ${b.powerLevel} vs your Hero Power Level ${n} (${D.label})">PL ${b.powerLevel} • ${D.label}</span>`:`<span class="bestiary-power-pill bestiary-tag-locked" title="Defeat ${Le.powerLevel} to measure Power Level">PL ???</span>`,V=y.hasVitals?`<span>${se("heart","px-icon-xs")} ${b.maxHp} HP • ${se("sword_cross","px-icon-xs")} ${b.attack} ATK • ${se("shield","px-icon-xs")} ${b.defense} DEF</span>`:`<span class="bestiary-lock-inline">Combat Vitals (HP / ATK / DEF) unlock at ${Le.vitals} kills</span>`,S=y.hasPowerLevel?`<span>${se("coin","px-icon-xs")} ${b.goldMin}–${b.goldMax}g • ${se("sparkle","px-icon-xs")} ${b.xpReward} XP • Your PL: ${n}</span>`:`<span class="bestiary-lock-inline">Power Level &amp; XP/Gold rewards unlock at ${Le.powerLevel} kills</span>`;let d="";if(y.hasWeaknesses){const X=b.weaknessProfile.weaknesses.map(U=>{const P=on[U];return`<span class="bestiary-affinity-pill" style="color:${P.color}; border-color:${P.color}55; background:${P.bg};">${f(P.label)} +15%</span>`}).join(""),N=b.weaknessProfile.resistances.map(U=>{const P=on[U];return`<span class="bestiary-affinity-pill is-resist" style="border-color:${P.color}44;">${f(P.shortLabel)} -10%</span>`}).join(""),T=y.hasBehavior?`<div class="bestiary-behavior-list">${b.behaviorNotes.map(U=>`<div class="bestiary-behavior-line">• ${f(U)}</div>`).join("")}</div>`:`<div class="bestiary-lock-inline" style="margin-top:3px;">Special attacks &amp; combat cadence unlock at ${Le.behavior} kills</div>`;d=`
            <div class="bestiary-intel-box">
              <div class="bestiary-affinity-row">
                <span class="bestiary-affinity-lbl">Weak:</span>
                <div class="bestiary-affinity-pills">${X}</div>
                ${N?`<span class="bestiary-affinity-lbl" style="margin-left:4px;">Resist:</span><div class="bestiary-affinity-pills">${N}</div>`:""}
              </div>
              <div class="bestiary-tactic-tip">${f(b.weaknessProfile.tacticTip)}</div>
              ${T}
            </div>`}else d=`
            <div class="bestiary-intel-box is-locked">
              <span class="bestiary-lock-inline">Weaknesses, Resistances &amp; Tactics unlock at ${Le.weaknesses} kills (${Le.weaknesses-b.kills} to go)</span>
            </div>`;let h="";if(!y.hasDropsStarted)h=`
            <div class="bestiary-drops-wrap">
              <div class="item-stats-line" style="font-weight:700; color:var(--ink-muted); margin-bottom:3px;">Drop Table — Locked</div>
              <div class="bestiary-lock-inline">Defeat ${Le.dropsStart} to begin cataloging drops (${Le.dropsStart-b.kills} to go). Exact % rates calibrate from ${Le.ratesStart} → ${He} kills.</div>
            </div>`;else{const X=y.isComplete?`Drop Table (${b.drops.length} entries • 100% Calibrated)`:`Drop Table (${y.revealedDropItems}/${b.drops.length} items • ${y.revealedDropRates}/${b.drops.length} exact %)`,N=b.drops.map(T=>{if(!T.itemRevealed)return`
                  <span class="codex-drop-pill is-locked-drop" title="Defeat more of this creature (up to ${Le.dropsFull} kills) to uncover remaining drops">
                    <span class="codex-drop-mystery-badge">?</span>
                    <span style="color:var(--ink-muted);">??? <strong>?%</strong></span>
                  </span>`;const U=_e[T.rarity].color,P=ca(T.templateId),ne=Ls(T.templateId),ee=T.rateRevealed?`<strong style="color:${U}">${T.chancePct}%</strong>`:`<strong style="color:var(--ink-muted);" title="Reach ${Le.ratesStart}–${He} kills to calibrate exact drop %">?%</strong>`,te=T.rateRevealed?`${T.name} (${ne.label}) — ${T.chancePct}% drop rate (${_e[T.rarity].label}+)`:`${T.name} (${ne.label}) — Drop rate calibrating (reach ${He} kills for all exact %)`;return`
                <span class="codex-drop-pill" style="border-color:${U}55;" title="${f(te)}">
                  <img src="${P}" alt="" class="codex-drop-icon" draggable="false" />
                  <span>${f(T.name)} ${ee}${T.obtainedBefore?" ✓":""}</span>
                  ${_t(T.templateId,s.player,{mini:!0})}
                </span>`}).join("");h=`
            <div class="bestiary-drops-wrap" style="margin-top:2px;">
              <div class="item-stats-line" style="font-weight:700; color:var(--gold-bright); margin-bottom:4px;">${X}</div>
              <div class="codex-drop-list">${N||'<span style="color:var(--ink-muted)">Gold coins only</span>'}</div>
            </div>`}const g=y.isComplete?'<div class="bestiary-next-intel is-complete">✓ Complete Archive — All stats, weaknesses &amp; exact drop rates unlocked!</div>':`<div class="bestiary-next-intel">Next Intel (${y.nextUnlockKills} kills): <strong>${f(y.nextUnlockLabel??"")}</strong> <span>(${Math.max(1,(y.nextUnlockKills??1)-b.kills)} to go)</span></div>`;x=`
          <div class="equip-tooltip-head" style="align-items:flex-start;">
            <div class="bestiary-detail-avatar" style="width:44px; height:44px; flex-shrink:0;">
              <img src="${E}" alt="${f(b.name)}" class="bestiary-detail-sprite" draggable="false" />
            </div>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:var(--gold-bright);">${f(b.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="lvl-tag">Lv.${b.level}</span>
                <span class="bestiary-style-pill">${f(b.combatStyle)}</span>
                ${R}
              </div>
            </div>
          </div>
          <div class="bestiary-mastery-row" style="font-size:0.65rem;">
            <span>Research: <strong style="color:var(--gold-bright);">${Math.min(b.kills,He)}/${He}</strong> (${y.pct}%)${b.kills>He?` • ${b.kills} slain`:""}${H?` • <span style="color:#fde68a;">${H}</span>`:""}</span>
            <span style="color:#86efac;">${_}</span>
          </div>
          <div class="skill-xp-track bestiary-research-track" style="margin:2px 0 3px;">
            <div class="skill-xp-fill" style="width:${y.pct}%; background:${y.isComplete?"linear-gradient(90deg,#fbbf24,#fef08a)":"linear-gradient(90deg,#f59e0b,#fde047)"};"></div>
            <span class="bestiary-track-tick" style="left:10%;"></span>
            <span class="bestiary-track-tick" style="left:25%;"></span>
            <span class="bestiary-track-tick" style="left:50%;"></span>
          </div>
          ${g}
          <div class="equip-tooltip-stats bestiary-vitals-box">
            <div>${se("pin","px-icon-xs")} ${f(b.zoneLabel)} • <span style="color:var(--ink-muted);">${f(b.combatRole)}</span></div>
            <div>${V}</div>
            <div>${S}</div>
          </div>
          ${d}
          ${h}`}Aa({owner:"codex",key:`bestiary:${m}`,anchorEl:$,html:x,borderColor:y.isComplete?"#fbbf24":"#e5b864",preferredSide:"right",wide:!0,ariaLabel:y.hasIdentity?b.name:"Unrecorded Creature",bindEvents:H=>{H.querySelector("[data-close-tt]")?.addEventListener("click",()=>{re("codex")})}})},Y=k.map(m=>`<button type="button" class="bestiary-filter-chip${c.bestiaryZoneFilter===m.id?" active":""}" data-bestiary-zone="${m.id}">${m.label}</button>`).join(""),G=a.length===0?`<p style="color:var(--ink-muted); font-size:0.76rem; grid-column:1 / -1; margin:8px 0;">No researched creatures or revealed drops match "${f(c.bestiarySearch)}".</p>`:a.map(m=>{const $=s.getMonsterIconUrl(m.sprite),b=c.activeEquipTooltipOwner==="codex"&&c.selectedBestiaryId===m.templateId,E=m.research,y=E.hasIdentity,x=m.bonus.tier>0?"★".repeat(m.bonus.tier)+"☆".repeat(4-m.bonus.tier):"",H=y?E.isComplete?"★★★★ 100%":x?`${x} ${E.pct}%`:`${E.stageLabel} • ${E.pct}%`:"0% • Unknown",D=y?`${m.name} (Lv.${m.level}) • Research ${E.pct}% (${m.kills}/${He} kills)`:"Unrecorded creature — defeat in the wild to begin Bestiary research";return`
                <button
                  type="button"
                  class="bestiary-icon-card${b?" is-selected":""}${y?"":" is-undiscovered"}${E.isComplete?" is-mastered":""}"
                  data-bestiary-id="${m.templateId}"
                  data-tt-anchor="1"
                  data-tt-owner="codex"
                  title="${f(D)}"
                >
                  <img src="${$}" alt="${y?f(m.name):"Unknown creature"}" class="bestiary-sprite-img" draggable="false" />
                  <span class="bestiary-card-lv${y?"":" is-unknown"}">${y?`Lv.${m.level}`:"Lv.?"}</span>
                  <span class="bestiary-card-name${y?"":" is-unknown"}">${y?f(m.name):"???"}</span>
                  <span class="bestiary-card-stars${y?"":" is-unknown"}">${H}</span>
                  <span class="bestiary-card-meter"><span class="bestiary-card-meter-fill${E.isComplete?" is-complete":""}" style="width:${E.pct}%;"></span></span>
                </button>`}).join("");t.innerHTML=`
      ${e}
      <div class="bestiary-summary-strip">
        <span>Discovered: <strong style="color:var(--gold-bright);">${r.discoveredCount}/${r.totalCount}</strong></span>
        <span>Complete (100): <strong style="color:#86efac;">${r.masteredCount}</strong></span>
        <span>Archive: <strong style="color:#fde68a;">${r.avgResearchPct}%</strong></span>
        <span>Slain: <strong>${r.totalKills}</strong></span>
      </div>
      <div class="ge-toolbar" style="margin-bottom:4px;">
        <input id="bestiary-search-input" class="ge-search-input" type="search" placeholder="Search researched monsters, weaknesses, or drops..." value="${f(c.bestiarySearch)}" />
      </div>
      <div class="bestiary-filter-row is-scroll-strip">${Y}</div>
      <div class="compact-inspector-hint" style="margin:3px 0 5px; padding:3px 7px;">0 kills = no data • Hunt to 100 kills for Power, Weaknesses &amp; exact %.</div>
      <div class="bestiary-icon-grid">${G}</div>
    `,xs(t,"codex");const z=t.querySelector("#bestiary-search-input");if(z?.addEventListener("input",()=>{c.bestiarySearch=z.value,re("codex"),Pa(t,s);const m=t.querySelector("#bestiary-search-input");m&&(m.focus(),m.setSelectionRange(m.value.length,m.value.length))}),t.querySelectorAll("[data-codex-tab]").forEach(m=>{m.addEventListener("click",()=>{re("codex"),c.codexTab=m.dataset.codexTab,Pa(t,s)})}),t.querySelectorAll("[data-bestiary-zone]").forEach(m=>{m.addEventListener("click",()=>{re("codex"),c.bestiaryZoneFilter=m.dataset.bestiaryZone??"all",Pa(t,s)})}),t.querySelectorAll("[data-bestiary-id]").forEach(m=>{m.addEventListener("click",()=>{const $=m.dataset.bestiaryId??"";$&&(c.activeEquipTooltipOwner==="codex"&&c.activeEquipTooltipKey===`bestiary:${$}`?re("codex"):q($,m))})}),c.activeEquipTooltipOwner==="codex"&&c.selectedBestiaryId){const m=t.querySelector(`[data-bestiary-id="${c.selectedBestiaryId}"]`);m?q(c.selectedBestiaryId,m):re("codex")}return}const v=ho.map(k=>{const A=_e[k];return`
      <tr>
        <td style="color:${A.color}; font-weight:700;">${A.label}</td>
        <td>${A.weight}%</td>
        <td>${Math.round(A.statMultiplier*100)}%</td>
        <td>+${A.bonusAffixCount} random affixes</td>
      </tr>`}).join(""),w=i.filter(k=>k.research.hasDropsStarted),o=w.map(k=>{const A=k.drops.filter(q=>q.itemRevealed).map(q=>{const Y=_e[q.rarity].color,G=ca(q.templateId),z=q.rateRevealed?`<strong style="color:${Y}">${q.chancePct}%</strong>`:'<strong style="color:var(--ink-muted);">?%</strong>';return`<span class="codex-drop-pill" style="border-color:${Y}44;"><img src="${G}" alt="" class="codex-drop-icon" draggable="false" /><span>${f(q.name)} ${z}${q.obtainedBefore?" ✓":""}</span>${_t(q.templateId,s.player,{mini:!0})}</span>`}),a=k.drops.length-A.length;return a>0&&A.push(`<span class="codex-drop-pill is-locked-drop"><span class="codex-drop-mystery-badge">?</span><span style="color:var(--ink-muted);">+${a} uncataloged</span></span>`),`
        <tr>
          <td>
            <strong>${f(k.name)}</strong>${k.isBoss?` ${se("crown","px-icon-xs")}`:""}
            <br/>
            <span style="color:var(--ink-muted)">Lv.${k.level} • PL ${k.powerLevel} • Research ${k.research.pct}% (${Math.min(k.kills,He)}/${He})</span>
          </td>
          <td><div class="codex-drop-list">${A.join("")}</div></td>
        </tr>`}).join(""),O=w.length===0?`<div class="bestiary-intel-box is-locked" style="margin-top:6px;">
           <div style="font-weight:700; color:var(--gold-bright); margin-bottom:2px;">No Creature Drop Archives Yet</div>
           <div class="bestiary-lock-inline">Defeat ${Le.dropsStart}+ of any creature to start recording its drops here. Exact % drop rates calibrate between ${Le.ratesStart} and ${He} kills!</div>
         </div>`:`<table class="codex-table">
           <thead><tr><th>Researched Creature</th><th>Cataloged Drops</th></tr></thead>
           <tbody>${o}</tbody>
         </table>`;t.innerHTML=`
    ${e}
    <div>
      <h3 class="section-heading">Item Rarity Drop Weights</h3>
      <table class="codex-table">
        <thead><tr><th>Rarity</th><th>Base Weight</th><th>Stat Scale</th><th>Bonus Rolls</th></tr></thead>
        <tbody>${v}</tbody>
      </table>
    </div>
    <div>
      <h3 class="section-heading">Researched Monster Drop Archive (${w.length}/${i.length})</h3>
      ${O}
    </div>
  `,t.querySelectorAll("[data-codex-tab]").forEach(k=>{k.addEventListener("click",()=>{c.codexTab=k.dataset.codexTab,Pa(t,s)})})}function Xt(t,s){const{player:r,market:i,compactPhone:n,serverNow:e}=s,v=i?.listings??[],w=i?.myListings??[],o=i?.buyOrders??[],O=i?.myBuyOrders??[],k=i?.mailbox??[],A=i?.recentSales??[],a=i?.priceStats??{},q=_=>{if(!_)return"72h";const R=Math.max(0,_-e),V=Math.ceil(R/36e5);return V<=1?"<1h left":`${V}h left`},Y=_=>{const R=a[_];return R?`<span class="item-rarity-pill" style="color:#93c5fd; border-color:rgba(147,197,253,0.4);" title="Rolling 60-sale median ${R.medianUnitPrice.toLocaleString()}g, avg ${R.avgUnitPrice.toLocaleString()}g (${R.volume} sold)">Med ${R.medianUnitPrice.toLocaleString()}g</span>`:""},G=`
    <div class="talents-tabs" role="tablist">
      <button type="button" class="talents-tab-btn${c.marketTab==="browse"?" active":""}" data-ge-tab="browse" id="tab-ge-browse">
        Browse (${v.length})
      </button>
      <button type="button" class="talents-tab-btn${c.marketTab==="buy_orders"?" active":""}" data-ge-tab="buy_orders" id="tab-ge-buy-orders">
        Buy Orders (${o.length})
      </button>
      <button type="button" class="talents-tab-btn${c.marketTab==="sell"?" active":""}" data-ge-tab="sell" id="tab-ge-sell">
        Sell (${w.length}/${xa})
      </button>
      <button type="button" class="talents-tab-btn${c.marketTab==="mailbox"?" active":""}" data-ge-tab="mailbox" id="tab-ge-mailbox">
        Mailbox${k.length>0?` <span class="tab-badge-gold">${k.length}</span>`:" (0)"}
      </button>
      <button type="button" class="talents-tab-btn${c.marketTab==="recent"?" active":""}" data-ge-tab="recent" id="tab-ge-recent">
        Sales (${A.length})
      </button>
    </div>
  `;let z=null;const m=_=>{const R=_.trim().toLowerCase(),V=v.filter(S=>{if(c.marketCategoryFilter!=="all"&&S.category!==c.marketCategoryFilter)return!1;if(c.marketClassOnly){const d=da[S.item.templateId],h=S.item.classRestriction??d?.classRestriction;if(h&&h!==r.classId)return!1}return!(R&&!S.item.name.toLowerCase().includes(R)&&!S.sellerName.toLowerCase().includes(R))}).sort((S,d)=>c.marketSort==="price_asc"?S.priceGold-d.priceGold:c.marketSort==="price_desc"?d.priceGold-S.priceGold:(d.listedAt??0)-(S.listedAt??0));return V.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:8px 0;">No active listings match this filter. List an item under Sell or post a Buy Order!</p>':V.map(S=>{const d=S.item,h=_e[d.rarity],g=d.upgradeLevel>0?` +${d.upgradeLevel}`:"",X=d.quantity>1?` ×${d.quantity}`:"",N=d.kind==="equipment"?dn(d):void 0,T=S.sellerId===r.id,U=r.gold>=S.priceGold,P=c.activeEquipTooltipOwner==="market"&&c.inspectedMarketListingId===S.id,ne=!n&&d.kind==="equipment"&&d.slot?_a(r,N,d.slot,!0):"";return`
          <div class="ge-listing-card${P?" is-selected":""}" style="border-color:${P?"#ffe07d":`${h.color}55`};">
            <button
              type="button"
              class="ge-listing-inspect-btn"
              data-ge-inspect="${S.id}"
              data-tt-anchor="1"
              data-tt-owner="market"
              title="Tap to inspect full item stats"
            >
              ${jt(d.templateId,d.rarity,{upgradeLevel:d.upgradeLevel,quantity:d.quantity,compact:!0,viewerClassId:r.classId})}
            </button>
            <div class="ge-listing-info" data-ge-inspect="${S.id}" style="cursor:pointer;">
              <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                <strong style="color:${h.color}">${f(d.name)}${g}${X}</strong>
                ${_t(d,r)}
                ${Y(d.templateId)}
              </div>
              <span class="ge-listing-sub">${d.kind==="equipment"?gn(N??{}):f(d.description)}</span>
              ${ne}
              <span class="ge-listing-seller">Seller: <strong>${f(S.sellerName)}</strong>${T?" (You)":""} • ${q(S.expiresAt)}</span>
            </div>
            <div class="ge-listing-actions">
              <span class="ge-price-tag">${S.priceGold.toLocaleString()}g</span>
              ${T?`<button type="button" class="btn-secondary btn-xs" data-ge-cancel="${S.id}">Cancel</button>`:`<button type="button" class="btn-primary btn-xs" data-ge-buy="${S.id}" data-ge-price="${S.priceGold}" ${U?"":"disabled"}>Buy</button>`}
            </div>
          </div>`}).join("")};let $="",b=null;if(c.marketTab==="browse"){z=(V,S)=>{const d=v.find(ne=>ne.id===V);if(!d)return;c.inspectedMarketListingId=d.id;const h=d.item,g=_e[h.rarity],X=h.kind==="equipment"?dn(h):void 0,N=h.kind==="equipment"&&h.slot?_a(r,X,h.slot,!1):"",T=d.sellerId===r.id,U=r.gold>=d.priceGold,P=`
        <div class="equip-tooltip-head">
          ${jt(h.templateId,h.rarity,{upgradeLevel:h.upgradeLevel,quantity:h.quantity,compact:!0,viewerClassId:r.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${g.color}">${f(h.name)}${h.upgradeLevel>0?` +${h.upgradeLevel}`:""}${h.quantity>1?` ×${h.quantity}`:""}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:${g.color};">${g.label}</span>
              ${_t(h,r)}
              ${vo(h)}
              ${Y(h.templateId)}
            </div>
          </div>
        </div>
        ${X?`<div class="equip-tooltip-stats">${gn(X)}</div>`:`<div class="equip-tooltip-stats">${f(h.description)}</div>`}
        ${wo(h,!1)}
        ${N}
        <div style="font-size:0.68rem; color:var(--ink-muted); margin-top:2px;">
          Seller: <strong>${f(d.sellerName)}</strong> • Price: <strong style="color:var(--gold-bright);">${d.priceGold.toLocaleString()}g</strong> • ${q(d.expiresAt)}
        </div>
        <div class="equip-tooltip-actions">
          ${T?'<button type="button" class="btn-secondary btn-xs" id="btn-ge-tt-cancel">Cancel Listing</button>':`<button type="button" class="btn-primary btn-xs" id="btn-ge-tt-buy" data-ge-price="${d.priceGold}" ${U?"":"disabled"}>Buy (${d.priceGold.toLocaleString()}g)</button>`}
        </div>`;Aa({owner:"market",key:`ge-browse:${d.id}`,anchorEl:S,html:P,borderColor:g.color,preferredSide:"right",wide:!0,ariaLabel:h.name,bindEvents:ne=>{ne.querySelector("[data-close-tt]")?.addEventListener("click",()=>{re("market")}),ne.querySelector("#btn-ge-tt-cancel")?.addEventListener("click",()=>{re("market"),s.send({type:"market_cancel",listingId:d.id})});const ee=ne.querySelector("#btn-ge-tt-buy");ee?.addEventListener("click",()=>{if(d.priceGold>=250&&ee.dataset.confirmed!=="1"){ee.dataset.confirmed="1",ee.textContent=`Confirm ${d.priceGold.toLocaleString()}g?`,ee.classList.add("btn-danger");return}re("market"),s.send({type:"market_buy",listingId:d.id})})}})};const _=no.map(V=>`<button type="button" class="hs-cat-pill${c.marketCategoryFilter===V.id?" active":""}" data-ge-cat="${V.id}">${f(V.label)}</button>`).join(""),R=[{id:"newest",label:"Newest"},{id:"price_asc",label:"Price ↑"},{id:"price_desc",label:"Price ↓"}].map(V=>`<button type="button" class="hs-cat-pill${c.marketSort===V.id?" active":""}" data-ge-sort="${V.id}">${V.label}</button>`).join("");$=`
      <div class="ge-toolbar">
        <input id="ge-search-input" class="ge-search-input" type="search" placeholder="Search item or seller..." value="${f(c.marketSearchQuery)}" />
        <button type="button" class="btn-secondary btn-xs" id="btn-ge-refresh">Refresh</button>
      </div>
      <div class="hs-cat-group">${_}</div>
      <div class="ge-sort-row">
        <div class="ge-sort-pills">${R}</div>
        <button type="button" class="hs-cat-pill${c.marketClassOnly?" active":""}" id="btn-ge-class-only" title="Hide gear restricted to other classes">My Class</button>
      </div>
      <div id="ge-listings-wrap" class="ge-list">${m(c.marketSearchQuery)}</div>
    `}else if(c.marketTab==="buy_orders"){const _=Object.values(da).filter(P=>P.kind!=="quest").sort((P,ne)=>P.name.localeCompare(ne.name)),R=c.marketBuyOrderSearch.trim().toLowerCase(),V=R?_.filter(P=>P.name.toLowerCase().includes(R)||P.id.toLowerCase().includes(R)):_,S=V.find(P=>P.id===c.marketBuyOrderTemplateId)??V[0]??_[0];S&&c.marketBuyOrderTemplateId!==S.id&&(c.marketBuyOrderTemplateId=S.id);const d=S?a[S.id]:void 0,h=S?.stackable?Math.max(1,Math.min(99,c.marketBuyOrderQty)):1,g=Math.max(1,Math.floor(Number(c.marketBuyOrderPrice)||1)),X=h*g,N=!!S&&O.length<ia&&r.gold>=X,T=O.length===0?`<p style="color:var(--ink-muted); font-size:0.74rem; margin:4px 0;">No active Buy Orders (${ia} slots free).</p>`:O.map(P=>{const ne=_e[P.rarity]??_e.common;return`
                <div class="ge-listing-card" style="border-color:${ne.color}55;">
                  ${jt(P.templateId,P.rarity,{quantity:P.quantity-P.filledQuantity,compact:!0,viewerClassId:r.classId})}
                  <div class="ge-listing-info">
                    <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                      <strong style="color:${ne.color}">${f(P.itemName)}</strong>
                      <span class="item-rarity-pill">${P.filledQuantity}/${P.quantity} filled</span>
                    </div>
                    <span class="ge-listing-sub">Max <strong style="color:var(--gold-bright)">${P.maxUnitPrice.toLocaleString()}g</strong> ea • Escrow: ${P.escrowedGold.toLocaleString()}g • ${q(P.expiresAt)}</span>
                  </div>
                  <button type="button" class="btn-secondary btn-xs" data-ge-cancel-order="${P.id}">Cancel</button>
                </div>`}).join(""),U=o.length===0?'<p style="color:var(--ink-muted); font-size:0.74rem; margin:4px 0;">No standing Buy Orders yet. Post a bid above — matching listings auto-fill instantly!</p>':o.slice(0,20).map(P=>{const ne=_e[P.rarity]??_e.common,ee=Math.max(1,P.quantity-P.filledQuantity);return`
                <div class="ge-sale-row">
                  <img src="${ca(P.templateId)}" alt="" class="cook-ing-icon" style="width:22px; height:22px;" draggable="false" />
                  <div style="flex:1; min-width:0;">
                    <strong style="color:${ne.color}; font-size:0.76rem;">${f(P.itemName)} ×${ee}</strong>
                    <div style="font-size:0.65rem; color:var(--ink-muted);">Buyer: ${f(P.buyerName)} • ${q(P.expiresAt)}</div>
                  </div>
                  <span class="ge-price-tag">${P.maxUnitPrice.toLocaleString()}g/ea</span>
                </div>`}).join("");$=`
      <div class="pq-card" style="margin-bottom:8px;">
        <div class="pq-card-head">
          <strong>Post Buy Order (72h Escrow)</strong>
          <span class="item-rarity-pill">${O.length}/${ia}</span>
        </div>
        <div style="font-size:0.7rem; color:var(--ink-muted); margin-bottom:6px;">
          Matches cheaper Sell listings immediately and refunds any price savings! Unfilled bids auto-refund after 72h.
        </div>
        <div style="display:flex; flex-direction:column; gap:6px;">
          <input id="ge-bo-search" class="ge-search-input" type="search" placeholder="Filter item catalog..." value="${f(c.marketBuyOrderSearch)}" />
          <select id="ge-bo-select" style="width:100%; padding:6px 8px; border-radius:6px; background:rgba(16,13,10,0.85); border:1px solid rgba(229,190,106,0.35); color:#f4ecdf; font-size:0.78rem;">
            ${V.slice(0,120).map(P=>`<option value="${f(P.id)}"${S?.id===P.id?" selected":""}>${f(P.name)}${a[P.id]?` (Med ${a[P.id].medianUnitPrice}g)`:""}</option>`).join("")}
          </select>
          <div class="ge-sell-controls">
            <label class="ge-field">
              <span>Qty${S?.stackable?" (1-99)":" (1)"}</span>
              <input id="ge-bo-qty" type="number" min="1" max="${S?.stackable?99:1}" value="${h}" ${S?.stackable?"":"disabled"} />
            </label>
            <label class="ge-field">
              <span>Max Gold / Unit</span>
              <input id="ge-bo-price" type="number" min="1" max="9999999" value="${f(c.marketBuyOrderPrice)}" />
            </label>
          </div>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap; font-size:0.7rem; color:var(--ink-muted);">
            <span id="ge-bo-escrow-preview">Escrow Total: <strong style="color:var(--gold-bright);">${X.toLocaleString()}g</strong>${d?` • Recent Med: ${d.medianUnitPrice.toLocaleString()}g`:""}</span>
            <button type="button" class="btn-primary btn-xs" id="btn-ge-post-buy-order" ${N?"":"disabled"}>Post Buy Order</button>
          </div>
        </div>
      </div>
      <div>
        <h3 class="section-heading">Your Buy Orders (${O.length}/${ia})</h3>
        <div class="ge-list">${T}</div>
      </div>
      <div>
        <h3 class="section-heading">Realm Open Bids (${o.length})</h3>
        <div class="ge-list">${U}</div>
      </div>
    `}else if(c.marketTab==="sell"){const _=r.inventory.filter(S=>!S.locked);b=(S,d)=>{const h=a[S.templateId];if(c.selectedSellItemId!==S.id){c.selectedSellItemId=S.id;const ae=h?.medianUnitPrice??Math.max(10,S.sellValue*3);c.selectedSellUnitPrice=ae,c.selectedSellPrice=String(ae*Math.max(1,S.quantity)),c.selectedSellQty=S.quantity}const X=!!(da[S.templateId]?.stackable&&S.quantity>1),N=Math.max(1,Math.floor(Number(c.selectedSellPrice)||1)),{feeGold:T,sellerNetGold:U}=bs(N),P=_e[S.rarity],ne=S.kind==="equipment"?dn(S):void 0,ee=S.kind==="equipment"&&S.slot?_a(r,ne,S.slot,!0):"",te=o.filter(ae=>ae.templateId===S.templateId&&ae.buyerId!==r.id).sort((ae,ve)=>ve.maxUnitPrice-ae.maxUnitPrice)[0],le=`
        <div class="equip-tooltip-head">
          ${jt(S.templateId,S.rarity,{upgradeLevel:S.upgradeLevel,quantity:S.quantity,compact:!0,viewerClassId:r.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${P.color}">${f(S.name)}${S.upgradeLevel>0?` +${S.upgradeLevel}`:""}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${_t(S,r)}
              <span class="item-rarity-pill">Vendor ${S.sellValue}g</span>
              ${h?`<span class="item-rarity-pill" style="color:#93c5fd;">Med ${h.medianUnitPrice.toLocaleString()}g (${h.volume} sold)</span>`:""}
            </div>
          </div>
        </div>
        ${ne?`<div class="equip-tooltip-stats">${gn(ne)}</div>`:""}
        ${ee}
        ${te?`<div style="font-size:0.68rem; color:#86efac; margin-top:2px;">Top Buy Order: <strong>${te.maxUnitPrice.toLocaleString()}g/ea</strong> (×${te.quantity-te.filledQuantity}) — pricing ≤ that fills instantly!</div>`:""}
        <div style="font-size:0.66rem; color:var(--ink-muted);">5% GE fee on sales ≥ 20g • Expires in 72h</div>
        <div class="ge-sell-controls" style="margin-top:2px;">
          ${X?`<label class="ge-field"><span>Qty (1-${S.quantity})</span><input id="ge-sell-qty" type="number" min="1" max="${S.quantity}" value="${Math.min(S.quantity,Math.max(1,c.selectedSellQty))}" /></label>`:""}
          <label class="ge-field">
            <span>Total Price (Gold)</span>
            <input id="ge-sell-price" type="number" min="1" max="9999999" value="${f(c.selectedSellPrice)}" />
          </label>
        </div>
        <div id="ge-fee-preview" style="font-size:0.68rem; color:var(--ink-muted);">
          Estimated payout: <strong style="color:#6ee787;">+${U.toLocaleString()}g</strong>${T>0?` (after ${T.toLocaleString()}g 5% fee)`:" (no fee under 20g)"}
        </div>
        <div class="equip-tooltip-actions">
          ${te?'<button type="button" class="btn-secondary btn-xs" id="btn-ge-match-bid">Match Top Bid</button>':""}
          ${h?'<button type="button" class="btn-secondary btn-xs" id="btn-ge-match-median">Match Med</button>':""}
          <button type="button" class="btn-primary btn-xs" id="btn-ge-list-submit" ${w.length>=xa?"disabled":""}>
            List on Exchange
          </button>
        </div>`;Aa({owner:"market",key:`ge-sell:${S.id}`,anchorEl:d,html:le,borderColor:P.color,preferredSide:"right",wide:!0,ariaLabel:`List ${S.name}`,bindEvents:ae=>{ae.querySelector("[data-close-tt]")?.addEventListener("click",()=>{re("market")});const ve=ae.querySelector("#ge-sell-price"),Fe=ae.querySelector("#ge-sell-qty"),De=()=>{const Ee=ae.querySelector("#ge-fee-preview");if(Ee){const Pe=Math.max(1,Math.floor(Number(c.selectedSellPrice)||1)),Et=bs(Pe);Ee.innerHTML=`Estimated payout: <strong style="color:#6ee787;">+${Et.sellerNetGold.toLocaleString()}g</strong>${Et.feeGold>0?` (after ${Et.feeGold.toLocaleString()}g 5% fee)`:" (no fee under 20g)"}`}};ve?.addEventListener("input",()=>{c.selectedSellPrice=ve.value;const Ee=Fe?Math.max(1,Math.floor(Number(Fe.value)||1)):Math.max(1,S.quantity),Pe=Math.max(1,Math.floor(Number(ve.value)||1));c.selectedSellUnitPrice=Pe/Ee,De()}),Fe?.addEventListener("input",()=>{const Ee=Math.min(S.quantity,Math.max(1,Math.floor(Number(Fe.value)||1)));if(c.selectedSellQty=Ee,ve&&c.selectedSellUnitPrice>0){const Pe=Math.max(1,Math.round(c.selectedSellUnitPrice*Ee));c.selectedSellPrice=String(Pe),ve.value=String(Pe),De()}}),ae.querySelector("#btn-ge-match-bid")?.addEventListener("click",()=>{if(!te||!ve)return;const Ee=Fe?Math.min(S.quantity,Math.max(1,Math.floor(Number(Fe.value)||1))):S.quantity;c.selectedSellUnitPrice=te.maxUnitPrice;const Pe=Math.max(1,te.maxUnitPrice*Ee);c.selectedSellPrice=String(Pe),ve.value=String(Pe),De()}),ae.querySelector("#btn-ge-match-median")?.addEventListener("click",()=>{if(!h||!ve)return;const Ee=Fe?Math.min(S.quantity,Math.max(1,Math.floor(Number(Fe.value)||1))):S.quantity;c.selectedSellUnitPrice=h.medianUnitPrice;const Pe=Math.max(1,h.medianUnitPrice*Ee);c.selectedSellPrice=String(Pe),ve.value=String(Pe),De()}),ae.querySelector("#btn-ge-list-submit")?.addEventListener("click",()=>{const Ee=Math.floor(Number(ve?.value??c.selectedSellPrice)),Pe=Fe?Math.floor(Number(Fe.value)):void 0;re("market"),s.send({type:"market_list_item",itemId:S.id,priceGold:Ee,quantity:Pe})})}})};const R=w.length===0?`<p style="color:var(--ink-muted); font-size:0.74rem; margin:4px 0;">No active listings yet (${xa} slots free).</p>`:w.map(S=>{const d=_e[S.item.rarity],h=S.item.quantity>1?` ×${S.item.quantity}`:"",g=S.item.upgradeLevel>0?` +${S.item.upgradeLevel}`:"";return`
                <div class="ge-listing-card" style="border-color:${d.color}55;">
                  ${jt(S.item.templateId,S.item.rarity,{upgradeLevel:S.item.upgradeLevel,quantity:S.item.quantity,compact:!0,viewerClassId:r.classId})}
                  <div class="ge-listing-info">
                    <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                      <strong style="color:${d.color}">${f(S.item.name)}${g}${h}</strong>
                      ${_t(S.item,r)}
                    </div>
                    <span class="ge-listing-sub">Listed for <strong style="color:var(--gold-bright)">${S.priceGold.toLocaleString()}g</strong> • ${q(S.expiresAt)}</span>
                  </div>
                  <button type="button" class="btn-secondary btn-xs" data-ge-cancel="${S.id}">Cancel</button>
                </div>`}).join("");$=`
      <div>
        <h3 class="section-heading">List Item from Backpack</h3>
        ${_.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:6px 0;">No unlocked items in your Backpack to list. Unlock items in Bag to trade them.</p>':`
          <div class="compact-inspector-hint" style="margin-bottom:6px;">Tap any unlocked Backpack item below to see Price Guide &amp; list it.</div>
          <div class="compact-icon-grid" style="margin-bottom:8px;">
            ${_.map(S=>{const d=_e[S.rarity],h=Ls(S),g=c.activeEquipTooltipOwner==="market"&&c.selectedSellItemId===S.id;return`
                  <button
                    type="button"
                    class="compact-icon-tile${g?" is-selected":""}"
                    data-ge-pick="${S.id}"
                    data-tt-anchor="1"
                    data-tt-owner="market"
                    data-base-border-color="${d.color}"
                    style="border-color:${g?"#ffe07d":d.color};"
                    title="${f(S.name)} • ${f(h.label)}"
                  >
                    <img src="${ca(S.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${S.upgradeLevel>0?`<span class="compact-tile-upg">+${S.upgradeLevel}</span>`:""}
                    ${S.quantity>1?`<span class="compact-tile-qty">×${S.quantity}</span>`:$o(S,r.classId,"is-br")}
                  </button>`}).join("")}
          </div>`}
      </div>
      <div>
        <h3 class="section-heading">Your Active Listings (${w.length}/${xa})</h3>
        <div class="ge-list">${R}</div>
      </div>
    `}else if(c.marketTab==="mailbox"){const _=k.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:8px 0;">Your Grand Exchange Mailbox is empty. Gold from sales, filled Buy Orders &amp; 72h returns arrive here!</p>':k.map(R=>{const V=R.kind==="sale_gold"||R.kind==="buy_order_refund",S=R.kind==="sale_gold"?`${se("coin","px-icon-xs")} +${(R.gold??0).toLocaleString()}g Sale Payout`:R.kind==="buy_order_refund"?`${se("coin","px-icon-xs")} +${(R.gold??0).toLocaleString()}g Buy Order Refund`:R.kind==="buy_order_item"?`${se("crate","px-icon-xs")} Bought: ${f(R.item?.name??"Item")}${(R.item?.quantity??1)>1?` ×${R.item.quantity}`:""}`:`${se("crate","px-icon-xs")} Returned: ${f(R.item?.name??"Item")}`;return`
                <div class="ge-listing-card">
                  <div class="ge-listing-info">
                    <strong style="color:${V?"#fde047":"#7dd3fc"};">${S}</strong>
                    <span class="ge-listing-sub">${f(R.summary)}</span>
                  </div>
                  <button type="button" class="btn-primary btn-xs" data-ge-claim="${R.id}">Claim</button>
                </div>`}).join("");$=`
      <div class="ge-toolbar" style="justify-content:space-between;">
        <span style="font-size:0.74rem; color:var(--ink-muted);">Sales &amp; Buy Orders complete even while offline!</span>
        <button type="button" class="btn-primary btn-xs" id="btn-ge-claim-all" ${k.length===0?"disabled":""}>Claim All (${k.length})</button>
      </div>
      <div class="ge-list">${_}</div>
    `}else $=`
      <div class="ge-toolbar" style="justify-content:space-between;">
        <span style="font-size:0.74rem; color:var(--ink-muted);">Recent completed Realm trades (powers Price Guide)</span>
        <button type="button" class="btn-secondary btn-xs" id="btn-ge-refresh">Refresh</button>
      </div>
      <div class="ge-list">${A.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:8px 0;">No completed Grand Exchange trades recorded yet.</p>':A.map(R=>{const V=_e[R.rarity]??_e.common;return`
                <div class="ge-sale-row">
                  <img src="${ca(R.templateId)}" alt="" class="cook-ing-icon" style="width:22px; height:22px;" draggable="false" />
                  <div style="flex:1; min-width:0;">
                    <strong style="color:${V.color}; font-size:0.78rem;">${f(R.itemName)}${R.quantity>1?` ×${R.quantity}`:""}</strong>
                    <div style="font-size:0.66rem; color:var(--ink-muted);">${f(R.sellerName)} → ${f(R.buyerName)}</div>
                  </div>
                  <span class="ge-price-tag">${R.priceGold.toLocaleString()}g</span>
                </div>`}).join("")}</div>
    `;t.innerHTML=`
    <div class="ge-gold-strip">
      <span>${se("npc_exchange_clerk","px-icon-sm")} <strong>Clerk Aurelia's Grand Exchange</strong></span>
      <span style="color:var(--gold-bright); font-weight:700;">${se("coin","px-icon-xs")} ${r.gold.toLocaleString()}g</span>
    </div>
    ${G}
    ${$}
  `,xs(t,"market"),t.querySelectorAll("[data-ge-tab]").forEach(_=>{_.addEventListener("click",()=>{re("market"),c.marketTab=_.dataset.geTab,Xt(t,s)})}),t.querySelectorAll("[data-ge-cat]").forEach(_=>{_.addEventListener("click",()=>{re("market"),c.marketCategoryFilter=_.dataset.geCat??"all",Xt(t,s)})}),t.querySelectorAll("[data-ge-sort]").forEach(_=>{_.addEventListener("click",()=>{re("market"),c.marketSort=_.dataset.geSort??"newest",Xt(t,s)})}),t.querySelector("#btn-ge-class-only")?.addEventListener("click",()=>{re("market"),c.marketClassOnly=!c.marketClassOnly,Xt(t,s)});const E=_=>{_.querySelectorAll("[data-ge-buy]").forEach(R=>{R.addEventListener("click",()=>{const V=R.dataset.geBuy,S=Number(R.dataset.gePrice??0);if(V){if(S>=250&&R.dataset.confirmed!=="1"){R.dataset.confirmed="1",R.textContent=`Confirm ${S.toLocaleString()}g?`,R.classList.add("btn-danger");return}re("market"),s.send({type:"market_buy",listingId:V})}})}),_.querySelectorAll("[data-ge-cancel]").forEach(R=>{R.addEventListener("click",()=>{const V=R.dataset.geCancel;V&&(re("market"),s.send({type:"market_cancel",listingId:V}))})}),_.querySelectorAll("[data-ge-inspect]").forEach(R=>{R.addEventListener("click",()=>{const V=R.dataset.geInspect;if(!V||!z)return;const S=R.closest(".ge-listing-card")?.querySelector("button[data-ge-inspect]")??R;c.activeEquipTooltipOwner==="market"&&c.activeEquipTooltipKey===`ge-browse:${V}`?re("market"):z(V,S)})})};E(t);const y=t.querySelector("#ge-search-input");y?.addEventListener("input",()=>{c.marketSearchQuery=y.value;const _=t.querySelector("#ge-listings-wrap");_&&(_.innerHTML=m(c.marketSearchQuery),E(_))});const x=t.querySelector("#ge-bo-search");x?.addEventListener("input",()=>{c.marketBuyOrderSearch=x.value,Xt(t,s);const _=t.querySelector("#ge-bo-search");_&&(_.focus(),_.setSelectionRange(_.value.length,_.value.length))});const H=t.querySelector("#ge-bo-select");H?.addEventListener("change",()=>{c.marketBuyOrderTemplateId=H.value;const _=a[H.value];_&&(c.marketBuyOrderPrice=String(_.medianUnitPrice)),Xt(t,s)});const D=()=>{const _=t.querySelector("#ge-bo-qty"),R=t.querySelector("#ge-bo-price"),V=t.querySelector("#ge-bo-escrow-preview"),S=t.querySelector("#btn-ge-post-buy-order"),d=Math.max(1,Math.min(99,Math.floor(Number(_?.value)||1))),h=Math.max(1,Math.floor(Number(R?.value)||1));c.marketBuyOrderQty=d,c.marketBuyOrderPrice=R?.value??String(h);const g=d*h,X=a[c.marketBuyOrderTemplateId];V&&(V.innerHTML=`Escrow Total: <strong style="color:var(--gold-bright);">${g.toLocaleString()}g</strong>${X?` • Recent Med: ${X.medianUnitPrice.toLocaleString()}g`:""}`),S&&(S.disabled=O.length>=ia||r.gold<g)};if(t.querySelector("#ge-bo-qty")?.addEventListener("input",D),t.querySelector("#ge-bo-price")?.addEventListener("input",D),t.querySelector("#btn-ge-post-buy-order")?.addEventListener("click",()=>{const _=H?.value??c.marketBuyOrderTemplateId,R=Math.max(1,Math.floor(Number(t.querySelector("#ge-bo-qty")?.value)||1)),V=Math.max(1,Math.floor(Number(t.querySelector("#ge-bo-price")?.value)||1));s.send({type:"market_place_buy_order",templateId:_,quantity:R,maxUnitPrice:V})}),t.querySelectorAll("[data-ge-cancel-order]").forEach(_=>{_.addEventListener("click",()=>{const R=_.dataset.geCancelOrder;R&&s.send({type:"market_cancel_buy_order",orderId:R})})}),t.querySelector("#btn-ge-refresh")?.addEventListener("click",()=>{s.send({type:"market_query"})}),t.querySelectorAll("[data-ge-pick]").forEach(_=>{_.addEventListener("click",()=>{const R=_.dataset.gePick,V=r.inventory.find(S=>S.id===R&&!S.locked);!V||!b||(c.activeEquipTooltipOwner==="market"&&c.activeEquipTooltipKey===`ge-sell:${R}`?re("market"):b(V,_))})}),t.querySelector("#btn-ge-claim-all")?.addEventListener("click",()=>{s.send({type:"market_claim"})}),t.querySelectorAll("[data-ge-claim]").forEach(_=>{_.addEventListener("click",()=>{const R=_.dataset.geClaim;R&&s.send({type:"market_claim",mailboxId:R})})}),c.marketTab==="sell"&&c.activeEquipTooltipOwner==="market"&&c.selectedSellItemId&&b){const _=!!document.activeElement?.closest("#equip-stat-tooltip"),R=r.inventory.find(V=>V.id===c.selectedSellItemId&&!V.locked);if(!R)re("market");else if(!_){const V=t.querySelector(`[data-ge-pick="${c.selectedSellItemId}"]`);V?b(R,V):re("market")}}else if(c.marketTab==="browse"&&c.activeEquipTooltipOwner==="market"&&c.inspectedMarketListingId&&z){const _=t.querySelector(`button[data-ge-inspect="${c.inspectedMarketListingId}"]`);_?z(c.inspectedMarketListingId,_):re("market")}}function li(t,s){const{player:r,compactPhone:i,canAssignSlayerTask:n}=s,e=r.skills.slayer??{level:1,xp:0,xpToNext:100},v=Math.min(100,Math.round(e.xp/Math.max(1,e.xpToNext)*100)),w=r.slayerPoints??0,o=r.slayerStreak??0,O=r.slayerCompletedTotal??0,k=r.slayerBlockedMonsters??[],A=new Set(r.slayerUnlocks??[]),a=r.slayerTask??null,q=r.equipment.helm?.templateId,Y=q==="slayer_helm_obsidian"?{name:"Obsidian Slayer Helm",bonus:"+22% DMG & +14% CRIT"}:q==="slayer_helm_imbued"?{name:"Imbued Slayer Warhelm",bonus:"+18% DMG & +12% CRIT"}:q==="slayer_helm"?{name:"Black Slayer Helm",bonus:"+15% DMG & +10% CRIT"}:null,G=s.getNpcSpriteUrl("npc_slayer"),z=o%10===9?"Next task: 5× Streak Bonus!":o%5===4?"Next task: 3× Streak Bonus!":"5th task = 3× • 10th task = 5× Pts";let m="";if(a){const y=Math.min(100,Math.round(a.killed/Math.max(1,a.required)*100)),x=Math.max(0,a.required-a.killed);m=`
      <div class="slayer-task-card is-active">
        <div class="slayer-task-head">
          <div>
            <span class="slayer-kicker">${a.isBossTask?"BOSS SLAYER CONTRACT • 2× PTS":"ACTIVE SLAYER CONTRACT"}${a.extended?" • EXTENDED":""}</span>
            <strong class="slayer-task-title">${se(a.isBossTask?"crown":"npc_slayer_master","px-icon-sm")} Slay ${a.required} ${f(a.monsterName)}</strong>
            <div class="slayer-task-zone">Hunting Ground: <strong>${f(a.zoneName)}</strong> • ${x} remaining</div>
          </div>
          <span class="slayer-count-pill">${a.killed} / ${a.required}</span>
        </div>
        <div class="skill-xp-track" style="margin:6px 0;">
          <div class="skill-xp-fill" style="width:${y}%; background: linear-gradient(90deg, #e11d48, #fb7185);"></div>
        </div>
        ${Y?`<div class="slayer-helm-active-note">${se("sword_cross","px-icon-xs")} ${f(Y.name)} Active: <strong>${f(Y.bonus)}</strong> against ${f(a.monsterName)}!</div>`:A.has("slayer_helm")||A.has("imbued_slayer_helm")||A.has("obsidian_slayer_helm")?'<div class="slayer-helm-hint-note">Tip: Equip your Slayer Helm for bonus damage &amp; crit on this task.</div>':""}
        <div class="item-actions" style="margin-top:6px;">
          <button
            type="button"
            class="btn-secondary btn-xs"
            id="btn-slayer-skip"
            ${!n||w<cs?"disabled":""}
            title="${n?"Reroll task without breaking your streak":"Talk to Vex the Slayer Master in Valenhold Haven to skip and receive a new task"}"
          >
            ${n?`Skip Task (${cs} pts)`:"Skip Task (Talk to Vex)"}
          </button>
          <button type="button" class="btn-danger btn-xs" id="btn-slayer-block" ${w<ds||k.length>=ps?"disabled":""} title="Permanently block this monster from future assignments">
            Block Monster (${ds} pts)
          </button>
        </div>
      </div>`}else m=`
      <div class="slayer-task-card is-empty">
        <div class="slayer-task-head">
          <div>
            <span class="slayer-kicker">NO ACTIVE CONTRACT</span>
            <strong class="slayer-task-title">${n?"Ready for your next hunt?":"Visit Vex the Slayer Master"}</strong>
            <div class="slayer-task-zone">${n?"Vex assigns monsters scaled to your Hero &amp; Slayer level.":"Speak with Vex the Slayer Master in Valenhold Haven to start a new Slayer task."}</div>
          </div>
          ${n?'<button type="button" class="btn-primary" id="btn-slayer-assign">Get Slayer Task</button>':`<span class="slayer-npc-required-pill" title="Talk to Vex the Slayer Master in Valenhold Haven to get tasks">${se("npc_slayer_master","px-icon-xs")} Talk to Vex in Valenhold</span>`}
        </div>
      </div>`;const $=k.length>0?`
        <div class="slayer-block-bar">
          <span class="section-heading" style="margin:0;">Blocked List (${k.length}/${ps})</span>
          <div class="slayer-block-chips">
            ${k.map(y=>{const x=Sn[y]?.name??y;return`<button type="button" class="slayer-block-chip" data-slayer-unblock="${y}" title="Click to unblock ${f(x)}">${f(x)} ✕</button>`}).join("")}
          </div>
        </div>`:"",b=io.map(y=>{const x=A.has(y.id);return`
      <div class="slayer-unlock-card${x?" is-owned":""}">
        <div class="slayer-unlock-top">
          <div>
            <strong>${f(y.name)}</strong>
            <span class="slayer-unlock-badge">${f(y.badge)}</span>
          </div>
          ${x?'<span class="diary-claimed-tag">Unlocked ✓</span>':`<button type="button" class="btn-primary btn-xs" data-slayer-unlock="${y.id}" ${w<y.cost?"disabled":""}>Unlock (${y.cost} pts)</button>`}
        </div>
        ${i?"":`<div class="item-stats-line">${f(y.description)}</div>`}
      </div>`}).join(""),E=lo.map(y=>{const x=da[y.templateId];if(!x)return"";const H=x.defaultRarity??(y.templateId==="safe_charm"?"rare":"uncommon"),D=_e[H],_=!!(y.requiresUnlock&&!A.has(y.requiresUnlock)),R=!_&&w>=y.pointCost,V=x.kind==="equipment"&&x.slot&&x.baseStats?_a(r,x.baseStats,x.slot,i):"";return`
      <div class="item-card item-card-with-sprite" style="border-color:${D.color}55;">
        ${jt(y.templateId,H,{compact:!0,viewerClassId:r.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${D.color}">${f(x.name)}</span>
            <span class="item-card-pills">
              ${_t(x,r)}
              <span class="item-rarity-pill" style="color:#fb7185;">${y.pointCost} Pts</span>
            </span>
          </div>
          <div class="item-stats-line">${f(y.note)}</div>
          ${V}
          <div class="item-actions">
            <button type="button" class="btn-secondary btn-xs" data-slayer-buy="${y.templateId}" ${R?"":"disabled"}>
              ${_?`${se("lock","px-icon-xs")} Unlock Mastery First`:`Redeem (${y.pointCost} pts)`}
            </button>
          </div>
        </div>
      </div>`}).join("");t.innerHTML=`
    <div class="slayer-hero-banner">
      ${G?`<img src="${G}" alt="Vex" class="slayer-vex-portrait" draggable="false" />`:""}
      <div class="slayer-hero-meta">
        <div class="slayer-hero-top">
          <strong>Slayer Lv.${e.level}</strong>
          <span class="slayer-pts-pill">${se("npc_slayer_master","px-icon-xs")} ${w} Slayer Pts</span>
        </div>
        <div class="skill-xp-track" style="margin:3px 0;">
          <div class="skill-xp-fill" style="width:${v}%; background: linear-gradient(90deg, #be123c, #fb7185);"></div>
        </div>
        <div class="slayer-stats-sub">
          <span>XP ${e.xp}/${e.xpToNext}</span>
          <span>•</span>
          <span>Streak: <strong>${o}</strong></span>
          <span>•</span>
          <span>Done: <strong>${O}</strong></span>
        </div>
        ${i?"":`<div class="slayer-milestone-hint">${z}</div>`}
      </div>
    </div>

    ${m}
    ${$}

    <div>
      <h3 class="section-heading">Slayer Mastery Unlocks</h3>
      <div style="display:flex; flex-direction:column; gap:6px;">${b}</div>
    </div>

    <div>
      <h3 class="section-heading">Vex's Slayer Point Rewards</h3>
      <div style="display:flex; flex-direction:column; gap:7px;">${E}</div>
    </div>
  `,t.querySelector("#btn-slayer-assign")?.addEventListener("click",()=>{s.send({type:"slayer_assign_task"})}),t.querySelector("#btn-slayer-skip")?.addEventListener("click",()=>{s.send({type:"slayer_skip_task"})}),t.querySelector("#btn-slayer-block")?.addEventListener("click",()=>{s.send({type:"slayer_block_task"})}),t.querySelectorAll("[data-slayer-unblock]").forEach(y=>{y.addEventListener("click",()=>{const x=y.dataset.slayerUnblock;x&&s.send({type:"slayer_unblock_monster",monsterTemplateId:x})})}),t.querySelectorAll("[data-slayer-unlock]").forEach(y=>{y.addEventListener("click",()=>{const x=y.dataset.slayerUnlock;x&&s.send({type:"slayer_buy_unlock",unlockId:x})})}),t.querySelectorAll("[data-slayer-buy]").forEach(y=>{y.addEventListener("click",()=>{const x=y.dataset.slayerBuy;x&&s.send({type:"slayer_buy_reward",templateId:x})})})}const wn=new Set(Object.keys(Be)),Is=new WeakMap;function ri(t,s){Io();const r=Is.get(t);if(r&&t.querySelector("#wm-scroll-wrap")){r.ctx=s,r.syncView(!1);return}t.innerHTML=`
    <div class="worldmap-viewport-stage" id="wm-scroll-wrap">
      <div class="worldmap-canvas worldmap-outgoing-canvas" id="wm-outgoing" aria-hidden="true" hidden></div>
      <div class="worldmap-canvas" id="wm-canvas" role="region" aria-label="World Map"></div>
      <div class="worldmap-pin-layer" id="wm-pin-layer"></div>

      <div class="wm-hud-top-left" id="wm-hud-top-left"></div>
      <div class="wm-hud-top-center" id="wm-hud-top-center"></div>

      <div class="wm-hud-top-right" role="toolbar" aria-label="Map Controls">
        <button
          type="button"
          class="wm-overlay-btn wm-close-btn"
          id="btn-wm-close"
          aria-label="Close World Map"
          title="Close Map (Esc / M)"
        >✕</button>
        <div class="wm-zoom-stack" role="group" aria-label="Map Zoom Controls">
          <button
            type="button"
            class="wm-overlay-btn wm-zoom-step-btn"
            id="btn-wm-zoom-in"
            aria-label="Zoom In"
            title="Zoom In"
          >+</button>
          <button
            type="button"
            class="wm-overlay-btn wm-zoom-step-btn"
            id="btn-wm-zoom-out"
            aria-label="Zoom Out"
            title="Zoom Out"
          >−</button>
        </div>
        <button
          type="button"
          class="wm-overlay-btn wm-locate-btn"
          id="btn-wm-locate"
          aria-label="Show my location"
          title="Show my location"
        >◎</button>
      </div>

      <div class="wm-gesture-hint" id="wm-gesture-hint" aria-live="polite" hidden></div>
      <div class="wm-hud-bottom-left" id="wm-hud-bottom-left"></div>
      <div class="wm-hud-bottom-plaque" id="wm-hud-bottom-plaque"></div>
    </div>
  `;const i=t.querySelector("#wm-scroll-wrap"),n=t.querySelector("#wm-outgoing"),e=t.querySelector("#wm-canvas"),v=t.querySelector("#wm-pin-layer"),w=t.querySelector("#wm-hud-top-left"),o=t.querySelector("#wm-hud-top-center"),O=t.querySelector("#wm-hud-bottom-left"),k=t.querySelector("#wm-hud-bottom-plaque"),A=t.querySelector("#btn-wm-close"),a=t.querySelector("#btn-wm-zoom-in"),q=t.querySelector("#btn-wm-zoom-out"),Y=t.querySelector("#btn-wm-locate"),G=t.querySelector("#wm-gesture-hint");let z=s,m=Math.max(fe,Math.min(qa,c.worldMapZoom||1)),$=Number.isFinite(c.worldMapFocusX)?c.worldMapFocusX:.5,b=Number.isFinite(c.worldMapFocusY)?c.worldMapFocusY:.5,E=1312,y=720,x=1312,H=720,D=0,_=0,R=[],V=null,S=null,d=null,h=null,g=0,X=!1,N=!1,T=null,U=null,P=!1,ne=0,ee=0,te=0,le=0,ae=0,ve=0,Fe="",De=0,Ee="",Pe="",Et="",pa=null,ua=0,$e=ks(),Tn=0,xn=0,Ct=0,Rt=0,qt=0,bt=0,yt=0,ht=!1,Kt=!1,vt=0,At=0,Ln=1,Jt=.5,ea=.5,Ve=null,Ba=.5,Fa=.5,Pn=0,_n=0,Na=0,En=0,Cn=0,zt=null,Rn=0,qn=0,ma=0,fa=0,ga=0,Bt=0,Ft=0,Nt=!1;const zs=340,Wt=()=>$e.mode!=="idle"||zt!==null,lt=()=>performance.now()<ua,Re=l=>{c.worldMapInteracting=l},qe=()=>c.worldMapLayer??"region",Ce=l=>l==="continent"?Yo:l==="region"?Go:qa,Bs=l=>Ce(l)*(1+In),Ne=(l=!0)=>{if(x=Math.max(1,i.clientWidth||window.innerWidth||1312),H=Math.max(1,i.clientHeight||window.innerHeight||720),l){const M=i.getBoundingClientRect();D=M.left,_=M.top}const p=Uo(x,H);E=p.baseW,y=p.baseH;const u=`${E.toFixed(2)}px`,I=`${y.toFixed(2)}px`;e.style.width!==u&&(e.style.width=u),e.style.height!==I&&(e.style.height=I),n.style.width!==u&&(n.style.width=u),n.style.height!==I&&(n.style.height=I)},Fs=l=>{const p=qe(),u=p==="zone"&&l>=qa-.04,I=p==="continent"&&l<=fe+.02;d!==u&&(d=u,a.disabled=u),h!==I&&(h=I,q.disabled=I)},Wa=(l,p,u)=>{const I=Vt(x,H,E,y,l,p,u);e.style.transform=`translate3d(${I.tx.toFixed(2)}px, ${I.ty.toFixed(2)}px, 0) scale(${l.toFixed(4)})`;for(let J=0;J<R.length;J++){const Q=R[J],W=Xo(I.tx,I.ty,E,y,l,Q.mx,Q.my);Q.el.style.transform=`translate3d(${W.vx.toFixed(1)}px, ${W.vy.toFixed(1)}px, 0) translate(-50%, ${Q.anchorY})`}const M=l>1.03||I.canPanX||I.canPanY;V!==M&&(V=M,i.classList.toggle("is-zoomed",M),e.classList.toggle("is-zoomed",M),v.classList.toggle("is-zoomed",M));const B=l>=1.28;S!==B&&(S=B,v.classList.toggle("is-detail-zoom",B)),Fs(l)},An=()=>{U=null,n.hidden=!0,n.innerHTML="",n.style.opacity="",e.style.opacity="",v.style.opacity=""},Xe=(l=!0)=>{T=null,P=!1,ne=0,ee=0,!l&&U&&An(),!Wt()&&!U&&Re(!1)},zn=l=>{if(g=0,!i.isConnected){Re(!1);return}let p=!1;if(T){const I=Math.min(1,Math.max(0,(l-T.startAt)/Math.max(1,T.durationMs))),M=1-Math.pow(1-I,3);m=T.fromScale+(T.toScale-T.fromScale)*M,$=T.fromFx+(T.toFx-T.fromFx)*M,b=T.fromFy+(T.toFy-T.fromFy)*M,c.worldMapZoom=m,c.worldMapFocusX=$,c.worldMapFocusY=b,X=!0,N=!1,I>=1?(T=null,!Wt()&&!P&&!U&&Re(!1)):p=!0}if(P){const I=Math.min(32,Math.max(1,l-te));te=l;const M=Math.pow(.92,I/16);if(ne*=M,ee*=M,Math.hypot(ne,ee)<.018)P=!1,!Wt()&&!U&&Re(!1);else{const B=$,J=b,Q=Pt(x,H,E,y,m,$-ne*I/Math.max(1,E*m),b-ee*I/Math.max(1,y*m),{allowElastic:!1,minScale:fe,maxScale:Ce(qe())});$=Q.fx,b=Q.fy,c.worldMapFocusX=$,c.worldMapFocusY=b,Math.abs($-B)<1e-5&&(ne*=.35),Math.abs(b-J)<1e-5&&(ee*=.35),X=!0,N=!1,p=!0}}let u=m;if(U){const I=U,M=Math.min(1,Math.max(0,(l-I.startAt)/Math.max(1,I.durationMs))),B=$s({progress:M,direction:I.direction,outgoingStartScale:I.outStartScale,incomingTargetScale:I.isLivePinch?m:I.inTargetScale,isLivePinch:I.isLivePinch}),J=Vt(x,H,E,y,B.outgoingScale,I.outFx,I.outFy);n.style.transform=`translate3d(${J.tx.toFixed(2)}px, ${J.ty.toFixed(2)}px, 0) scale(${B.outgoingScale.toFixed(4)})`,n.style.opacity=B.outgoingOpacity.toFixed(3),u=B.incomingScale,e.style.opacity=B.incomingOpacity.toFixed(3),v.style.opacity=B.pinOpacity.toFixed(3),X=!0,M>=1?(An(),u=m,!Wt()&&!P&&!T&&Re(!1)):p=!0}if(X){X=!1;const I=qe(),M=N,B=Pt(x,H,E,y,m,$,b,{allowElastic:M,minScale:M?Ra:fe,maxScale:M?Bs(I):Ce(I)});m=B.scale,$=B.fx,b=B.fy,c.worldMapZoom=m,c.worldMapFocusX=$,c.worldMapFocusY=b,Wa(U?u:m,$,b),st()}p&&(g=requestAnimationFrame(zn))},wt=(l=!1)=>{X=!0,N=l,g||(g=requestAnimationFrame(zn))},Za=(l=!1)=>{if(!i.isConnected)return;(x<=1||H<=1)&&Ne(!0);const p=qe(),u=Pt(x,H,E,y,m,$,b,{allowElastic:l,minScale:l?Ra:fe,maxScale:Ce(p)});m=u.scale,$=u.fx,b=u.fy,c.worldMapZoom=m,c.worldMapFocusX=$,c.worldMapFocusY=b,Wa(m,$,b)},at=(l,p,u,I=240)=>{const M=qe(),B=Pt(x,H,E,y,l,p,u,{allowElastic:!1,minScale:fe,maxScale:Ce(M)});P=!1,T={startAt:performance.now(),durationMs:I,fromScale:m,fromFx:$,fromFy:b,toScale:B.scale,toFx:B.fx,toFy:B.fy},Re(!0),wt(!1)},Ns=()=>{if(!e.firstElementChild)return null;n.innerHTML="";const l=e.querySelector("#wm-zone-canvas");if(l&&l.width>0&&l.height>0){const p=document.createElement("canvas");p.className="worldmap-zone-canvas",p.width=l.width,p.height=l.height,p.getContext("2d")?.drawImage(l,0,0),n.appendChild(p)}else{const p=e.querySelector(".worldmap-parchment-img");if(!p)return null;n.appendChild(p.cloneNode(!0));const u=e.querySelector(".worldmap-parchment-vignette");u&&n.appendChild(u.cloneNode(!0))}return n.hidden=!1,{outStartScale:m,outFx:$,outFy:b}},Oa=l=>gs(l),rt=l=>La(l),nt=()=>{const{player:l}=z,p=Oa(l.zoneId),u=rt(l.zoneId),I=pn(u);c.worldMapLayer||(c.worldMapLayer="region",c.worldMapRegionId=I.id,c.worldMapZoneViewId=ge[u]?u:"valenhold");const M=c.worldMapRegionId&&Ue[c.worldMapRegionId]||I,B=c.worldMapZoneViewId&&Be[c.worldMapZoneViewId]?c.worldMapZoneViewId:M.zoneIds.find(J=>!!Be[J])??"valenhold";return{isValenholdInterior:p,effectiveMapZoneId:u,currentRegion:I,activeRegion:M,activeZoneId:B,activeLayer:c.worldMapLayer}},Ha=l=>{const p=rt(l),u=Be[p]?.map??Be.valenhold?.map,I=u?.portals.find(M=>M.targetZoneId===l);return I?{x:I.x,y:I.y}:{x:u?.spawnX??22,y:u?.spawnY??17}},Bn=()=>{const{isValenholdInterior:l,effectiveMapZoneId:p,currentRegion:u,activeRegion:I,activeZoneId:M,activeLayer:B}=nt();if(B==="continent"){const Q=(c.selectedWorldMapRegionId?Ue[c.selectedWorldMapRegionId]:null)??u;return{fx:Q.continentX/100,fy:Q.continentY/100}}if(B==="region"){const J=c.selectedWorldMapZoneId&&I.zoneIds.includes(c.selectedWorldMapZoneId)?ge[c.selectedWorldMapZoneId]:null,Q=I.zoneIds.includes(p)?ge[p]:ge[M],W=J??Q;if(W)return{fx:W.regionX/100,fy:W.regionY/100}}else if(B==="zone"&&pa&&p===M){const J=l?Ha(z.player.zoneId):{x:z.player.x,y:z.player.y},Q=gt(pa,J.x,J.y);return{fx:Q.leftPct/100,fy:Q.topPct/100}}return{fx:.5,fy:.5}},je=(l,p={})=>{re("world_map"),Xe(!1);const u=p.swapDir?Ns():null;if(c.worldMapLayer=l,c.selectedWorldMapRegionId=null,c.selectedWorldMapZoneId=null,c.pendingFocusWorldMapTooltip=!1,Ve=null,p.regionId&&Ue[p.regionId]&&(c.worldMapRegionId=p.regionId),p.zoneId&&ge[p.zoneId]&&(c.worldMapZoneViewId=p.zoneId,c.worldMapRegionId=pn(p.zoneId).id),p.subArea!==void 0?c.worldMapSubAreaHighlight=p.subArea:l!=="zone"&&(c.worldMapSubAreaHighlight=null),m=p.scale??fe,$=p.fx??.5,b=p.fy??.5,c.worldMapZoom=m,c.worldMapFocusX=$,c.worldMapFocusY=b,c.worldMapLastTransitionAt=performance.now(),Qe(!1),u&&p.swapDir){const I=Pt(x,H,E,y,m,$,b,{allowElastic:!!p.isLivePinch,minScale:p.isLivePinch?Ra:fe,maxScale:Ce(l)});m=I.scale,$=I.fx,b=I.fy,U={startAt:performance.now(),durationMs:p.isLivePinch?220:320,direction:p.swapDir,outStartScale:u.outStartScale,outFx:u.outFx,outFy:u.outFy,inTargetScale:m,isLivePinch:!!p.isLivePinch},Re(!0);const M=$s({progress:0,direction:U.direction,outgoingStartScale:U.outStartScale,incomingTargetScale:U.inTargetScale,isLivePinch:U.isLivePinch}),B=Vt(x,H,E,y,M.outgoingScale,u.outFx,u.outFy);n.style.transform=`translate3d(${B.tx.toFixed(2)}px, ${B.ty.toFixed(2)}px, 0) scale(${M.outgoingScale.toFixed(4)})`,n.style.opacity="1",e.style.opacity="0",v.style.opacity="0",Wa(M.incomingScale,$,b),wt(!!p.isLivePinch)}},Ws=(l,p,u)=>{At=Math.max(18,u),Ln=ti(m,fe,Ce(qe()));const I=yn(x,H,E,y,m,$,b,l,p);Jt=I.mx,ea=I.my},ba=(l,p,u,I,M,B=!1)=>{const J=performance.now();if(!B&&I==="continuous"&&J-c.worldMapLastTransitionAt<zs)return!1;const Q=nt(),W=Qo({layer:Q.activeLayer,regionId:Q.activeRegion.id,zoneId:Q.activeZoneId,scale:l,focusX:p,focusY:u,trigger:I,selectedRegionId:c.selectedWorldMapRegionId,selectedZoneId:c.selectedWorldMapZoneId,currentZoneId:Q.effectiveMapZoneId,validZoneIds:wn});return W?(je(W.nextLayer,{regionId:W.nextRegionId,zoneId:W.nextZoneId,scale:W.nextScale,fx:W.nextFocusX,fy:W.nextFocusY,swapDir:W.direction,isLivePinch:!!M}),!0):!1};let Fn=.5,Nn=.5;const Wn=(l,p,u)=>ba(l==="in"?Rs+.01:qs-.01,p,u,"continuous",void 0,!0),Zs=(l,p,u)=>{const I=nt();return l==="out"?I.activeLayer==="zone"?I.activeRegion.name:"the World Map":I.activeLayer==="continent"?$n(p,u,I.activeRegion.id).name:kn(I.activeRegion,p,u,{validZoneIds:wn}).name},st=()=>{let l="",p="",u=!1,I="";const M=qe(),B=Ce(M),J=$e.mode==="pinch",Q=Ve!==null;if(!U&&(J||Q||ae!==0)){let W=null;if(Q?(W=Ve,u=!0):J?(W=vn(M,m,B),u=W!==null,W||(m<fe-.015&&M!=="continent"?W="out":m>B+.015&&M!=="zone"&&(W="in"))):ae>0&&M!=="continent"?W="out":ae<0&&M!=="zone"&&(W="in"),W){const Me=Zs(W,Q?Ba:J?Jt:Fn,Q?Fa:J?ea:Nn),me=W==="in"?`enter ${Me}`:`go back to ${Me}`;p=u?`Let go to ${me}`:J?`Keep zooming ${W} to ${me}`:`Keep scrolling to ${me}`,I=W,l=`${W}:${u?1:0}:${J||Q?1:0}:${Me}`}}if(l!==Fe){if(Fe=l,!l){G.hidden=!0,G.textContent="",G.classList.remove("is-armed");return}G.hidden=!1,G.textContent=p,G.dataset.dir=I,G.classList.toggle("is-armed",u)}},Os=l=>{const{player:p,parties:u,friends:I,serverNow:M,worldBoss:B,miniEvent:J,compactPhone:Q}=z,W=ge[l];if(!W)return"";const ke=new Set(p.discoveredZones??["valenhold"]);ke.add("valenhold"),ge[p.zoneId]&&ke.add(p.zoneId);const ue=rt(p.zoneId),Me=!ge[ue],me=Math.max(0,Math.ceil(((p.fastTravelReadyAt??0)-M)/1e3)),dt=ke.has(W.id),Ie=!!(W.requiresQuestUnlock&&!un(p,W.requiresQuestUnlock)),Ae=ue===W.id,ce=ue==="valenhold"?0:fs,Ke=!Me&&!Ae&&dt&&!Ie&&me===0&&(ce===0||p.gold>=ce);let Ye=f(`Fast Travel (${ce===0?"Free":`${ce}g`})`);Me?Ye="Exit Dungeon":Ae?Ye="Current Zone":Ie?Ye=`${se("lock","px-icon-xs")} Sealed`:dt?me>0&&(Ye=`Waystone (${me}s)`):Ye="Walk Here Once";const aa=p.partyId?u.find(ye=>ye.id===p.partyId)??null:null,pt=[];if(aa)for(const ye of aa.members)ye.id!==p.id&&rt(ye.zoneId)===W.id&&pt.push(ye.name);const na=I.filter(ye=>ye.online&&ye.zoneId&&rt(ye.zoneId)===W.id),Qa=p.slayerTask&&p.slayerTask.killed<p.slayerTask.required?p.slayerTask.zoneId:null,We=[];if(B&&B.zoneId===W.id){if(B.state==="active"){const ye=Math.max(0,Math.ceil((B.expiresAt-M)/1e3)),sa=Math.max(0,Math.min(100,Math.round(B.hp/Math.max(1,B.maxHp)*100)));We.push(`<span class="wm-zone-card-alert is-wb">${se("crown","px-icon-xs")} <strong>${f(B.bossName)}</strong> (${sa}% · ${Math.floor(ye/60)}m${ye%60}s)</span>`)}else if(B.state==="upcoming"){const ye=Math.max(0,Math.ceil((B.startsAt-M)/1e3));We.push(`<span class="wm-zone-card-alert is-wb">${se("crown","px-icon-xs")} <strong>${f(B.bossName)}</strong> in ${ye}s</span>`)}}if(J&&J.state==="active"&&J.zoneId===W.id){const ye=Math.max(0,Math.ceil((J.endsAt-M)/1e3));We.push(`<span class="wm-zone-card-alert is-event" style="color:${J.accentColor};">${se(bn(J.skill),"px-icon-xs")} <strong>${f(J.name)}</strong> +${J.bonusXpPct}% (${Math.floor(ye/60)}m${String(ye%60).padStart(2,"0")}s)</span>`)}Qa===W.id&&p.slayerTask&&We.push(`<span class="wm-zone-card-alert is-slayer">${se("npc_slayer_master","px-icon-xs")} Slayer: <strong>${f(p.slayerTask.monsterName)} (${p.slayerTask.killed}/${p.slayerTask.required})</strong></span>`),na.length>0&&We.push(`<span class="wm-zone-card-alert is-friend">Friends: <strong>${f(na.map(ye=>ye.name).join(", "))}</strong></span>`),pt.length>0&&We.push(`<span class="wm-zone-card-alert is-party">Party: <strong>${f(pt.join(", "))}</strong></span>`);const St=z.activeWaypointZoneId===W.id,be=z.onSetWaypoint&&!Ae?`<button type="button" class="btn-secondary btn-xs" id="btn-set-waypoint">${St?"✕ Waypoint":"✦ Waypoint"}</button>`:"",Mt=!!Be[W.id]?`<button type="button" class="btn-secondary btn-xs wm-drill-btn" id="btn-view-zone-map">${Q?"Zone Map →":"Zoom to Zone →"}</button>`:"",Ka=!Q&&W.activities.length>0?`<div class="wm-zone-card-acts">${W.activities.slice(0,4).map(ye=>`<span class="worldmap-act-chip">${f(ye)}</span>`).join("")}</div>`:"";return`
      <div class="wm-zone-info-plaque" data-selected-zone="${W.id}" style="--zone-accent:${W.accentColor};" role="region" aria-label="${f(W.name)} details">
        <div class="wm-zone-card-head">
          <div class="wm-zone-card-title-group">
            <span class="wm-zone-card-swatch" aria-hidden="true"></span>
            <strong class="wm-zone-card-name">${f(W.name)}</strong>
            ${W.era?`<span class="wm-zone-card-pill is-era">Era ${W.era}</span>`:""}
            <span class="wm-zone-card-pill">${f(W.levelLabel)}</span>
            ${Ae?'<span class="wm-zone-card-pill is-you">Here</span>':""}
            ${St?'<span class="wm-zone-card-pill is-wp">✦</span>':""}
          </div>
          <button type="button" class="wm-zone-card-close" id="btn-wm-close-zone-plaque" data-close-tt="1" aria-label="Close zone card">✕</button>
        </div>
        <div class="wm-zone-card-sub">${f(W.subtitle)}</div>
        ${Ka}
        ${We.length>0?`<div class="wm-zone-card-alerts">${We.join("")}</div>`:""}
        <div class="wm-zone-card-actions">
          ${Mt}
          ${be}
          <button type="button" class="btn-primary btn-xs" id="btn-fast-travel" ${Ke?"":"disabled"}>
            ${Ye}
          </button>
        </div>
      </div>`},Zn=l=>l.replace(/_/g," ").replace(/\b\w/g,p=>p.toUpperCase()),Da=(l,p,u,I,M,B)=>{if(c.activeEquipTooltipOwner==="world_map"&&c.activeEquipTooltipKey===l){re("world_map");return}const J=`
      <div class="equip-tooltip-title-row">
        <strong style="color:${M}; font-size:0.82rem;">${f(p)}</strong>
        <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
      </div>
      <div class="equip-tooltip-badges">
        <span class="item-rarity-pill" style="color:${M}; border-color:${M}66;">${f(u)}</span>
      </div>
      <div class="equip-tooltip-stats">${I}</div>`;Aa({owner:"world_map",key:l,anchorEl:B,html:J,borderColor:M,preferredSide:"right",ariaLabel:p,bindEvents:Q=>{Q.querySelector("[data-close-tt]")?.addEventListener("click",()=>{re("world_map")})}})},Qe=(l=!1,p)=>{const{player:u,parties:I,friends:M,nearbyPlayers:B,serverNow:J,worldBoss:Q,miniEvent:W,compactPhone:ke}=z,ue=new Set(u.discoveredZones??["valenhold"]);ue.add("valenhold"),ge[u.zoneId]&&ue.add(u.zoneId);const{isValenholdInterior:Me,effectiveMapZoneId:me,currentRegion:dt,activeRegion:Ie,activeZoneId:Ae,activeLayer:ce}=nt(),Ke=!ge[me],Ye=ge[Ae]??ge.valenhold,aa=u.partyId?I.find(L=>L.id===u.partyId)??null:null,pt=new Map,na=new Set;if(aa)for(const L of aa.members){if(L.id===u.id)continue;na.add(L.id);const C=rt(L.zoneId),j=pt.get(C)??[];j.push(L.name),pt.set(C,j)}const Qa=M.filter(L=>L.online),We=new Map;for(const L of Qa){const C=L.zoneId?rt(L.zoneId):"";if(!C)continue;const j=We.get(C)??[];j.push(L),We.set(C,j)}const St=c.locatedFriendName?.trim().toLowerCase()??null,be=St?M.find(L=>L.name.toLowerCase()===St)??null:null,Te=be&&be.online&&be.zoneId?rt(be.zoneId):null,Mt=!!(Te&&ge[Te]),Ka=Mt&&Te?pn(Te).id:null,ye=L=>{if(!L.online||!L.zoneId)return null;if(Oa(L.zoneId))return Ha(L.zoneId);if(L.zoneId===u.zoneId&&L.playerId){const j=B.find(K=>K.id===L.playerId);if(j)return{x:j.x,y:j.y}}if(typeof L.x=="number"&&typeof L.y=="number")return{x:L.x,y:L.y};const C=Be[L.zoneId];return C?{x:C.map.spawnX,y:C.map.spawnY}:null},sa=u.slayerTask&&u.slayerTask.killed<u.slayerTask.required?u.slayerTask.zoneId:null,Ja=Q&&(Q.state==="active"||Q.state==="upcoming")?Q.zoneId:null,en=W&&W.state==="active"?W.zoneId:null,Vn=L=>{const C=L==="npc_job_instructor"?bo(u.classId):L;for(const[j,K]of Object.entries(Lt))if(K.npcs.some(Z=>Z.id===C))return La(j);return null},ut=po(u);let mt=null,tn="";if(ut){const L=uo(u,ut.id);if(L.status==="not_started")mt=Vn(ut.startNpcId)??La(ut.startZoneId),tn=`${ut.name} — Speak to ${ut.startNpcName}`;else if(L.status==="in_progress"){const C=ut.stages[L.stage],j=C?.objective;j&&(tn=`${ut.name} — ${C.objectiveLabel}`,j.kind==="talk_npc"||j.kind==="deliver_item"?mt=Vn(j.npcId)??"valenhold":j.kind==="upgrade_item"||j.kind==="complete_pq"?mt="valenhold":"zoneId"in j&&j.zoneId&&(mt=La(j.zoneId)))}}const Qn=L=>{const j=[...Lt[L]?.npcs??[]];for(const[he,pe]of Object.entries(yo))pe===L&&Lt[he]&&j.push(...Lt[he].npcs);let K=!1,Z=!1,oe=!1,de=!1,we=!1;for(const he of j){const pe=la(u,he.id);pe&&(pe.storyLine==="main"&&pe.kind==="turnin"?K=!0:pe.storyLine==="main"&&pe.kind==="available"?Z=!0:pe.kind==="turnin"?oe=!0:pe.kind==="available"&&pe.storyLine==="hunt"?de=!0:pe.kind==="available"&&(we=!0))}return K?"main_turnin":Z?"main_avail":oe?"turnin":de?"hunt":we?"avail":mt===L?"main_obj":null},Kn=L=>{switch(L){case"main_turnin":return'<span class="wm-badge wm-badge-main" title="Main Story Turn-In Ready">★?</span>';case"main_avail":return'<span class="wm-badge wm-badge-main" title="Main Story Available">★!</span>';case"turnin":return'<span class="wm-badge wm-badge-turnin" title="Quest Turn-In Ready">?</span>';case"hunt":return'<span class="wm-badge wm-badge-hunt" title="Hunting Bounty Available">!</span>';case"avail":return'<span class="wm-badge wm-badge-quest" title="Quest Available">!</span>';case"main_obj":return`<span class="wm-badge wm-badge-main" title="${f(tn||"Main Story Objective")}">★</span>`;default:return""}},an=Math.max(0,Math.ceil(((u.homeTeleportReadyAt??0)-J)/1e3)),va=Math.max(0,Math.ceil(((u.fastTravelReadyAt??0)-J)/1e3)),nn=u.inventory.find(L=>L.templateId==="town_return_scroll"),Jn=mo(u,"town_return_scroll"),es=`${ce}:${Ie.id}:${Ae}`;es!==Ee&&(m=Math.max(fe,Math.min(Ce(ce),c.worldMapZoom||1)),$=Number.isFinite(c.worldMapFocusX)?c.worldMapFocusX:.5,b=Number.isFinite(c.worldMapFocusY)?c.worldMapFocusY:.5,Ee=es);const ts=Array.from(ue).sort().join(",");let wa="",It="",Ot="",$a="",ka=`Continent of ${fn} World Map`,Ht=null,Sa={},Dt=null;pa=null;const Ge=ce==="continent"&&c.selectedWorldMapRegionId?Ue[c.selectedWorldMapRegionId]??null:null;if(ce==="continent"){ka=`Continent of ${fn} — 7 Regions`;const L=Ge?.id??dt.id;if(It=`continent:${ts}:${L}:${Ge?.id??""}`,It!==Pe&&(wa=To(ue,L,Ge?.id??null)),Ot=Qt.map(C=>{const j=C.zoneIds.map(F=>ge[F]).filter(Boolean),K=dt.id===C.id,Z=Ge?.id===C.id,de=C.zoneIds.filter(F=>ue.has(F)).length>0,we=C.zoneIds.reduce((F,ie)=>F+(pt.get(ie)?.length??0),0),he=C.zoneIds.reduce((F,ie)=>F+(We.get(ie)?.length??0),0),pe=Ka===C.id&&!!be?.online,Ze=!!(Ja&&C.zoneIds.includes(Ja)),Je=!!(en&&C.zoneIds.includes(en)),Yt=!!(mt&&C.zoneIds.includes(mt)),Gt=!!(z.activeWaypointZoneId&&C.zoneIds.includes(z.activeWaypointZoneId)),xt=!!(sa&&C.zoneIds.includes(sa)),ft=["main_turnin","main_avail","turnin","hunt","avail","main_obj"];let ot=null;for(const F of C.zoneIds){const ie=Qn(F);ie&&(!ot||ft.indexOf(ie)<ft.indexOf(ot))&&(ot=ie)}const it=[pe?`<span class="wm-badge wm-badge-friend" title="Located Friend: ${f(be.name)}">${f(be.name)}</span>`:"",K?`<span class="wm-badge wm-badge-you" title="You are in ${f(C.name)}">YOU</span>`:"",Gt?'<span class="wm-badge wm-badge-waypoint" title="Active Waypoint">✦</span>':"",Ze?`<span class="wm-badge wm-badge-wb" title="World Boss: ${f(Q.bossName)}">${se("crown","px-icon-xs")}</span>`:"",Je?`<span class="wm-badge wm-badge-event" title="World Event">${se(bn(W.skill),"px-icon-xs")}</span>`:"",we>0?`<span class="wm-badge wm-badge-party" title="${we} party allies">P×${we}</span>`:"",!pe&&he>0?`<span class="wm-badge wm-badge-friend" title="${he} online friend(s)">F×${he}</span>`:"",xt?`<span class="wm-badge wm-badge-slayer" title="Slayer Task">${se("npc_slayer_master","px-icon-xs")}</span>`:"",Kn(ot)].filter(Boolean).join(""),Ut=hs(C.id==="heartland_valleys"?"town":"region",C.id),oa=`${C.levelLabel} • ${j.length} ${j.length===1?"Map":"Maps"}`;return`
          <button
            type="button"
            class="worldmap-node wm-region-node${K?" is-current":""}${Z?" is-selected":""}${Yt?" is-main-story":""}${Ze?" is-wb-zone":""}${pe?" is-friend-located":""}${de?"":" is-undiscovered"}"
            data-map-region="${C.id}"
            data-pin-x="${C.continentX}"
            data-pin-y="${C.continentY}"
            data-pin-anchor="-44%"
            style="--zone-accent:${C.accentColor};"
            title="${f(C.name)} — ${f(C.subtitle)} (Pinch or double-tap to zoom in)"
          >
            ${it?`<span class="worldmap-node-badges">${it}</span>`:""}
            <span class="worldmap-pin-medallion">${Ut}</span>
            <span class="worldmap-ribbon wm-region-ribbon">
              <span class="worldmap-node-name">${f(C.name)}</span>
              <span class="worldmap-region-sub">${f(oa)}</span>
            </span>
          </button>`}).join(""),Ge){const C=Ge.zoneIds.length,j=ke?`${Ge.levelLabel} • ${C} ${C===1?"Map":"Maps"}`:`${Ge.eraLabel} • ${Ge.levelLabel} • ${C} ${C===1?"Map":"Maps"}`;$a=`
          <div class="wm-region-plaque" style="--region-accent:${Ge.accentColor};">
            <div class="wm-region-plaque-info">
              <span class="wm-region-plaque-swatch" aria-hidden="true"></span>
              <div class="wm-region-plaque-text">
                <span class="wm-region-plaque-title">${f(Ge.name)}</span>
                <span class="wm-region-plaque-meta">${f(j)}</span>
              </div>
            </div>
            <div class="wm-region-plaque-actions">
              <button type="button" class="wm-region-enter-btn" id="btn-wm-enter-region" data-enter-region="${Ge.id}">
                Zoom In ▸
              </button>
              <button type="button" class="wm-region-close-btn" id="btn-wm-deselect-region" aria-label="Clear highlight" title="Clear highlight">✕</button>
            </div>
          </div>`}}else if(ce==="region"){ka=`${Ie.name} Territory Map`;const L=Ie.zoneIds.map(Z=>ge[Z]).filter(Boolean);It=`region:${Ie.id}:${ts}`,It!==Pe&&(wa=xo(Ie,ue,null));const C=c.selectedWorldMapZoneId&&Ie.zoneIds.includes(c.selectedWorldMapZoneId)?c.selectedWorldMapZoneId:null,j=L.map(Z=>{const oe=me===Z.id,de=C===Z.id,we=ue.has(Z.id),he=!!(Z.requiresQuestUnlock&&!un(u,Z.requiresQuestUnlock)),pe=pt.get(Z.id)??[],Ze=We.get(Z.id)??[],Je=!!(be?.online&&Te===Z.id),Yt=sa===Z.id,Gt=Ja===Z.id,xt=en===Z.id,ft=z.activeWaypointZoneId===Z.id,ot=mt===Z.id,it=Kn(Qn(Z.id)),Ut=[Je?`<span class="wm-badge wm-badge-friend" title="Located Friend: ${f(be.name)}">${f(be.name)}</span>`:"",oe?'<span class="wm-badge wm-badge-you" title="You are here">YOU</span>':"",ft?'<span class="wm-badge wm-badge-waypoint" title="Active Compass Waypoint">✦</span>':"",Gt?`<span class="wm-badge wm-badge-wb" title="World Boss: ${f(Q.bossName)}">${se("crown","px-icon-xs")}</span>`:"",xt?`<span class="wm-badge wm-badge-event" title="World Event: ${f(W.name)}">${se(bn(W.skill),"px-icon-xs")}</span>`:"",pe.length>0?`<span class="wm-badge wm-badge-party" title="Party: ${f(pe.join(", "))}">P×${pe.length}</span>`:"",!Je&&Ze.length>0?`<span class="wm-badge wm-badge-friend" title="Friends: ${f(Ze.map(F=>F.name).join(", "))}">F×${Ze.length}</span>`:"",Yt?`<span class="wm-badge wm-badge-slayer" title="Active Slayer Task Zone">${se("npc_slayer_master","px-icon-xs")}</span>`:"",it].filter(Boolean).join(""),oa=hs(Z.kind,Z.id);return`
            <button
              type="button"
              class="worldmap-node wm-regional-zone-node wm-kind-${Z.kind}${de?" is-selected":""}${oe?" is-current":""}${ot?" is-main-story":""}${ft?" is-waypoint":""}${Gt?" is-wb-zone":""}${xt?" is-event-zone":""}${Je?" is-friend-located":""}${!we||he?" is-undiscovered":""}"
              data-map-zone="${Z.id}"
              data-tt-anchor="1"
              data-tt-owner="world_map"
              data-pin-x="${Z.regionX}"
              data-pin-y="${Z.regionY}"
              data-pin-anchor="-44%"
              style="--zone-accent:${Z.accentColor};"
              title="${f(Z.name)} — ${f(Z.levelLabel)} (Tap for actions, double-tap or pinch in for Zone Map)"
            >
              ${Ut?`<span class="worldmap-node-badges">${Ut}</span>`:""}
              <span class="worldmap-pin-medallion">${oa}</span>
              <span class="worldmap-ribbon">
                <span class="worldmap-node-name">${he?`${se("lock","px-icon-xs")} `:we?"":"? "}${f(Z.shortName)}</span>
                <span class="worldmap-node-lvl wm-show-in-region">${f(Z.levelLabel)}</span>
              </span>
            </button>`}).join("");Ot=`${Ie.borderExits.map(Z=>`
            <button
              type="button"
              class="wm-border-exit${Z.isSea?" is-sea":""}"
              data-exit-region="${Z.targetRegionId}"
              data-pin-x="${Z.x}"
              data-pin-y="${Z.y}"
              data-pin-anchor="-50%"
              title="Pan to ${f(Z.label)}"
            >
              <span class="wm-border-exit-arrow">${f(Z.arrow)}</span>
              <span>${f(Z.label)}</span>
            </button>`).join("")}${j}`,C&&($a=Os(C))}else{Ht=Be[Ae]??Be.valenhold;const L=Ht.map;ka=`${L.name} Live Zone Map`;const C=Mn(L.width,L.height);pa=C,Sa={};const j=[];for(const F of L.npcs??[]){const ie=la(u,F.id);if(!ie)continue;const xe=ie.storyLine==="main"?"main":ie.kind==="turnin"?"turnin":ie.storyLine==="hunt"?"hunt":"available";Sa[F.id]=xe,j.push(`${F.id}:${xe}`)}Dt=c.worldMapSubAreaHighlight&&c.worldMapSubAreaHighlight.zoneId===L.id?c.worldMapSubAreaHighlight:null;const K=Dt?`${Dt.name}:${Dt.x}:${Dt.y}`:"";It=`zone:${L.id}:${K}:${j.join(",")}`,wa=`<canvas class="worldmap-zone-canvas" id="wm-zone-canvas" width="${Ea}" height="${Ca}"></canvas>`;const Z=L.portals.filter(F=>F.style!=="door"&&!!Be[F.targetZoneId]).map(F=>{const ie=gt(C,F.x,F.y),xe=ge[F.targetZoneId],Oe=xe?.shortName??F.label.split("(")[0].trim(),ze=F.edge==="west"?"←":F.edge==="east"?"→":F.edge==="north"?"↑":F.edge==="south"?"↓":"↗";return`
            <button
              type="button"
              class="wm-zone-portal-pin"
              data-zone-portal-target="${f(F.targetZoneId)}"
              data-pin-x="${ie.leftPct.toFixed(3)}"
              data-pin-y="${ie.topPct.toFixed(3)}"
              data-pin-anchor="-50%"
              title="Inspect ${f(xe?.name??Oe)} Zone Map"
            >
              <span class="wm-border-exit-arrow">${ze}</span>
              <span>${f(Oe)}</span>
            </button>`}).join(""),oe=L.portals.filter(F=>F.style==="door").map(F=>{const ie=gt(C,F.x,F.y-.55),xe=us[F.targetZoneId]?.map.npcs??[],Oe=["main","turnin","hunt","available"];let ze=null;for(const Vs of xe){const Ia=la(u,Vs.id);if(!Ia)continue;const ls=Ia.storyLine==="main"?"main":Ia.kind==="turnin"?"turnin":Ia.storyLine==="hunt"?"hunt":"available";(!ze||Oe.indexOf(ls)<Oe.indexOf(ze))&&(ze=ls)}const is=ze==="main"?'<span class="wm-badge wm-badge-main">★</span>':ze==="turnin"?'<span class="wm-badge wm-badge-turnin">?</span>':ze==="hunt"?'<span class="wm-badge wm-badge-hunt">!</span>':ze==="available"?'<span class="wm-badge wm-badge-quest">!</span>':"",js=F.label.replace(/^Valenhold\s+/i,"").replace(/\s*&.*$/,"");return`
            <button
              type="button"
              class="wm-zone-poi-pin is-building${ze?" has-quest":""}"
              data-zone-building-id="${f(F.targetZoneId)}"
              data-zone-building-label="${f(F.label)}"
              data-pin-x="${ie.leftPct.toFixed(3)}"
              data-pin-y="${ie.topPct.toFixed(3)}"
              data-pin-anchor="-50%"
              title="${f(F.label)} (Tap to inspect interior)"
            >
              ${is?`<span class="wm-zone-poi-qbadge">${is}</span>`:""}
              <span class="wm-zone-poi-dot is-building-dot" aria-hidden="true"></span>
              <span class="wm-zone-poi-tag">${f(js)}</span>
            </button>`}).join(""),de=L.portals.filter(F=>F.style==="lair").map(F=>{const ie=gt(C,F.x,F.y-.35),xe=ms[F.targetZoneId],Oe=(xe?.map.name??F.label).replace(/\s*\([^)]*\)\s*$/,"").trim();return`
            <button
              type="button"
              class="wm-zone-poi-pin is-lair"
              data-zone-lair-id="${f(F.targetZoneId)}"
              data-zone-lair-label="${f(xe?.map.name??F.label)}"
              data-pin-x="${ie.leftPct.toFixed(3)}"
              data-pin-y="${ie.topPct.toFixed(3)}"
              data-pin-anchor="-50%"
              title="${f(xe?.map.name??F.label)} (Tap to inspect lair)"
            >
              <span class="wm-zone-poi-dot is-lair-dot" aria-hidden="true"></span>
              <span class="wm-zone-poi-tag">${f(Oe)}</span>
            </button>`}).join(""),we=(L.npcs??[]).map(F=>{const ie=gt(C,F.x,F.y),xe=Sa[F.id]??null,Oe=xe==="main"?'<span class="wm-badge wm-badge-main">★</span>':xe==="turnin"?'<span class="wm-badge wm-badge-turnin">?</span>':xe==="hunt"?'<span class="wm-badge wm-badge-hunt">!</span>':xe==="available"?'<span class="wm-badge wm-badge-quest">!</span>':"",ze=F.name.split("(")[0].split(" the ")[0].trim();return`
            <button
              type="button"
              class="wm-zone-poi-pin is-npc${xe?" has-quest":""}"
              data-zone-npc-id="${f(F.id)}"
              data-pin-x="${ie.leftPct.toFixed(3)}"
              data-pin-y="${ie.topPct.toFixed(3)}"
              data-pin-anchor="-50%"
              title="${f(F.name)} (Tap for details)"
            >
              ${Oe?`<span class="wm-zone-poi-qbadge">${Oe}</span>`:""}
              <span class="wm-zone-poi-dot is-npc-dot" aria-hidden="true"></span>
              <span class="wm-zone-poi-tag">${f(ze)}</span>
            </button>`}).join("");let he="",pe=null;if(me===L.id){const F=Me?Ha(u.zoneId):{x:u.x,y:u.y};pe=Me?Lt[u.zoneId]?.name??"Inside Building":mn(L.id,F.x,F.y);const ie=gt(C,F.x,F.y);he=`
          <div class="wm-live-pin is-you" data-pin-x="${ie.leftPct.toFixed(3)}" data-pin-y="${ie.topPct.toFixed(3)}" data-pin-anchor="-50%" title="You (${Math.round(F.x)}, ${Math.round(F.y)})${pe?` • ${f(pe)}`:""}">
            <span class="wm-live-pulse"></span>
            <span class="wm-live-dot"></span>
            <span class="wm-live-label">YOU</span>
          </div>`}const Ze=new Set([u.id]),Je=[];if(me===L.id)for(const F of B){if(!na.has(F.id)||F.id===u.id||be?.playerId&&be.playerId===F.id)continue;Ze.add(F.id);const ie=gt(C,F.x,F.y);Je.push(`
            <div class="wm-live-pin is-party" data-pin-x="${ie.leftPct.toFixed(3)}" data-pin-y="${ie.topPct.toFixed(3)}" data-pin-anchor="-50%" title="Party Ally: ${f(F.name)} (${Math.round(F.x)}, ${Math.round(F.y)})">
              <span class="wm-live-dot"></span>
              <span class="wm-live-label">${f(F.name)}</span>
            </div>`)}const Yt=[],Gt=We.get(L.id)??[];for(const F of Gt){if(F.playerId&&Ze.has(F.playerId))continue;const ie=ye(F);if(!ie)continue;const xe=!!(St&&F.name.toLowerCase()===St),Oe=gt(C,ie.x,ie.y),ze=Oa(F.zoneId)?F.zoneName??(F.zoneId?Lt[F.zoneId]?.name:void 0)??"Interior":mn(L.id,ie.x,ie.y);Yt.push(`
          <div class="wm-live-pin ${xe?"is-friend-tracked":"is-friend"}" data-pin-x="${Oe.leftPct.toFixed(3)}" data-pin-y="${Oe.topPct.toFixed(3)}" data-pin-anchor="-50%" title="Friend: ${f(F.name)}${ze?` • ${f(ze)}`:""} (${Math.round(ie.x)}, ${Math.round(ie.y)})">
            ${xe?'<span class="wm-live-pulse"></span>':""}
            <span class="wm-live-dot"></span>
            <span class="wm-live-label">${f(F.name)}</span>
          </div>`)}const xt=me===L.id,ft=ue.has(L.id),ot=!!(Ye.requiresQuestUnlock&&!un(u,Ye.requiresQuestUnlock)),it=me==="valenhold"?0:fs,Ut=!Ke&&!xt&&ft&&!ot&&va===0&&(it===0||u.gold>=it),oa=z.activeWaypointZoneId===L.id;$a=xt?`<div class="wm-zone-plaque">
             <span>${f(pe??Ye.shortName)}</span>
             <span class="wm-zone-coords">(${Math.round(u.x)}, ${Math.round(u.y)})</span>
           </div>`:`<div class="wm-zone-plaque is-actions">
             ${z.onSetWaypoint?`<button type="button" class="btn-secondary btn-xs" id="btn-zmap-waypoint">${oa?"✕ Waypoint":"✦ Waypoint"}</button>`:""}
             <button type="button" class="btn-primary btn-xs" id="btn-zmap-travel" ${Ut?"":"disabled"}>
               ${Ke?"In Dungeon":ot?"Quest Sealed":ft?va>0?`Waystone (${va}s)`:`Travel (${it===0?"Free":`${it}g`})`:"Undiscovered"}
             </button>
           </div>`,Ot=`${oe}${de}${we}${Z}${Je.join("")}${Yt.join("")}${he}`}const Ys=ce==="continent"?fn:ce==="region"?Ie.name:Ye.name,Gs=ce==="continent"?"World Map":ce==="region"?Ie.levelLabel:Ye.levelLabel,as=!Ke&&me!=="valenhold",ns=z.activeWaypointZoneId?ge[z.activeWaypointZoneId]:null,ss=ce==="zone"?Ie.name:"World Map",Us=ce==="zone"?ke?Ie.name.split(" ")[0]||"Back":Ie.name:"World";if(w.innerHTML=`
      ${ce!=="continent"?`<button type="button" class="wm-floating-action-btn wm-layer-up-btn" id="btn-wm-layer-up" title="Back to ${f(ss)}" aria-label="Back to ${f(ss)}">‹ ${f(Us)}</button>`:""}
      <div class="wm-floating-title-pill" data-wm-layer="${ce}">
        <span class="wm-floating-title-name">${f(Ys)}</span>
        <span class="wm-floating-title-meta">${f(Gs)}</span>
      </div>
      ${as?`<button type="button" class="wm-floating-action-btn is-primary" id="btn-home-teleport" ${an>0?"disabled":""} title="Teleport back to Valenhold Haven">
               ${an>0?`Recall (${an}s)`:ke?"Recall":`${se("sparkle","px-icon-xs")} Recall Town`}
             </button>`:""}
      ${as&&nn&&Jn>0&&!ke?`<button type="button" class="wm-floating-action-btn" id="btn-use-return-scroll" title="Use Town Return Scroll">${se("scroll","px-icon-xs")} ×${Jn}</button>`:""}
      ${ns?`<button type="button" class="wm-floating-action-btn wm-wp-clear-btn" id="btn-clear-waypoint" title="Clear active compass waypoint">✦ ${f(ns.shortName)} ✕</button>`:""}
    `,c.locatedFriendName)if(be&&be.online){const L=ye(be),C=Mt&&Te&&L?mn(Te,L.x,L.y):null,j=gs(be.zoneId),K=Te?ge[Te]?.name??"Overworld":"Overworld",Z=j?`${K} • ${be.zoneName??(be.zoneId?Lt[be.zoneId]?.name:void 0)??"Interior"}`:Mt?`${be.zoneName??ge[Te]?.name??""}${C?` — ${C}`:""}`:`${be.zoneName??"Instance"} (Dungeon)`,oe=!!(Mt&&Te&&(ce!=="zone"||Ae!==Te)),de=!!(Mt&&Te&&!Ke&&me!==Te&&ue.has(Te)&&va===0);o.innerHTML=`
          <div class="wm-located-banner">
            <span class="wm-located-dot" aria-hidden="true"></span>
            <span class="wm-located-text">
              <strong>${f(be.name)}</strong>
              <span class="wm-located-sub">• ${f(Z)}</span>
            </span>
            <div class="wm-located-actions">
              ${oe?'<button type="button" class="btn-secondary btn-xs" id="btn-located-focus">Show Pin</button>':""}
              ${de?'<button type="button" class="btn-primary btn-xs" id="btn-located-travel">Travel</button>':""}
              <button type="button" class="btn-secondary btn-xs wm-located-clear" id="btn-located-clear" title="Clear friend pin">✕</button>
            </div>
          </div>`}else o.innerHTML=`
          <div class="wm-located-banner is-offline">
            <span class="wm-located-text">
              <strong>${f(c.locatedFriendName)}</strong>
              <span class="wm-located-sub">• Offline</span>
            </span>
            <button type="button" class="btn-secondary btn-xs wm-located-clear" id="btn-located-clear" title="Dismiss">✕</button>
          </div>`;else o.innerHTML="";const Tt=c.worldMapLegendCollapsed!==null?c.worldMapLegendCollapsed:!0,Xs=ce==="zone"?`
          <span class="wm-key-item"><span class="wm-dot-swatch is-you"></span>You</span>
          <span class="wm-key-item"><span class="wm-dot-swatch is-building"></span>Building</span>
          <span class="wm-key-item"><span class="wm-dot-swatch is-lair"></span>Lair</span>
          <span class="wm-key-item"><span class="wm-dot-swatch is-npc"></span>NPC</span>
          <span class="wm-key-item"><span class="wm-dot-swatch is-fish"></span>Fish</span>
          <span class="wm-key-item"><span class="wm-dot-swatch is-node"></span>Skill</span>
          <span class="wm-key-item"><span class="wm-dot-swatch is-monsters"></span>Foes</span>
          <span class="wm-key-item"><span class="wm-dot-swatch is-party"></span>Party</span>
          <span class="wm-key-item"><span class="wm-dot-swatch is-friend"></span>Friend</span>
        `:`
          <span class="wm-key-item"><span class="wm-badge wm-badge-main">★</span>Story</span>
          <span class="wm-key-item"><span class="wm-badge wm-badge-turnin">?</span>Turn-In</span>
          <span class="wm-key-item"><span class="wm-badge wm-badge-quest">!</span>Quest</span>
          <span class="wm-key-item"><span class="wm-badge wm-badge-friend">F</span>Friend</span>
          <span class="wm-key-item"><span class="wm-badge wm-badge-waypoint">✦</span>Waypoint</span>
          <span class="wm-key-item"><span class="wm-badge wm-badge-you">YOU</span>Here</span>
        `;O.innerHTML=`
      <aside class="wm-parchment-key wm-key-${ce}${Tt?" is-collapsed":""}" aria-label="Map Legend">
        <button
          type="button"
          class="wm-key-toggle"
          id="btn-wm-key-toggle"
          aria-expanded="${Tt?"false":"true"}"
          title="${Tt?"Show Map Key":"Hide Map Key"}"
        >
          <span class="wm-key-title">${Tt?"Key":"Map Key"}</span>
          <span class="wm-key-caret" aria-hidden="true">${Tt?"▴":"✕"}</span>
        </button>
        ${Tt?"":`<div class="wm-key-grid">${Xs}</div>${ce!=="zone"?`<div class="wm-key-footer">Waystones ${ue.size}/${go.length}</div>`:""}`}
      </aside>
    `,k.innerHTML=$a,e.classList.remove("wm-layer-continent","wm-layer-region","wm-layer-zone"),e.classList.add(`wm-layer-${ce}`),e.setAttribute("aria-label",ka),v.classList.remove("wm-layer-continent","wm-layer-region","wm-layer-zone"),v.classList.add(`wm-layer-${ce}`);const os=It!==Pe;if(os&&(Pe=It,e.innerHTML=wa,ce==="zone"&&Ht)){const L=e.querySelector("#wm-zone-canvas");L&&Bo(L,Ht.map,{subAreas:fo(Ht.map.id),spawns:Ht.spawns,highlightSubArea:Dt,npcQuestKinds:Sa})}const Ma=Ot!==Et;if(Ma&&(Et=Ot,v.innerHTML=Ot,R=[],v.querySelectorAll("[data-pin-x][data-pin-y]").forEach(L=>{const C=Number(L.dataset.pinX)/100,j=Number(L.dataset.pinY)/100;Number.isFinite(C)&&Number.isFinite(j)&&R.push({el:L,mx:C,my:j,anchorY:L.dataset.pinAnchor||"-50%"})})),ce!=="zone"){const L=Ie.zoneIds.includes(me)?me:Ae,C=Be[L];C&&(De&&window.clearTimeout(De),De=window.setTimeout(()=>{De=0,i.isConnected&&!c.worldMapInteracting&&qo(C.map)},160))}if(O.querySelector("#btn-wm-key-toggle")?.addEventListener("click",L=>{L.stopPropagation(),c.worldMapLegendCollapsed=!Tt,Qe(!1)}),w.querySelector("#btn-wm-layer-up")?.addEventListener("click",L=>{L.stopPropagation(),Xe(!0),Ne(!0),ba(fe,$,b,"button_out")}),w.querySelector("#btn-home-teleport")?.addEventListener("click",()=>{re("world_map"),z.send({type:"home_teleport"})}),w.querySelector("#btn-clear-waypoint")?.addEventListener("click",()=>{z.onSetWaypoint?.(null)}),w.querySelector("#btn-use-return-scroll")?.addEventListener("click",()=>{nn&&(re("world_map"),z.send({type:"use_item",itemId:nn.id}))}),o.querySelector("#btn-located-clear")?.addEventListener("click",()=>{c.locatedFriendName=null,Qe(!1)}),o.querySelector("#btn-located-focus")?.addEventListener("click",()=>{be?.online&&Te&&je("zone",{zoneId:Te,subArea:null,swapDir:"in"})}),o.querySelector("#btn-located-travel")?.addEventListener("click",()=>{Te&&(re("world_map"),z.send({type:"fast_travel",targetZoneId:Te}))}),ce==="continent"){const L=K=>{const Z=Ue[K];if(!Z)return;const oe=nt(),de=Z.zoneIds.includes(oe.effectiveMapZoneId)?oe.effectiveMapZoneId:Z.zoneIds[0];je("region",{regionId:K,zoneId:de,swapDir:"in"})},C=K=>{const Z=e.querySelector(".worldmap-regions-svg"),oe=c.selectedWorldMapRegionId;if(e.querySelectorAll("[data-region-poly]").forEach(de=>{const we=!!(K&&de.dataset.regionPoly===K);de.classList.toggle("is-hovered",we),we&&Z&&Z.appendChild(de)}),oe&&Z&&K!==oe){const de=Z.querySelector(`[data-region-poly="${oe}"]`);de&&Z.appendChild(de)}v.querySelectorAll("[data-map-region]").forEach(de=>{de.classList.toggle("is-poly-hovered",!!(K&&de.dataset.mapRegion===K))})},j=K=>{if(!lt()&&Ue[K]){if(c.selectedWorldMapRegionId===K){L(K);return}c.selectedWorldMapRegionId=K,Qe(!1)}};os&&e.querySelectorAll("[data-region-poly]").forEach(K=>{const Z=K.dataset.regionPoly??"heartland_valleys";K.addEventListener("mouseenter",()=>C(Z)),K.addEventListener("mouseleave",()=>C(null)),K.addEventListener("click",()=>j(Z)),K.addEventListener("dblclick",oe=>{oe.stopPropagation(),L(Z)})}),Ma&&v.querySelectorAll("[data-map-region]").forEach(K=>{const Z=K.dataset.mapRegion??"heartland_valleys";K.addEventListener("mouseenter",()=>C(Z)),K.addEventListener("mouseleave",()=>C(null)),K.addEventListener("click",oe=>{oe.stopPropagation(),j(Z)}),K.addEventListener("dblclick",oe=>{oe.stopPropagation(),L(Z)})}),k.querySelector("#btn-wm-enter-region")?.addEventListener("click",K=>{K.stopPropagation();const Z=K.currentTarget.dataset.enterRegion;Z&&L(Z)}),k.querySelector("#btn-wm-deselect-region")?.addEventListener("click",K=>{K.stopPropagation(),c.selectedWorldMapRegionId=null,Qe(!1)})}if(ce==="region"){Ma&&(v.querySelectorAll("[data-map-zone]").forEach(C=>{const j=C.dataset.mapZone??"valenhold";C.addEventListener("dblclick",K=>{K.stopPropagation(),Be[j]&&je("zone",{zoneId:j,subArea:null,swapDir:"in"})}),C.addEventListener("click",K=>{K.stopPropagation(),!lt()&&(c.worldMapZoneViewId=j,c.selectedWorldMapZoneId=c.selectedWorldMapZoneId===j?null:j,c.pendingFocusWorldMapTooltip=!1,Qe(!1))})}),v.querySelectorAll("[data-exit-region]").forEach(C=>{C.addEventListener("click",j=>{if(j.stopPropagation(),lt())return;const K=C.dataset.exitRegion,Z=K?Ue[K]:null;Z&&je("region",{regionId:Z.id,zoneId:Z.zoneIds[0],swapDir:"in"})})})),c.pendingFocusWorldMapTooltip&&(c.pendingFocusWorldMapTooltip=!1);const L=c.selectedWorldMapZoneId&&Ie.zoneIds.includes(c.selectedWorldMapZoneId)?c.selectedWorldMapZoneId:null;L&&(k.querySelector("#btn-wm-close-zone-plaque")?.addEventListener("click",C=>{C.stopPropagation(),c.selectedWorldMapZoneId=null,Qe(!1)}),k.querySelector("#btn-view-zone-map")?.addEventListener("click",C=>{C.stopPropagation(),je("zone",{zoneId:L,subArea:null,swapDir:"in"})}),k.querySelector("#btn-set-waypoint")?.addEventListener("click",C=>{C.stopPropagation();const j=z.activeWaypointZoneId===L;z.onSetWaypoint?.(j?null:L)}),k.querySelector("#btn-fast-travel")?.addEventListener("click",C=>{C.stopPropagation(),c.selectedWorldMapZoneId=null,z.send({type:"fast_travel",targetZoneId:L})}))}ce==="zone"&&(Ma&&(v.querySelectorAll("[data-zone-portal-target]").forEach(L=>{L.addEventListener("click",C=>{if(C.stopPropagation(),lt())return;const j=L.dataset.zonePortalTarget;j&&Be[j]&&je("zone",{zoneId:j,subArea:null,swapDir:"in"})})}),v.querySelectorAll("[data-zone-building-id]").forEach(L=>{L.addEventListener("click",C=>{if(C.stopPropagation(),lt())return;const j=L.dataset.zoneBuildingId??"",K=L.dataset.zoneBuildingLabel??"Building",Z=us[j],oe=Z?.map.npcs??[],de=oe.length>0?oe.map(we=>{const he=la(z.player,we.id),pe=he?he.kind==="turnin"?' <strong style="color:#6ee787;">[Turn-In]</strong>':' <strong style="color:#fde047;">[Quest]</strong>':"";return`<div>${se(rs(we.role),"px-icon-xs")} <strong>${f(we.name)}</strong> <span style="opacity:0.78;">— ${f(Zn(we.role))}</span>${pe}</div>`}).join(""):`<div>${f(Z?.map.subtitle??"Step through the front doorway to enter.")}</div>`;Da(`zone_building:${j}`,K,"Enterable Building",de,"#fbbf24",L)})}),v.querySelectorAll("[data-zone-lair-id]").forEach(L=>{L.addEventListener("click",C=>{if(C.stopPropagation(),lt())return;const j=L.dataset.zoneLairId??"",K=L.dataset.zoneLairLabel??"Hidden Lair",Z=ms[j],oe=new Map;for(const he of Z?.spawns??[])oe.set(he.templateId,(oe.get(he.templateId)??0)+1);const de=Array.from(oe.entries()).map(([he,pe])=>{const Ze=Sn[he];if(!Ze)return"";const Je=Ze.isBoss?' <strong style="color:#f0abfc;">[Boss]</strong>':"";return`<div>• <strong>${f(Ze.name)}</strong> <span style="opacity:0.8;">Lv.${Ze.level} ×${pe}</span>${Je}</div>`}).filter(Boolean).join(""),we=`${Z?.map.subtitle?`<div style="margin-bottom:4px;opacity:0.88;">${f(Z.map.subtitle)}</div>`:""}${de||"<div>Step into the entrance to explore this hidden lair.</div>"}`;Da(`zone_lair:${j}`,K,"Hidden Monster Lair",we,"#c084fc",L)})}),v.querySelectorAll("[data-zone-npc-id]").forEach(L=>{L.addEventListener("click",C=>{if(C.stopPropagation(),lt())return;const j=L.dataset.zoneNpcId??"",K=nt(),oe=Be[K.activeZoneId]?.map.npcs?.find(pe=>pe.id===j);if(!oe)return;const de=la(z.player,oe.id),we=de?`<div style="margin-top:4px; color:${de.kind==="turnin"?"#6ee787":"#fde047"};"><strong>${de.kind==="turnin"?"✓ Quest Turn-In Ready":"! Quest Available"}</strong></div>`:"",he=`<div>${se(rs(oe.role),"px-icon-xs")} ${f(oe.dialogue??"Speak with this townsfolk in person.")}</div>${we}`;Da(`zone_npc:${oe.id}`,oe.name,Zn(oe.role),he,"#f59e0b",L)})})),k.querySelector("#btn-zmap-waypoint")?.addEventListener("click",()=>{const L=z.activeWaypointZoneId===Ae;z.onSetWaypoint?.(L?null:Ae)}),k.querySelector("#btn-zmap-travel")?.addEventListener("click",()=>{z.send({type:"fast_travel",targetZoneId:Ae})})),Ne(!0),Za(!1)},On=l=>l.stopPropagation();[A,a,q,Y].forEach(l=>{l.addEventListener("pointerdown",On),l.addEventListener("touchstart",On,{passive:!0})});let $t=()=>{},Zt=()=>{},ct=0;const Ya=(l=!1)=>{if(Zt(),$e=ks(),At=0,Ve=null,ht=!1,Kt=!1,bt=0,yt=0,vt=0,zt=null,Nt=!1,Bt=0,Ft=0,e.classList.remove("is-dragging-pan"),st(),l&&i.isConnected){const p=qe(),u=Pt(x,H,E,y,m,$,b,{allowElastic:!1,minScale:fe,maxScale:Ce(p)});if(Math.abs(u.scale-m)>.005||Math.abs(u.fx-$)>.002||Math.abs(u.fy-b)>.002){at(u.scale,u.fx,u.fy,240);return}}!U&&!T&&!P&&Re(!1)};A.addEventListener("click",l=>{l.stopPropagation(),le&&(window.clearTimeout(le),le=0),ve&&(window.clearTimeout(ve),ve=0),ct&&(window.clearTimeout(ct),ct=0),De&&(window.clearTimeout(De),De=0),g&&(cancelAnimationFrame(g),g=0),$t(),Ya(!1),Xe(!1),re("world_map"),z.onClose()}),Y.addEventListener("click",l=>{l.stopPropagation(),ct&&(window.clearTimeout(ct),ct=0),Xe(!0),re("world_map"),Ne(!0);const p=nt(),u=p.effectiveMapZoneId,I=!!(ge[u]&&Be[u]),M=()=>{if(ct=0,!i.isConnected||qe()!=="zone"||Wt())return;const B=Bn();at(1.9,B.fx,B.fy,280)};if(!I){je("region",{regionId:p.currentRegion.id,swapDir:"in"});return}if(p.activeLayer==="zone"&&p.activeZoneId===u){M();return}je("zone",{zoneId:u,subArea:null,swapDir:"in"}),ct=window.setTimeout(M,340)}),a.addEventListener("click",l=>{l.stopPropagation();const p=T?T.toScale:m;let u=T?T.toFx:$,I=T?T.toFy:b;if(Xe(!0),re("world_map"),Ne(!0),p<=1.05){const B=Bn();u=B.fx,I=B.fy}const M=p*vs;ba(M,u,I,"button_in")||at(Math.min(Ce(qe()),M),u,I,210)}),q.addEventListener("click",l=>{l.stopPropagation();const p=T?T.toScale:m,u=T?T.toFx:$,I=T?T.toFy:b;if(Xe(!0),re("world_map"),Ne(!0),ba(p,u,I,"button_out"))return;const M=p/vs,B=M<1.1?fe:M,J=B<=fe+.01?.5:u,Q=B<=fe+.01?.5:I;at(B,J,Q,210)});const kt=l=>!!l?.closest(".wm-hud-top-left, .wm-hud-top-center, .wm-hud-top-right, .wm-hud-bottom-left, .wm-hud-bottom-plaque"),Ga=l=>{l.preventDefault()};i.addEventListener("gesturestart",Ga,{passive:!1}),i.addEventListener("gesturechange",Ga,{passive:!1}),i.addEventListener("gestureend",Ga,{passive:!1});const Ua=l=>{const p=[];for(let u=0;u<l.length;u++){const I=l.item(u);I&&p.push({id:I.identifier,x:I.clientX,y:I.clientY})}return p},Xa=(l,p)=>{At=0,Tn=l.x,xn=l.y,Ct=l.x,Rt=l.y,qt=performance.now(),bt=0,yt=0,ht=p},ja=(l,p)=>{Xe(!0),Ne(!0),Ve=null;const u=(l.x+p.x)/2-D,I=(l.y+p.y)/2-_,M=Math.max(18,Math.hypot(p.x-l.x,p.y-l.y));Ws(u,I,M),Kt=!0,ht=!0,bt=0,yt=0,Re(!0),re("world_map")},Hn=(l,p,u,I)=>{const M=qe(),B=Ve,J=Ba,Q=Fa;if(Ve=null,(I||B)&&!U){const me=B??vn(M,m,Ce(M));if(me&&Wn(me,B?J:Jt,B?Q:ea)){Fe="__force__",st();return}}st();const W=Pt(x,H,E,y,m,$,b,{allowElastic:!1,minScale:fe,maxScale:Ce(M)}),ke=Math.abs(W.scale-m)>.005||Math.abs(W.fx-$)>.002||Math.abs(W.fy-b)>.002,ue=Vt(x,H,E,y,m,$,b),Me=!I&&!ke&&u&&(ue.canPanX||ue.canPanY)&&Math.hypot(l,p)>.12;ke?at(W.scale,W.fx,W.fy,260):Me?(ne=Math.max(-2.2,Math.min(2.2,l)),ee=Math.max(-2.2,Math.min(2.2,p)),te=performance.now(),P=!0,Re(!0),wt(!1)):!U&&!T&&Re(!1)},Dn=(l,p)=>{Xe(!0),re("world_map"),Ne(!0);const u=yn(x,H,E,y,m,$,b,l,p),I=qe();if(I==="continent"){if(m>=2.2){const M=$n(u.mx,u.my,c.worldMapRegionId),B=nt(),J=M.zoneIds.includes(B.effectiveMapZoneId)?B.effectiveMapZoneId:M.zoneIds[0];je("region",{regionId:M.id,zoneId:J,swapDir:"in"})}else{const M=ra(x,H,E,y,u.mx,u.my,2.35,l,p);at(M.scale,M.fx,M.fy,240)}return}if(I==="region"){if(m>=2.2){const M=nt(),B=kn(M.activeRegion,u.mx,u.my,{validZoneIds:wn});je("zone",{zoneId:B.id,subArea:null,swapDir:"in"})}else{const M=ra(x,H,E,y,u.mx,u.my,2.35,l,p);at(M.scale,M.fx,M.fy,240)}return}if(m>1.25)at(fe,.5,.5,240);else{const M=ra(x,H,E,y,u.mx,u.my,2.1,l,p);at(M.scale,M.fx,M.fy,240)}},ya=new Set,Yn=l=>{if(!i.isConnected){Zt();return}const p=l.target;if($e.mode==="idle"&&kt(p))return;const u=$e,I=Ua(l.touches);if($e=hn(u,I),$e.mode==="idle")return;if($e.mode==="pinch"){if(l.preventDefault(),$e.reanchored||At<=0){ja(I[0],I[1]);return}const ue=I[0],Me=I[1],me=Math.max(18,Math.hypot(Me.x-ue.x,Me.y-ue.y)),dt=(ue.x+Me.x)/2-D,Ie=(ue.y+Me.y)/2-_,Ae=Ln*(me/At),ce=ei(Ae,fe,Ce(qe())),Ke=ra(x,H,E,y,Jt,ea,ce,dt,Ie);m=Ke.scale,$=Ke.fx,b=Ke.fy,wt(!0);return}const M=I[0];if($e.reanchored){vt=u.mode==="pinch"?performance.now():0,Xa(M,u.mode==="pinch"),l.preventDefault();return}if(Ve!==null){if(l.preventDefault(),Math.hypot(M.x-Pn,M.y-_n)<=16){Ct=M.x,Rt=M.y,qt=performance.now();return}Ve=null,st()}const B=performance.now();if(vt>0&&B-vt<45){Ct=M.x,Rt=M.y,qt=B,l.preventDefault();return}if(!ht){if(Math.hypot(M.x-Tn,M.y-xn)<=6)return;ht=!0,Re(!0),re("world_map"),e.classList.add("is-dragging-pan"),Ct=M.x,Rt=M.y,qt=B}l.preventDefault();const J=M.x-Ct,Q=M.y-Rt,W=Math.max(1,B-qt);bt=bt*.35+J/W*.65,yt=yt*.35+Q/W*.65,Ct=M.x,Rt=M.y,qt=B;const ke=Ss(x,H,E,y,m,$,b,J,Q);$=ke.fx,b=ke.fy,wt(!0)},Va=l=>{if(!i.isConnected){Zt();return}const p=$e;if(p.mode==="idle"&&l.touches.length===0){Zt();return}const u=Ua(l.touches);if($e=hn(p,u),$e.mode==="pinch"){$e.reanchored&&ja(u[0],u[1]);return}if($e.mode==="pan"){const Q=u[0];if(p.mode==="pinch"){const W=qe(),ke=vn(W,m,Ce(W));ke&&(Ve=ke,Ba=Jt,Fa=ea,Pn=Q.x,_n=Q.y)}vt=p.mode==="pinch"?performance.now():0,Xa(Q,!0),ua=performance.now()+340,st();return}Zt(),At=0,vt=0,e.classList.remove("is-dragging-pan");const I=ht,M=Kt||p.mode==="pinch",B=bt,J=yt;if(ht=!1,Kt=!1,bt=0,yt=0,(I||M)&&(ua=performance.now()+340),l.type==="touchend"&&!M&&!I){const Q=l.changedTouches.item(0),W=l.target,ke=!!(W?.closest(".worldmap-node, .wm-border-exit, .wm-zone-portal-pin, .wm-zone-poi-pin")||kt(W));if(Q&&!ke){const ue=performance.now();if(ue-Na<300&&Math.hypot(Q.clientX-En,Q.clientY-Cn)<28){Na=0,Dn(Q.clientX-D,Q.clientY-_);return}Na=ue,En=Q.clientX,Cn=Q.clientY}}Hn(B,J,I,M)},Gn=l=>{const p=l.currentTarget;!p||p.isConnected||Yn(l)},ha=l=>{const p=l.currentTarget;!p||p.isConnected||Va(l)},Hs=l=>{!l||l===i||!(l instanceof Node)||ya.has(l)||(ya.add(l),l.addEventListener("touchmove",Gn,{passive:!1}),l.addEventListener("touchend",ha),l.addEventListener("touchcancel",ha))};Zt=()=>{for(const l of ya)l.removeEventListener("touchmove",Gn),l.removeEventListener("touchend",ha),l.removeEventListener("touchcancel",ha);ya.clear()},i.addEventListener("touchstart",l=>{const p=l.target;if($e.mode==="idle"&&kt(p))return;for(let M=0;M<l.changedTouches.length;M++)Hs(l.changedTouches.item(M)?.target??null);Xe(!0),Ne(!0);const u=$e,I=Ua(l.touches);if($e=hn(u,I),$e.mode==="pinch"){l.preventDefault(),$e.reanchored&&ja(I[0],I[1]);return}$e.mode==="pan"&&(u.mode==="idle"&&(Kt=!1),vt=0,Xa(I[0],!1))},{passive:!1}),i.addEventListener("touchmove",Yn,{passive:!1}),i.addEventListener("touchend",Va),i.addEventListener("touchcancel",Va),i.addEventListener("pointerdown",l=>{if(l.pointerType==="touch"||l.pointerType==="mouse"&&l.button!==0)return;const p=l.target;kt(p)||(Xe(!0),Ne(!0),zt=l.pointerId,Rn=l.clientX,qn=l.clientY,ma=l.clientX,fa=l.clientY,ga=performance.now(),Bt=0,Ft=0,Nt=!1)});const ta=l=>{if(!i.isConnected){$t();return}if(l.pointerType==="touch"||zt!==l.pointerId)return;const p=Nt,u=Bt,I=Ft;zt=null,Nt=!1,Bt=0,Ft=0,e.classList.remove("is-dragging-pan"),p&&(ua=performance.now()+260),Hn(u,I,p,!1)},Un=l=>{if(!i.isConnected){$t();return}if(l.pointerType==="touch"||zt!==l.pointerId)return;if(l.pointerType==="mouse"&&(l.buttons&1)===0){ta(l);return}const p=Vt(x,H,E,y,m,$,b);if(!p.canPanX&&!p.canPanY)return;const u=performance.now();if(!Nt){if(Math.hypot(l.clientX-Rn,l.clientY-qn)<=6)return;Nt=!0,Re(!0),re("world_map"),e.classList.add("is-dragging-pan"),ma=l.clientX,fa=l.clientY,ga=u}const I=l.clientX-ma,M=l.clientY-fa,B=Math.max(1,u-ga);Bt=Bt*.35+I/B*.65,Ft=Ft*.35+M/B*.65,ma=l.clientX,fa=l.clientY,ga=u;const J=Ss(x,H,E,y,m,$,b,I,M);$=J.fx,b=J.fy,wt(!0)},Xn=()=>{if(!i.isConnected){$t();return}Ya(!0)},jn=()=>{if(!i.isConnected){$t();return}document.hidden&&Ya(!0)};if(window.addEventListener("pointermove",Un),window.addEventListener("pointerup",ta),window.addEventListener("pointercancel",ta),window.addEventListener("blur",Xn),document.addEventListener("visibilitychange",jn),$t=()=>{window.removeEventListener("pointermove",Un),window.removeEventListener("pointerup",ta),window.removeEventListener("pointercancel",ta),window.removeEventListener("blur",Xn),document.removeEventListener("visibilitychange",jn)},i.addEventListener("wheel",l=>{const p=l.target;if(kt(p)||(l.preventDefault(),U))return;Xe(!0),re("world_map"),(x<=1||H<=1)&&Ne(!0),Re(!0);const u=l.deltaMode===1?l.deltaY*16:l.deltaMode===2?l.deltaY*H:l.deltaY,I=l.clientX-D,M=l.clientY-_,B=yn(x,H,E,y,m,$,b,I,M);Fn=B.mx,Nn=B.my;const J=Math.exp(-u*(l.ctrlKey?.009:.0024)),Q=qe(),W=Ce(Q);if(performance.now()-c.worldMapLastTransitionAt>450){const me=ai(ae,u*(l.ctrlKey?3.75:1),Q!=="continent"&&m<=fe+.005,Q!=="zone"&&m>=W-.005);if(ae=me.accum,ve&&window.clearTimeout(ve),ve=window.setTimeout(()=>{ve=0,ae=0,st()},420),me.step&&Wn(me.step,B.mx,B.my)){ae=0,st();return}}else ae=0;const ue=Math.max(fe,Math.min(W,m*J)),Me=ra(x,H,E,y,B.mx,B.my,ue,I,M);m=Me.scale,$=Me.fx,b=Me.fy,wt(!1),st(),le&&window.clearTimeout(le),le=window.setTimeout(()=>{le=0,!(!i.isConnected||Wt())&&!U&&!T&&!P&&Re(!1)},170)},{passive:!1}),i.addEventListener("click",l=>{if(lt())return;const p=l.target;kt(p)||p?.closest(".worldmap-node, .wm-region-poly, .wm-border-exit, .wm-zone-portal-pin, .wm-zone-poi-pin")||(c.selectedWorldMapZoneId||c.selectedWorldMapRegionId)&&(c.selectedWorldMapZoneId=null,c.selectedWorldMapRegionId=null,Qe(!1))}),i.addEventListener("dblclick",l=>{const p=l.target;kt(p)||p?.closest(".worldmap-node, .wm-region-poly, .wm-border-exit, .wm-zone-portal-pin, .wm-zone-poi-pin")||(Ne(!0),Dn(l.clientX-D,l.clientY-_))}),typeof ResizeObserver<"u"){const l=new ResizeObserver(()=>{if(!i.isConnected){l.disconnect(),$t();return}Ne(!0),Za(!1)});l.observe(i)}const Ds={get ctx(){return z},set ctx(l){z=l},syncView:Qe};Is.set(t,Ds),Qe(!1),requestAnimationFrame(()=>{i.isConnected&&(Ne(!0),Za(!1))})}function ci(t,s){const{player:r,petsTab:i}=s,n=new Set(r.ownedPets??[]),e=new Set(r.ownedMounts??[]),v=r.activePetId??null,w=r.activeMountId??null,o=r.selectedMountId??r.ownedMounts?.[0]??null,O=`
    <div class="ge-gold-strip" style="margin-bottom:6px;">
      <span>${se("npc_pet_keeper","px-icon-sm")} <strong>Keeper Willow's Pet Sanctuary</strong> — Companions &amp; Royal Stables</span>
    </div>
    <div class="talents-tabs" role="tablist" aria-label="Pets and Mounts Tabs">
      <button type="button" role="tab" class="talents-tab-btn${i==="pets"?" active":""}" data-pets-tab="pets" id="tab-pets-list">
        Pets (${n.size}/${ln.length})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${i==="mounts"?" active":""}" data-pets-tab="mounts" id="tab-mounts-list">
        Mounts (${e.size}/${rn.length})${w?' <span class="tab-badge tab-badge-gold">RIDING</span>':""}
      </button>
    </div>
  `;if(i==="mounts"){const $=w?cn[w]:null,b=o?cn[o]:null,E=$??b??cn.meadow_pony,x=$?`
        <div class="pet-active-banner" style="border-color:${$.accentColor}99;">
          <div class="pet-portrait-box mount-portrait-box" style="border-color:${$.accentColor};">
            <img src="${Ta($.id)}" alt="${f($.name)}" class="mount-portrait-img" draggable="false" />
          </div>
          <div style="flex:1; min-width:0;">
            <strong style="color:${$.accentColor}; font-size:0.84rem;">★ Riding: ${f($.name)} (+${Math.round($.speedBonus*100)}% SPD)</strong>
            <div style="font-size:0.69rem; color:var(--ink-muted);">Ride or dismount anytime via <strong>☰ Menu → Mount</strong> or <strong>V</strong>! Combat is disabled while riding.</div>
          </div>
          <button type="button" class="btn-secondary btn-xs" id="btn-mount-dismount">Dismount</button>
        </div>`:!!($||b)&&b?`
          <div class="pet-active-banner" style="border-color:${b.accentColor}66;">
            <div class="pet-portrait-box mount-portrait-box" style="border-color:${b.accentColor};">
              <img src="${Ta(b.id)}" alt="${f(b.name)}" class="mount-portrait-img" draggable="false" />
            </div>
            <div style="flex:1; min-width:0;">
              <strong style="color:${b.accentColor}; font-size:0.84rem;">Ready Steed: ${f(b.name)} (+${Math.round(b.speedBonus*100)}% SPD)</strong>
              <div style="font-size:0.69rem; color:var(--ink-muted);">Summon anytime from <strong>☰ Menu → Mount</strong> or press <strong>V</strong>. Visit Keeper Willow here to adopt or swap steeds.</div>
            </div>
            <button type="button" class="btn-primary btn-xs" id="btn-mount-ride-selected">Mount (V)</button>
          </div>`:`
          <div class="pet-active-banner">
            <div class="pet-portrait-box mount-portrait-box">
              <img src="${Ta(E.id)}" alt="Mount" class="mount-portrait-img" style="opacity:0.45;" draggable="false" />
            </div>
            <div style="flex:1; min-width:0;">
              <strong style="color:var(--gold-bright); font-size:0.84rem;">Collectible Realm Mounts</strong>
              <div style="font-size:0.69rem; color:var(--ink-muted);">Adopt a Valenhold Meadow Pony (250g) or earn rare mounts from Diaries, Slayer, Bosses &amp; Rifts! Boosts speed (+30%–50%), no attacking while mounted.</div>
            </div>
          </div>`,H=rn.map(D=>{const _=e.has(D.id),R=w===D.id,V=o===D.id,S=_e[D.rarity],d=Math.round(D.speedBonus*100);let h="";return R?h='<button type="button" class="btn-secondary btn-xs" data-mount-dismount="1">Dismount</button>':_?h=`
          <div style="display:flex; gap:5px; flex-wrap:wrap; align-items:center;">
            <button type="button" class="btn-primary btn-xs" data-mount-ride="${D.id}">Ride (+${d}%)</button>
            ${V?'<span class="diary-claimed-tag">Default ✓</span>':`<button type="button" class="btn-secondary btn-xs" data-mount-select="${D.id}">Set Default</button>`}
          </div>`:D.adoptCostGold?h=`<button type="button" class="btn-primary btn-xs" data-mount-adopt="${D.id}" ${r.gold<D.adoptCostGold?"disabled":""}>Adopt (${D.adoptCostGold}g)</button>`:h=`<span style="font-size:0.64rem; color:var(--ink-muted);">${se("lock","px-icon-xs")} ${f(D.sourceLabel)}</span>`,`
        <div class="pet-card mount-card${R?" is-active":""}${_?"":" is-locked"}" style="border-color:${R?"#facc15":_?`${D.accentColor}77`:"rgba(130, 114, 90, 0.36)"};">
          <div class="pet-portrait-box mount-portrait-box" style="width:48px; height:42px; border-color:${_?D.accentColor:"rgba(130,114,90,0.4)"};">
            <img src="${Ta(D.id)}" alt="${f(D.name)}" class="mount-portrait-img" draggable="false" />
          </div>
          <div class="pet-card-body">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:4px; flex-wrap:wrap;">
              <strong style="font-size:0.78rem; color:${_?D.accentColor:"var(--ink)"};">${f(D.name)}</strong>
              <div style="display:flex; gap:4px; align-items:center;">
                <span class="mount-speed-pill">+${d}% SPD</span>
                <span class="item-rarity-pill" style="color:${S.color};">${S.label}</span>
              </div>
            </div>
            <div style="font-size:0.65rem; color:var(--ink-muted);">${f(D.tagline)}</div>
            <div style="margin-top:4px;">${h}</div>
          </div>
        </div>`}).join("");t.innerHTML=`
      ${O}
      ${x}
      <div>
        <div class="bag-section-bar">
          <h3 class="section-heading" style="margin:0;">Royal Stable (${e.size} / ${rn.length})</h3>
          <span class="gold-pill">${r.gold}g</span>
        </div>
        <div class="pet-grid">${H}</div>
      </div>
    `,t.querySelectorAll("[data-pets-tab]").forEach(D=>{D.addEventListener("click",()=>{const _=D.dataset.petsTab;_&&s.onSetPetsTab(_)})}),t.querySelector("#btn-mount-dismount")?.addEventListener("click",()=>{s.send({type:"mount_toggle",mountId:null})}),t.querySelector("#btn-mount-ride-selected")?.addEventListener("click",()=>{s.send({type:"mount_toggle"})}),t.querySelectorAll("[data-mount-dismount]").forEach(D=>{D.addEventListener("click",()=>s.send({type:"mount_toggle",mountId:null}))}),t.querySelectorAll("[data-mount-ride]").forEach(D=>{D.addEventListener("click",()=>{const _=D.dataset.mountRide;_&&s.send({type:"mount_toggle",mountId:_})})}),t.querySelectorAll("[data-mount-select]").forEach(D=>{D.addEventListener("click",()=>{const _=D.dataset.mountSelect;_&&s.send({type:"mount_select",mountId:_})})}),t.querySelectorAll("[data-mount-adopt]").forEach(D=>{D.addEventListener("click",()=>{const _=D.dataset.mountAdopt;_&&s.send({type:"mount_adopt",mountId:_})})});return}const k=v?oo[v]:null,A=r.petAutoLoot!==!1,a=r.petAutoFeedThreshold??35,[q]=so(r),Y=da[q]?.name??q,G=k?`
      <div class="pet-active-banner" style="border-color:${k.accentColor}88;">
        <div class="pet-portrait-box" style="border-color:${k.accentColor};">
          <img src="${sn(k.id)}" alt="${f(k.name)}" class="pet-portrait-img" draggable="false" />
        </div>
        <div style="flex:1; min-width:0;">
          <strong style="color:${k.accentColor}; font-size:0.86rem;">★ Active Companion: ${f(k.name)}</strong>
          <div style="font-size:0.7rem; color:var(--ink-muted);">${f(k.tagline)}</div>
          <div style="margin-top:3px;"><span class="pet-perk-pill">${se("sparkle","px-icon-xs")} ${f(k.perk.summary)}</span></div>
        </div>
        <button type="button" class="btn-secondary btn-xs" id="btn-pet-dismiss">Dismiss</button>
      </div>`:`
      <div class="pet-active-banner">
        <div class="pet-portrait-box">
          <img src="${sn("valen_pup")}" alt="Pet" class="pet-portrait-img" style="opacity:0.45;" draggable="false" />
        </div>
        <div style="flex:1; min-width:0;">
          <strong style="color:var(--gold-bright); font-size:0.84rem;">No Active Follower Pet</strong>
          <div style="font-size:0.7rem; color:var(--ink-muted);">Adopt a Valenhold Sanctuary dog or cat below, or hunt rare trophy pets for Auto-Loot, Auto-Feed &amp; passive perks!</div>
        </div>
      </div>`,z=co.map($=>`<button type="button" class="settings-preset-btn${a===$?" active":""}" data-pet-feed="${$}">${$===0?"Off":`≤ ${$}% HP`}</button>`).join(""),m=ln.map($=>{const b=n.has($.id),E=v===$.id,y=_e[$.rarity];let x="";E?x='<span class="diary-claimed-tag">Following ✓</span>':b?x=`<button type="button" class="btn-primary btn-xs" data-pet-summon="${$.id}">Summon</button>`:$.adoptCostGold?x=`<button type="button" class="btn-primary btn-xs" data-pet-adopt="${$.id}" ${r.gold<$.adoptCostGold?"disabled":""}>Adopt (${$.adoptCostGold}g)</button>`:x=`<span style="font-size:0.64rem; color:var(--ink-muted);">${se("lock","px-icon-xs")} ${f($.sourceLabel)}</span>`;const H=!b&&!$.adoptCostGold;return`
      <div class="pet-card${E?" is-active":""}${H?" is-locked":""}" style="border-color:${E?"#facc15":b?`${$.accentColor}77`:$.adoptCostGold?`${$.accentColor}55`:"rgba(130, 114, 90, 0.36)"};">
        <div class="pet-portrait-box" style="width:42px; height:42px; border-color:${b||$.adoptCostGold?$.accentColor:"rgba(130,114,90,0.4)"};">
          <img src="${sn($.id)}" alt="${f($.name)}" class="pet-portrait-img" style="width:32px; height:32px;" draggable="false" />
        </div>
        <div class="pet-card-body">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:4px;">
            <strong style="font-size:0.78rem; color:${b||$.adoptCostGold?$.accentColor:"var(--ink)"};">${f($.name)}</strong>
            <span class="item-rarity-pill" style="color:${y.color};">${y.label}</span>
          </div>
          <div style="font-size:0.65rem; color:var(--ink-muted);">${f($.tagline)}</div>
          <div style="margin-top:3px;"><span class="pet-perk-pill">${se("sparkle","px-icon-xs")} ${f($.perk.summary)}</span></div>
          <div style="margin-top:4px;">${x}</div>
        </div>
      </div>`}).join("");t.innerHTML=`
    ${O}
    ${G}

    <div class="pet-perks-card">
      <div class="settings-toggle-row" style="padding:0; border:none;">
        <div class="settings-toggle-info">
          <strong>Companion Auto-Loot</strong>
          <span class="settings-toggle-desc">Summoned pet automatically sweeps nearby coins &amp; loot within 3.2 tiles.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Pet Auto-Loot">
          <input id="toggle-pet-autoloot" type="checkbox" ${A?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div class="pet-threshold-row">
        <div class="settings-toggle-info">
          <strong>Auto-Feed (Q Slot: ${f(Y)})</strong>
          <span class="settings-toggle-desc">Automatically feeds your Q-slot healing potion/food below HP%.</span>
        </div>
        <div class="settings-size-presets" style="margin:0;">${z}</div>
      </div>
    </div>

    <div>
      <div class="bag-section-bar">
        <h3 class="section-heading" style="margin:0;">Follower Menagerie (${n.size} / ${ln.length})</h3>
        <span class="gold-pill">${r.gold}g</span>
      </div>
      <div class="pet-grid">${m}</div>
    </div>
  `,t.querySelectorAll("[data-pets-tab]").forEach($=>{$.addEventListener("click",()=>{const b=$.dataset.petsTab;b&&s.onSetPetsTab(b)})}),t.querySelector("#btn-pet-dismiss")?.addEventListener("click",()=>{s.send({type:"pet_set_active",petId:null})}),t.querySelector("#toggle-pet-autoloot")?.addEventListener("change",$=>{s.send({type:"pet_set_settings",autoLoot:$.currentTarget.checked})}),t.querySelectorAll("[data-pet-feed]").forEach($=>{$.addEventListener("click",()=>{s.send({type:"pet_set_settings",autoFeedThreshold:Number($.dataset.petFeed)})})}),t.querySelectorAll("[data-pet-adopt]").forEach($=>{$.addEventListener("click",()=>{const b=$.dataset.petAdopt;b&&s.send({type:"pet_adopt",petId:b})})}),t.querySelectorAll("[data-pet-summon]").forEach($=>{$.addEventListener("click",()=>{const b=$.dataset.petSummon;b&&s.send({type:"pet_set_active",petId:b})})})}export{Pa as renderCodex,Xt as renderMarket,ci as renderPets,li as renderSlayer,ri as renderWorldMap};
